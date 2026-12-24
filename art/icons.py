from style import *
W,GO,ST,CR,NV,BL,CO,MI,PA='#A5602F','#F6AE2D','#CDB894','#F4E3BE','#23466E','#3F8FD0','#E4573D','#48B99A','#EFD9A8'
A={}
# ---------- small UI pictures ----------
def temple(cx,cy,s,c,l): # little temple mark
    return G(F('M-10,-4 L0,-11 L10,-4z',c)+F('M-9,8h18v3h-18z',c)+''.join(F(f'M{x},-2h3v9h-3z',c) for x in(-8,-1.5,5)),f'translate({cx},{cy}) scale({s})')
A['i-coin']=P(el(50,50,42),GO,b=.5)+S(el(50,50,32),dark(GO,.4),3)+S('M22,40a30,30 0 0 1 24,-20',lite(GO,.75),3.4)+temple(50,51,1.95,dark(GO,.62),0)
A['i-star']=P(star(50,53,48,23),GO,w=0,a=.5,b=.5)+''.join(F(d,c,o) for d,c,o in [('M50,5 L50,53 L35.500,34z',lite(GO,.6),.9),('M4.3,38 L50,53 L36,34.5z',lite(GO,.35),.8),('M50,53 L21.800,91.800 L50,76z',dark(GO,.3),.75),('M50,53 L78.200,91.800 L71.900,60.100z',dark(GO,.42),.8),('M50,53 L95.600,38.200 L71.900,60.100z',dark(GO,.2),.7)])
A['i-cal']=P(rr(12,18,76,74,7),CR,a=.5,b=.28)+P('M19,18h62a7,7 0 0 1 7,7v17h-76v-17a7,7 0 0 1 7,-7z',CO)+''.join(P(rr(x,8,9,22,4),GO) for x in(28,63))+S('M33,66 l12,13 l24,-26',MI,10)
A['i-tick']=P(el(50,50,41),MI,b=.5)+S('M22,40a30,30 0 0 1 22,-19',lite(MI,.6),4)+S('M30,53 l14,15 l27,-32','#FFF6DC',11)
A['i-qs']=P('M20,12h60v76h-60z',PA,w=1.4)+''.join(P(rr(9,y,82,13,6.5),PA,'v',a=.6)+P(rr(5,y-1.5,11,16,4),W)+P(rr(84,y-1.5,11,16,4),W) for y in(6,81))+''.join(S(f'M32,{y}h{w}',NV,5.5) for y,w in((35,36),(50,36),(65,22)))
A['i-fire']=P('M52,4 C56,24 84,36 82,64 C80,84 66,95 50,95 C34,95 18,84 18,63 C18,48 28,41 32,27 C39,31 42,38 42,45 C50,36 54,22 52,4z','#EE5A2C',a=.2,b=.3,w=0)+P('M53,36 C56,50 70,54 69,71 C68,84 60,92 50,92 C39,92 31,83 32,71 C33,62 39,59 41,52 C46,54 47,58 48,61 C52,54 54,46 53,36z','#FBA92F',a=.35,b=.1,w=0)+F('M51,64 C53,71 59,73 58,81 C57,88 54,91 50,91 C45,91 42,87 42,81 C43,75 49,73 51,64z','#FFE79A')
A['i-clock']=P(rr(16,6,68,12,5),W)+P(rr(16,82,68,12,5),W)+''.join(S(f'M{x},16v68',dark(W,.25),6) for x in(24,76))+P('M30,18h40c0,18 -14,24 -14,32s14,14 14,32h-40c0,-18 14,-24 14,-32s-14,-14 -14,-32z','#BFE3EE',a=.5,b=.3)+F('M36,30h28c-3,9 -10,13 -12,19h-4c-2,-6 -9,-10 -12,-19z',GO)+F('M34,80c1,-9 9,-13 16,-16c7,3 15,7 16,16z',GO)+S('M50,48v20',GO,3)
A['i-sound']=P('M8,36h20l26,-24v76l-26,-24h-20z',GO,b=.5)+F('M28,36 L54,12 V50 H8 V36z',lite(GO,.5),.5)+S('M66,34a22,22 0 0 1 0,32',CR,8)+S('M78,20a42,42 0 0 1 0,60',CR,8)
A['i-motion']=''.join(P(f'M6,{y}q14,-20 29,-2q14,-20 29,-2q14,-20 30,2v18q-15,-18 -30,0q-15,-18 -29,0q-15,-18 -29,2z',c,'v',w=0,a=.45,b=.25) for y,c in((26,'#7CC9E2'),(50,BL),(74,NV)))
def bust(hair,skin,top,girl=0):
    s=''
    if girl: s+=P('M20,44C18,12 34,4 50,4s32,8 30,40c0,16 6,22 4,34h-68c-2,-12 4,-18 4,-34z',hair,w=0,b=.3)
    s+=P('M8,96c0,-20 14,-29 30,-31h24c16,2 30,11 30,31z',top)+P('M41,56h18v14q-9,9 -18,0z',dark(skin,.12),w=0)+P(el(50,41,24,26),skin,a=.25,b=.2)
    s+=(P('M24,42C22,16 34,8 50,8s28,8 26,34c-6,-3 -10,-10 -12,-17c-10,9 -28,10 -40,17z',hair,w=0,b=.25) if girl else P('M24,40C18,14 34,6 52,7c20,0 28,14 24,33c-4,-4 -5,-9 -7,-14c-12,4 -28,2 -36,-2c-3,5 -5,11 -9,16z',hair,w=0,b=.25))
    s+=''.join(F(el(x,44,3.2,4.4),INK) for x in(41,59))+S('M43,55q7,6 14,0','#8A3B28',2.8)
    return s
A['i-user']=bust('#33303F','#F2C595',BL)+P('M37,66l13,12l13,-12l5,5l-18,17l-18,-17z',CR,w=0)
A['i-board']=P(rr(6,12,88,62,6),W)+P(rr(14,20,72,46,2),'#2F6B58',a=.12,b=.3)+S('M24,54l14,-14l12,8l22,-20','#FFF3D0',5.5)+P('M30,74h10l-6,20h-10z',W)+P('M60,74h10l6,20h-10z',W)
A['i-key']=G(P('M50,42h12v44h-12z M62,64h16v10h-16z M62,79h20v10h-20z',GO,w=0)+'<path fill-rule="evenodd" d="'+el(56,26,23)+el(56,26,9.5)+f'" fill="{GO}"/>'+S('M38,24a19,19 0 0 1 14,-15',lite(GO,.8),4)+S('M73,34a19,19 0 0 1 -15,10',dark(GO,.35),5),'rotate(38 52 52)')
A['i-lock']='<path d="M28,50v-16a22,22 0 0 1 44,0v16" fill="none" stroke="#B9C2C9" stroke-width="11"/>'+S('M26.500,40v-6a23,23 0 0 1 14,-21','#EEF2F0',3.5)+P(rr(14,44,72,50,9),GO,b=.5)+F(el(50,64,7.5),INK)+F('M46,66h8l3,16h-14z',INK)
A['i-app']=P(rr(16,5,68,90,9),NV,a=.2)+P(rr(23,14,54,68,3),'#7CC9E2',a=.4,b=.3)+F(el(50,88.5,3),CR)+S('M50,32v32M34,48h32','#FFF6DC',10)
A['i-out']=P(rr(12,6,48,88,4),W)+P(rr(20,14,32,72,2),dark(W,.45),w=0)+F(el(47,50,3.4),GO)+P('M54,42h20v-15l22,23l-22,23v-15h-20z',CO)
def medal(c,n): return P('M28,52L14,94l15,-6l9,11l13,-38z',BL)+P('M72,52L86,94l-15,-6l-9,11l-13,-38z',BL)+P(el(50,38,35),c,b=.5)+P(el(50,38,24.5),lite(c,.38),w=2.2,b=.2)+f'<text x="50" y="50.500" text-anchor="middle" font-family="DejaVu Sans" font-weight="900" font-size="34" fill="{INK}">{n}</text>'
A['i-m1'],A['i-m2'],A['i-m3']=medal(GO,1),medal('#B4C0CA',2),medal('#CF7F4B',3)
def tile(x,y,s,t,c=CR): return P(rr(x,y,s,s,s*.17),c,a=.55,b=.3)+(f'<text x="{x+s/2}" y="{y+s*.74}" text-anchor="middle" font-family="DejaVu Serif" font-weight="700" font-size="{s*.68}" fill="{INK}">{t}</text>' if t else '')
A['i-match']=S('M34,26C58,26 42,74 68,74',INK,12)+S('M34,26C58,26 42,74 68,74',GO,6)+tile(4,8,36,'A')+P(rr(60,56,36,36,6),MI)+F(star(78,74.500,14,6.5),'#FFF6DC')
A['i-gap']=P('M8,34h22c-7,-12 -2,-22 9,-22s16,10 9,22h22v21c12,-7 22,-2 22,9s-10,16 -22,9v23h-62z',GO,b=.45)
A['i-build']=tile(4,52,42,'b')+tile(53,52,42,'c')+G(tile(29,6,42,'a',GO),'rotate(-9 50 27)')
A['i-spell']=P('M14,64h58v26h-58z M14,64',PA,w=0)+P(rr(6,56,60,36,5),PA,a=.6)+S('M16,80h22','#2F7F69',5.5)+G(P('M44,8h16v52h-16z',GO)+P('M44,60h16l-8,18z','#F0CFA0')+F('M49.500,71h5l-2.500,7z',INK)+P('M44,0h16v10h-16z',CO),'rotate(38 52 40) translate(6,-2)')
def cloud(c): return P('M27,84a22,22 0 0 1 -3,-43a28,28 0 0 1 53,-5a21,21 0 0 1 2,48z',c,'v',a=.55,b=.25)
A['i-saved']=cloud('#DCEBEE')+S('M33,58l13,13l23,-26',MI,10)
A['i-saving']=cloud(PA)+S('M50,76v-28M37,58l13,-13l13,13',NV,8.5)
A['i-offline']=cloud('#EDB0A4')+S('M50,42v18','#B4303A',10)+F(el(50,74,5.6),'#B4303A')
# ---------- pictures for questions ----------
def pips(n,x,y,g,r): return ''.join(F(el(x+a*g,y+b*g,r),INK) for a,b in {1:[(0,0)],2:[(-1,-1),(1,1)],3:[(-1,-1),(0,0),(1,1)],4:[(-1,-1),(1,-1),(-1,1),(1,1)],5:[(-1,-1),(1,-1),(0,0),(-1,1),(1,1)],6:[(-1,-1),(1,-1),(-1,0),(1,0),(-1,1),(1,1)]}[n])
for n in range(1,7): A[f'q-die{n}']=P(rr(8,8,84,84,17),'#F6EBD2',a=.7,b=.24)+pips(n,50,50,22,8.6)
def iso(d,m): return G(d,f'matrix({m})')
A['q-dice']=P('M50,6L92,27L50,48L8,27z','#FBF1DA',a=.6,b=.05)+P('M8,27L50,48V96L8,75z','#EAD9B4',a=.25,b=.12)+P('M92,27L50,48V96L92,75z','#C9B083',a=.1,b=.3)+''.join(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="3.700" fill="{INK}"/>' for x,y in((50,16),(50,27),(50,38)))+''.join(G(F(el(0,0,4.6,5.4),INK),f'translate({x},{y}) skewY(26)') for x,y in((19,43),(39,53),(19,69),(39,79),(29,61)))+''.join(G(F(el(0,0,4.6,5.4),INK),f'translate({x},{y}) skewY(-26)') for x,y in((61,79),(81,43)))
A['q-coin']=P(el(50,50,42),GO,b=.5)+S(el(50,50,32),dark(GO,.4),3)+S('M22,40a30,30 0 0 1 24,-20',lite(GO,.75),3.4)+S('M39,34v32M61,34v32M39,50h22',dark(GO,.66),8)
A['q-boy']=bust('#3B3140','#F2C595',BL)
A['q-girl']=bust('#4A2D2B','#F5CBA0','#E0708E',1)
A['q-rain']=P('M27,60a19,19 0 0 1 -3,-38a25,25 0 0 1 48,-5a19,19 0 0 1 4,43z','#B7C9D6','v',a=.55,b=.35)+''.join(P(f'M{x},{y}c5,8 6,11 6,14a6,6 0 0 1 -12,0c0,-3 1,-6 6,-14z',BL,w=0) for x,y in((27,66),(50,74),(73,66)))
A['q-umbrella']=S('M50,44v40a9,9 0 0 1 -18,0',W,7)+P('M4,50C6,20 28,8 50,8s44,12 46,42c-8,-8 -22,-8 -30.500,0c-8,-8 -22,-8 -31,0c-8,-8 -22,-8 -30.500,0z',CO)+S('M50,9C38,20 34.500,34 34.500,50M50,9c12,11 15.500,25 15.500,41',dark(CO,.5),2)+F(el(50,6,4),GO)
A['q-book']=P('M4,20l46,8v64l-46,-9z',BL)+P('M96,20l-46,8v64l46,-9z',dark(BL,.15))+P('M10,14q22,-5 40,8v60q-18,-12 -40,-7z','#FBF1DA',a=.6,b=.15)+P('M90,14q-22,-5 -40,8v60q18,-12 40,-7z','#EBD9B4',a=.5,b=.2)+''.join(S(f'M{x},{y}q{dx},-1 {dx*1.05},4','#8C7B60',3.2) for y in(30,42,54) for x,dx in((18,22),(60,22)))
A['q-test']=G(P(rr(16,6,64,86,5),'#FBF1DA',a=.6,b=.25)+S('M27,22h32M27,36h40','#8C7B60',5)+S('M28,64l12,13l26,-29',MI,10),'rotate(-5 50 50)')
A['q-bus']=P('M8,22a10,10 0 0 1 10,-10h60a16,16 0 0 1 16,16v48h-86z',GO,'v',a=.35,b=.35)+''.join(P(rr(x,22,18,20,3),'#A9DCEB',a=.5,b=.3) for x in(14,36))+P('M58,22h18q12,0 12,14v26h-30z','#A9DCEB',a=.5,b=.3)+F('M8,52h48v6h-48z',CO)+F('M8,70h86v6h-86z',dark(GO,.5))+''.join(P(el(x,77,11),'#39424D',w=0)+F(el(x,77,4.6),'#D8DEE0') for x in(28,72))
A['q-clock']=P(el(50,50,43),W)+P(el(50,50,34),'#FBF1DA',a=.6,b=.2)+''.join(S(d,INK,3.6) for d in('M50,20v5','M50,75v5','M20,50h5','M75,50h5'))+S('M50,29v21l15,10',CO,6.5)+F(el(50,50,4.6),INK)
A['q-sun']=P(star(50,50,48,31,10),'#F08A2C',w=0,a=.25,b=.2)+P(el(50,50,28),'#FFC23C',a=.6,b=.3)
A['q-ice']=P('M26,50h48l-24,48z','#D9994E')+S('M36,54l22,28M50,52l14,18M64,54l-22,28M50,52l-14,18',dark('#D9994E',.4),2)+P('M20,46C16,22 32,6 50,6s34,16 30,40c-4,9 -11,9 -15,3c-5,8 -12,8 -16,1c-4,7 -11,7 -14,0c-5,6 -12,5 -15,-4z','#F2929C',a=.5,b=.3)+F(el(40,23,7,5),'#FFE6DF',.9)
A['q-sleep']=P('M58,8a44,44 0 1 0 34,62a36,36 0 0 1 -34,-62z','#FFCB4D',a=.5,b=.35)+''.join(S(d,CR,w) for d,w in(('M68,26h15l-15,17h15',6),('M88,8h9l-9,10h9',4)))
A['q-card']=G(P(rr(22,6,56,88,7),'#FBF1DA',a=.6,b=.25)+F('M50,70C24,52 32,32 42,32c5,0 7,4 8,7c1,-3 3,-7 8,-7c10,0 18,20 -8,38z',CO)+''.join(G(f'<text x="0" y="0" text-anchor="middle" font-family="DejaVu Serif" font-weight="700" font-size="17" fill="{CO}">K</text>',t) for t in('translate(33,25)','translate(67,76) rotate(180)')),'rotate(6 50 50)')
A['q-bag']=P('M30,26C6,44 2,94 24,95h52c22,-1 18,-51 -6,-69z','#D7B07A')+P('M30,6q6,7 12,1q8,7 16,0q6,6 12,-1l-3,18h-34z','#D7B07A')+S('M29,26q21,7 42,0',CO,6.5)+''.join(P(el(x,y,10.5),c,w=1.4) for x,y,c in((36,60,CO),(61,56,BL),(50,78,GO)))
A['i-chart']=P(rr(6,8,88,84,7),PA,a=.6)+P('M18,58h16v24h-16z',CO)+P('M42,38h16v44h-16z',GO)+P('M66,20h16v62h-16z',MI)
A['i-up']=P(el(50,50,42),BL,b=.5)+S('M22,40a30,30 0 0 1 22,-19',lite(BL,.6),4)+S('M50,74v-44M30,48l20,-20l20,20','#FFF6DC',11)
def face(s,t=5): return G(P(rr(22,6,56,88,7),'#FBF1DA',a=.6,b=.25)+s,f'rotate({t} 50 50)')
HEART='M0,17C-24,1 -15,-17 -7,-17c4,0 6,3 7,6c1,-3 3,-6 7,-6c8,0 17,18 -7,34z'
SPADE='M0,-19C6,-9 20,-3 18,8c-1,7 -11,9 -15,2l3,10h-12l3,-10c-4,7 -14,5 -15,-2c-2,-11 12,-17 18,-27z'
CLUB='M0,-18a9,9 0 0 1 8,13a9,9 0 1 1 -5,15l3,10h-12l3,-10a9,9 0 1 1 -5,-15a9,9 0 0 1 8,-13z'
DIAM='M0,-20L14,0L0,20L-14,0z'
def sym(d,x,y,k,c): return G(F(d,c),f'translate({x},{y}) scale({k})')
def let(t,c,x=50,y=66,z=46): return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="DejaVu Serif" font-weight="700" font-size="{z}" fill="{c}">{t}</text>'
A['q-red']=face(sym(HEART,50,29,.95,CO)+sym(DIAM,50,70,.95,CO))
A['q-black']=face(sym(SPADE,50,29,.95,INK)+sym(CLUB,50,71,.95,INK),-5)
A['q-heart']=face(sym(HEART,50,50,1.45,CO))
A['q-k']=face(let('K',NV)); A['q-q']=face(let('Q',NV),-5)
A['q-tail']=A['q-coin'].replace('M39,34v32M61,34v32M39,50h22','M35,35h30M50,35v32')
A['q-glasses']=bust('#3B3140','#F2C595',MI)+''.join(f'<circle cx="{x}" cy="44" r="8.5" fill="#DDF1F5" fill-opacity=".55" stroke="{INK}" stroke-width="3.6"/>' for x in(40,60))+S('M48.500,44h3M31,42l-6,-2M69,42l6,-2',INK,3.4)
def paper(t,c): return G(P(rr(16,6,64,86,5),'#FBF1DA',a=.6,b=.25)+S('M27,20h42M27,32h30','#8C7B60',5)+let(t,c,48,80,44),'rotate(-5 50 50)')
A['q-gradea']=paper('A',dark(MI,.25)); A['q-gradeb']=paper('B',BL)
# ---------- scrolls ----------
def rod(y,h=13,c=PA): return P(rr(14,y,72,h,h/2),c,'v',a=.65,b=.45)+''.join(P(rr(x,y-1.5,9,h+3,3.5),GO,'v')+P(rr(x2,y+1,9,h-2,4),W,'v') for x,x2 in((9,2),(82,89)))
def sheet(tear=''): return P('M17,15 L83,15 L81,30 L84,44 L80,58 L83,70 L81,87 L19,87 L20,72 L16,60 L20,46 L17,33z',PA,w=1.5,a=.5,b=.3)
def seal(x,y,r,c,mark): 
    import math
    return P(f'M{x-r*.7},{y+r*.3}l-5,{r*1.55}l{r*.5},-3l4,6l{r*.45},{-r*1.5}z',BL,w=1)+P(f'M{x+r*.7},{y+r*.3}l5,{r*1.55}l{-r*.5},-3l-4,6l{-r*.45},{-r*1.5}z',BL,w=1)+P(star(x,y,r*1.04,r*.9,11),c,w=1.4,b=.5)+mark
A['word-scroll']=sheet()+rod(5)+rod(82)+f'<text x="47" y="51" text-anchor="middle" font-family="DejaVu Serif" font-weight="700" font-size="35" fill="{NV}">Aa</text>'+seal(66,66,11.5,CO,temple(66,66.5,.66,'#8E2A20',0))
A['wsc-new']=G(rod(33,34)+P('M43,31.500h14v37h-14z',BL,'v')+S('M50,50l-13,24M50,50l13,24',BL,8)+P(el(50,50,8.5),GO),'rotate(-14 50 50)')
A['wsc-fix']=sheet()+S('M52,16l-7,11l9,9l-8,10',dark(PA,.62),3)+rod(5)+rod(82)+seal(50,58,18,CO,S('M50,48v11','#FFF6DC',6.5)+F(el(50,68,3.7),'#FFF6DC'))
A['wsc-got']=sheet()+rod(5)+rod(82)+seal(50,54,18,MI,S('M41,54l7,7.500l12,-15','#FFF6DC',6.5))
# ---------- the logo: the same temple as before, in warm stone and gold ----------
ST2='#EEDDB8'
def col(x): return P(f'M{x-6.2},33.500h12.4v4h-12.4z',ST2,'h',w=1.2,b=.24)+P(f'M{x-4.3},37.500h8.600l1.1,29h-10.800z',ST2,'h',w=1.2,a=.6,b=.42)+P(f'M{x-6.6},66.500h13.2v3.800h-13.2z',ST2,'h',w=1.2,b=.24)
A['logo']=(F('M14,30h72v42h-72z',INK)+P('M50,2L91,21.500v4h-82v-4z',ST2,'h',a=.55,b=.22)+P('M50,7.500L79,21h-58z','#2F6FA3','h',a=.12,b=.3,w=1.4)+P(el(50,15.500,4.4),GO,w=1.4)
 +F('M9,25.500h82v2.700h-82z',GO)+P('M12,28.200h76v5.300h-76z',ST2,'h',w=1.2,b=.24)+''.join(F(f'M{x},29.200h2.200v3.300h-2.200z','#8A6A3C') for x in(21,30,39,48.9,58,67,76))+''.join(col(x) for x in(20.5,40.2,59.8,79.5))
 +''.join(P(f'M{x},{y}h{100-2*x}v5h-{100-2*x}z',ST2,'h',w=1.3,a=.6,b=.26) for x,y in((9,70.3),(5,75.3),(1,80.3))))
