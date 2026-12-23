# Kadry 4:3 do strony glownej i Realizacji. (srodek x, srodek y, zblizenie, obrot w stopniach)
import os,sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageOps
I='aluart/img/r/';O='aluart/img/k/';os.makedirs(O,exist_ok=True)
K={
'zadaszenia-01':(.5,.47,1.05,0),'zadaszenia-02':(.6,.45,1.2,0),'zadaszenia-03':(.5,.5,1,0),'zadaszenia-04':(.53,.5,1.08,0),'zadaszenia-05':(.42,.45,1.3,0),'zadaszenia-07':(.6,.48,1.2,0),
'zabudowy-01':(.5,.5,1,0),'zabudowy-02':(.55,.5,1,0),'zabudowy-03':(.5,.5,1,0),'zabudowy-04':(.435,.45,1.15,0),'zabudowy-05':(.55,.6,1.15,0),'zabudowy-06':(.5,.5,1,0),
'przesuwne-01':(.5,.42,1.1,0),'przesuwne-02':(.5,.42,1.12,0),'przesuwne-03':(.5,.5,1,0),'przesuwne-05':(.5,.5,1,0),'przesuwne-06':(.56,.5,1.12,0),'przesuwne-07':(.46,.52,1.12,0),'przesuwne-08':(.42,.4,1.2,0),'przesuwne-13':(.43,.44,1.15,0),'przesuwne-14':(.5,.42,1.05,0),
'refleksole-01':(.5,.5,1.05,0),'refleksole-02':(.45,.55,1.08,0),'refleksole-04':(.55,.45,1.1,0),
'veranda-01':(.5,.45,1.1,0),'veranda-02':(.5,.5,1,0),'veranda-03':(.45,.45,1.1,0)}
WB={'veranda-01':(.8,1.0,1.42),'veranda-03':(.86,1.02,1.4)}   # korekta pomaranczowego swiatla
def zrob(f,W=1200,H=900):
    n=f[:-5];x,y,z,r=K.get(n,(.5,.5,1,0));im=Image.open(I+f).convert('RGB')
    if r: im=im.rotate(r,Image.BICUBIC)
    if n in WB: im=Image.merge('RGB',[c.point(lambda v,m=m:min(255,int(255*(v*m/255)**.88))) for c,m in zip(im.split(),WB[n])])
    w,h=im.size;s=min(w/W,h/H)/z;cw,ch=W*s,H*s
    l=min(max(x*w-cw/2,0),w-cw);t=min(max(y*h-ch/2,0),h-ch)
    im=im.crop((int(l),int(t),int(l+cw),int(t+ch)))
    a=im.resize((W,H),Image.LANCZOS);a.save(O+n+'.webp',quality=80,method=5);a.resize((600,450),Image.LANCZOS).save(O+n+'-m.webp',quality=76,method=5)
if __name__=='__main__':
    for f in os.listdir(O): os.remove(O+f)
    fs=[n+'.webp' for n in K]
    list(ThreadPoolExecutor(6).map(zrob,fs))
    print(len(fs),sum(os.path.getsize(O+f) for f in os.listdir(O))//1024,'KB')
