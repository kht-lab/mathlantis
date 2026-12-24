import sys,io,zlib
from icons import *
from playwright.sync_api import sync_playwright
want=sys.argv[1:] or list(A); N=720
SZ={'word-scroll':300,'wsc-new':180,'wsc-fix':180,'wsc-got':180,'logo':512}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(viewport={'width':N,'height':N})
    for k in want:
        g.set_content(f'<style>*{{margin:0}}html,body{{background:transparent}}svg{{display:block}}</style><svg xmlns="http://www.w3.org/2000/svg" width="{N}" height="{N}" viewBox="-6 -6 112 112">{A[k]}</svg>')
        im=np.array(Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert('RGBA'))
        big=k in SZ; o=paint(im,zlib.crc32(k.encode())%9999,noise=1.6 if k[:5] in('q-die','q-boy','q-gir','i-use','q-dic') else 2.6,out=2.7 if k=='logo' else 2.7 if big else 4.2 if k[0]=='q' else 4.6)
        trim(o,SZ.get(k,128)).save(f"../app/pics/{'question' if k[:2]=='q-' else 'words' if k[:2]=='ws' or k[:4]=='word' else 'icon'}/{k}.webp",quality=84,method=6,alpha_quality=90)
    b.close()
