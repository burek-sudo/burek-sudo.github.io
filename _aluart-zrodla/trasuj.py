from PIL import Image
import numpy as np, potrace, json
im=Image.open('_aluart-zrodla/logo4x.png').convert('RGB')   # uklad 1960x1680
A=np.asarray(im.crop((30,930,1920,1330)).resize((1890*2,800),Image.LANCZOS)).astype(float).mean(2)
def trace(a,t,K,ox,oy):
    out=[]
    for c in potrace.Bitmap(np.where(a<t,0,255).astype(np.uint8)).trace(turdsize=200,alphamax=1.05,opttolerance=1.2):
        f=lambda p:'%.0f %.0f'%(p.x/K+ox,p.y/K+oy)
        s='M'+f(c.start_point)
        for g in c.segments: s+=('L'+f(g.c)+'L'+f(g.end_point)) if g.is_corner else 'C'+f(g.c1)+' '+f(g.c2)+' '+f(g.end_point)
        xs=[c.start_point.x]+[g.end_point.x for g in c.segments]
        out.append([s+'Z',min(xs)/K+ox,max(xs)/K+ox])
    return out
g=[]
for q in sorted(trace(A,172,2,30,930),key=lambda a:a[1]):
    for h in g:
        if q[1]>=h[1]-1 and q[2]<=h[2]+1: h[0]+=q[0];break
    else: g.append(q)
print([(round(a[1]),round(a[2]),len(a[0])) for a in g])
import re
def przes(d,dx): return re.sub(r'(-?\d+) (-?\d+)',lambda m:f'{int(m[1])+dx} {m[2]}',d)
# AluVetra -> AluArt z tych samych liter: A l u | A r t   (indeksy 0,1,2,0,6,5)
L=[przes(g[k][0],dx+237) for k,dx in((0,0),(1,0),(2,0),(0,706),(6,-388),(5,-6))]
P=[("M342 527L680 247L1030 499",20),("M680 247L1370 431L1642 601",17),("M352 543L1024 501",17),("M1024 501L1642 601",20),
("M366 540V780",17),("M502 402V770",14),("M671 262V760",17),("M839 372V756",15),("M1024 500V756",25),("M1191 530V760",14),("M1347 556V768",14),("M1476 576V776",12),("M1592 592V788",20),
("M895 308L1200 524",7),("M1100 364L1365 550",7),("M1240 402L1485 572",7)]
ZIEM="M150 812Q975 676 1800 815Q975 722 150 812Z"; SLON="M545 762A557 557 0 0 1 1440 768Q975 722 545 762Z"
json.dump(dict(litery=L,linie=P,ziemia=ZIEM,slonce=SLON),open('_aluart-zrodla/logo.json','w'))
dom=lambda c:''.join(f'<path d="{d}" stroke="{c}" stroke-width="{w}"/>' for d,w in P)+f'<path d="{ZIEM}" fill="{c}" stroke="none"/>'
def svg(vb,body,bg=''): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" fill="none" stroke-linejoin="round">{bg}{body}</svg>'
G='<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#cfe8f5" stop-opacity=".2"/><stop offset=".45" stop-color="#c2e3f4"/><stop offset="1" stop-color="#b5dcf2"/></linearGradient></defs>'
let=lambda a,b:''.join(f'<path d="{d}" fill="{a if i<3 else b}"/>' for i,d in enumerate(L))
full=svg('0 0 1960 1680',G+f'<path d="{SLON}" fill="url(#g)"/>'+dom('#4b5157')+let('#4b5157','#69a9c9'),'<rect width="1960" height="1680" fill="#fff"/>')
open('_aluart-zrodla/logo-test.svg','w').write(full)
open('aluart/img/logo-aluart.svg','w').write(svg('130 215 1690 1110',G+f'<path d="{SLON}" fill="url(#g)"/>'+dom('#4b5157')+let('#4b5157','#69a9c9')))
open('aluart/img/favicon.svg','w').write(svg('300 -120 1380 1380',f'<path d="{SLON}" fill="#bfe1f3"/>'+dom('#33434d').replace('stroke-width="7"','stroke-width="18"').replace('stroke-width="14"','stroke-width="30"')))
