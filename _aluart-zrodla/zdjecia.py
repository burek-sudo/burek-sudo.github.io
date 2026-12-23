import os,json
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageFilter,ImageOps
F='_aluart-zrodla/foto/';W='C:/Salgat/zdjecia-dla-klientow/ZABUDOWY WIEŃCE/';O='aluart/img/'
os.makedirs(O+'r',exist_ok=True)
w=[f for f in sorted(os.listdir(W)) if f.lower().endswith(('jpg','jpeg','png','webp'))]
G={
'zadaszenia':['IMG_0006','IMG_3088-scaled','IMG_3134-scaled','IMG_3523','IMG_3086-scaled','IMG_0789-scaled','0e4afac9-c6e9-40ca-bd35-03203bb97373','c5bf4cdb-c7a3-4000-9119-da6550f099e9'],
'zabudowy':['Zabudowy-1','Zabudowy-2','Zabudowy-3','Zabudowy-8-scaled','Zabudowy-4','Zabudowy-6','Zabudowy-5-scaled','Zabudowy-7-scaled'],
'przesuwne':['IMG_2648-scaled-1','System-Szyb-Przesuwnych-2-scaled','System-Szyb-Przesuwnych-3-1','System-Szyb-Przesuwnych-1-scaled','System-Szyb-Przesuwnych-7','System-Szyb-Przesuwnych-11','System-Szyb-Przesuwnych-12','System-Szyb-Przesuwnych-2-1','System-Szyb-Przesuwnych-8','System-Szyb-Przesuwnych-1-1','System-Szyb-Przesuwnych-3','System-Szyb-Przesuwnych-4'],
'refleksole':['Refleksole-3','Refleksole-4','Refleksole-1','Refleksole-2','Refleksole-5-scaled'],
'veranda':['System-Veranda-5-scaled','System-Veranda-1-1','System-Veranda-4-scaled'],
'wieniec':[10,8,0,5,3,1]}
TAB={'IMG_3088-scaled':[(80,1440,500,1625),(1675,1235,1815,1320)],'IMG_3086-scaled':[(895,1095,1025,1175),(2255,925,2560,1050)]}
ZN={'System-Szyb-Przesuwnych-7':.745,'System-Szyb-Przesuwnych-4':.735,'System-Szyb-Przesuwnych-8':.775}
def zrob(a):
    k,i,n=a
    im=ImageOps.exif_transpose(Image.open(W+w[n] if isinstance(n,int) else F+n+'.webp')).convert('RGB')
    for b in TAB.get(n,[]): im.paste(im.crop(b).resize((6,3)).resize((b[2]-b[0],b[3]-b[1]),Image.BICUBIC).filter(ImageFilter.GaussianBlur(6)),b[:2])
    if n in ZN: im=im.crop((0,0,im.width,int(im.height*ZN[n])))   # odciety stary znak
    if n=='System-Szyb-Przesuwnych-3': im=im.crop((0,0,im.width,im.height-45))
    for s,m in (('',1800),('-m',800)):
        c=im.copy();c.thumbnail((m,m));c.save(f'{O}r/{k}-{i+1:02d}{s}.webp',quality=80 if not s else 74,method=5)
        if not s: r=c.size
    return k,i+1,r
R=list(ThreadPoolExecutor(6).map(zrob,[(k,i,n) for k,v in G.items() for i,n in enumerate(v)]))
json.dump({k:[r[2] for r in R if r[0]==k] for k in G},open('_aluart-zrodla/galeria.json','w'))
for n,f,b in [('p-103','Refleksol103-1',(330,70,722,660)),('p-120zip','Refleksol-120ZIP1',(315,105,725,640)),('p-125','Refleksol-125-1-1024x996-1',(435,95,1020,930)),('p-veranda','Veranda-sls-large',(5,428,708,698)),('p-gs','PRZESUWKAKARTA5',(470,80,1410,945)),('p-slide','slide1',(110,80,722,505)),
 ('d-przesuwka','PRZESUWKA-WYCIeCIE3',None),('d-zadaszenie','ZADASZENIE-WYCIeCIA1',None),('d-veranda','Verdanda-sls-przekroj',None),('p-zadaszenie','ZADASZENIE-KARTA1',(180,120,870,685))]:
    im=Image.open(F+f+'.webp').convert('RGB');im=im.crop(b) if b else im
    if n=='p-slide': im.paste((255,255,255),(0,0,95,40))
    im.save(O+n+'.webp',quality=86)
S=Image.new('RGB',(1500,900),'#999')
for i,n in enumerate(['p-103','p-120zip','p-125','p-veranda','p-gs','p-slide','p-zadaszenie','r/zadaszenia-02','r/zadaszenia-05','r/przesuwne-05','r/przesuwne-09','r/przesuwne-12']):
    im=Image.open(O+n+'.webp');im.thumbnail((290,440));S.paste(im,(i%5*300,i//5*450))
S.save('_aluart-zrodla/wz/ciecia.jpg')
print(sum(os.path.getsize(O+'r/'+f) for f in os.listdir(O+'r'))//1024,'KB')
