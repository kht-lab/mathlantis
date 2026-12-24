"""Mathlantis picture style: draw a shape in SVG (0-100 box) with soft light -> flat colour patches + one thick dark outline."""
import numpy as np, cv2, io, colorsys, re, json, sys
from PIL import Image
INK='#0A1726'
def hx(c): c=c.lstrip('#'); return tuple(int(c[i:i+2],16) for i in (0,2,4))
def mix(a,b,t): A,B=hx(a),hx(b); return '#%02X%02X%02X'%tuple(round(x+(y-x)*t) for x,y in zip(A,B))
def lite(c,t=.35): return mix(c,'#FFF3CF',t)
def dark(c,t=.35):
    r,g,b=hx(c)
    return mix(c,'#0B1E4A' if b>r else '#7C4A1E' if g>205 and t<.6 else '#3A1A1E',t)
_n=[0]
def grad(c,ang='d',a=.38,b=.42):
    """light at the top left, dark at the bottom right"""
    _n[0]+=1; i='g%d'%_n[0]
    x1,y1,x2,y2={'d':(.05,0,.8,1),'v':(.3,0,.45,1),'h':(0,.4,1,.6)}[ang]
    return i,f'<linearGradient id="{i}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"><stop offset="0" stop-color="{lite(c,a)}"/><stop offset=".42" stop-color="{c}"/><stop offset="1" stop-color="{dark(c,b)}"/></linearGradient>'
def P(d,c,ang='d',line=None,w=1.6,a=.38,b=.42,x=''):
    """a solid piece"""
    i,g=grad(c,ang,a,b); s=f' stroke="{line or dark(c,.68)}" stroke-width="{w}" stroke-linejoin="round"' if w else ''
    return f'<defs>{g}</defs><path d="{d}" fill="url(#{i})"{s} {x}/>'
def F(d,c,o=1): return f'<path d="{d}" fill="{c}" opacity="{o}"/>'
def S(d,c,w,x=''): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {x}/>'
def rr(x,y,w,h,r): return f'M{x+r},{y}h{w-2*r}a{r},{r} 0 0 1 {r},{r}v{h-2*r}a{r},{r} 0 0 1 {-r},{r}h{-(w-2*r)}a{r},{r} 0 0 1 {-r},{-r}v{-(h-2*r)}a{r},{r} 0 0 1 {r},{-r}z'
def el(cx,cy,rx,ry=None): ry=ry or rx; return f'M{cx-rx},{cy}a{rx},{ry} 0 1 0 {2*rx},0a{rx},{ry} 0 1 0 {-2*rx},0z'
def G(s,t): return f'<g transform="{t}">{s}</g>'
def star(cx,cy,R,r,n=5):
    import math; return 'M'+'L'.join(f'{cx+(r if i%2 else R)*math.cos(-math.pi/2+i*math.pi/n):.1f},{cy+(r if i%2 else R)*math.sin(-math.pi/2+i*math.pi/n):.1f}' for i in range(2*n))+'z'
def paint(rgba,seed,K=22,noise=2.6,out=4.4):
    """rgba: big render (N x N). Flat patches, then the outline."""
    N=rgba.shape[0]; al=rgba[...,3].astype(np.float32)/255; rgb=rgba[...,:3].astype(np.float32)
    m=al>.5; ys,xs=np.nonzero(m)
    lab=cv2.cvtColor((rgb/255).astype(np.float32),cv2.COLOR_RGB2LAB)
    rs=np.random.RandomState(seed); f=np.zeros((N,N),np.float32)
    for g,w in ((7,1),(14,.55)):
        q=cv2.resize(rs.randn(g,g+3).astype(np.float32),(N,N),interpolation=cv2.INTER_CUBIC); f+=w*q
    ink=lab[...,0]<24
    lab[...,0]+=np.where(ink,0,f*noise)
    st=11.0; L=lab[...,0]; lab[...,0]=np.where(ink,L,np.round(L/st)*st)
    px=lab[ys,xs]; k=min(K,max(4,len(px)//50))
    _,lb,ce=cv2.kmeans(px[rs.choice(len(px),min(len(px),30000),False)].astype(np.float32),k,None,(3,25,.5),2,cv2.KMEANS_PP_CENTERS)
    d=((px[:,None,:]-ce[None])**2*np.array([1,1.6,1.6])).sum(2) if len(px)*k<4e7 else None
    lb=d.argmin(1); im=np.zeros((N,N),np.uint8); im[ys,xs]=lb+1
    im=np.where(m,cv2.medianBlur(im,7),0); im=np.where((im==0)&m,1,im)
    pal=np.vstack([[0,0,0],ce]).astype(np.float32); flat=cv2.cvtColor(pal[im],cv2.COLOR_LAB2RGB)*255
    r=int(round(out/100*N)); mk=(m*255).astype(np.uint8)
    dil=cv2.dilate(mk,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))); dil=cv2.GaussianBlur(dil,(0,0),1.2)
    o=np.zeros((N,N,4),np.float32); o[...,:3]=np.where(m[...,None],flat,np.array(hx(INK),np.float32)); o[...,3]=np.maximum(dil,mk)
    return o.clip(0,255).astype(np.uint8)
def trim(im,size,pad=1):
    a=im[...,3]>10; ys,xs=np.nonzero(a); im=im[ys.min():ys.max()+1,xs.min():xs.max()+1]; h,w=im.shape[:2]
    sc=(size-2*pad)/max(h,w); pm=im.astype(np.float32); pm[...,:3]*=pm[...,3:]/255
    pm=cv2.resize(pm,(max(1,round(w*sc)),max(1,round(h*sc))),interpolation=cv2.INTER_AREA)
    c=np.zeros((size,size,4),np.float32); y,x=(size-pm.shape[0])//2,(size-pm.shape[1])//2; c[y:y+pm.shape[0],x:x+pm.shape[1]]=pm
    A=c[...,3:]; c[...,:3]=np.where(A>0,c[...,:3]*255/np.maximum(A,1),0); return Image.fromarray(c.clip(0,255).astype(np.uint8))
