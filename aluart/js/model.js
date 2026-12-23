/* Model 3D: budynek z wnęką w betonowej opasce (wieńcu) + szklany zestaw przesuwny. Używany w animacji składania i w konfiguratorze. */
(function(){
var T=THREE,C=.26,B=.3,LM=.75,PM=2.05,GL=2.1;   // szerokość opaski: boki i góra; mur z lewej i z prawej; głębokość wnęki [m]
var ss=function(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
/* dobór systemu wg kart GS H2400: skrzydło do 1,1 m; w jedną stronę poniżej 6 m, od 6 m na boki od środka, do 12 m */
window.dobierz=function(w,kier){
  var srodek=kier==='S'||w>=6000,pol=srodek?w/2:w,n=pol<=3200?3:pol<=4250?4:5;
  return {srodek:srodek,tory:n,skrzydla:srodek?2*n:n,kier:srodek?'S':(kier==='S'?'L':kier)};
};
window.ModelWienca=function(cv,opt){
  opt=opt||{};var me=this,r;
  r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:!!opt.zdjecie});
  r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  var sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,120),pm=new T.PMREMGenerator(r);
  sc.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;
  sc.add(new T.HemisphereLight(0xffffff,0xdfe6ea,.35));
  var sun=new T.DirectionalLight(0xfff3e2,1.5);sun.position.set(7,10,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;
  var sk=sun.shadow.camera;sk.left=sk.bottom=-11;sk.right=sk.top=11;sk.far=40;sc.add(sun,sun.target);
  var LIN=function(c){return new T.Color(c).convertSRGBToLinear()},M=function(o){o.color=LIN(o.color);return new T.MeshStandardMaterial(o)};   // kolory podajemy jak w CSS
  var mur=M({color:0xa9aba8,roughness:.95,envMapIntensity:.55}),plyta=M({color:0xc9ccca,roughness:.9,envMapIntensity:.5}),fuga=M({color:0xaeb3b3,roughness:1}),sofa=M({color:0x9aa7ad,roughness:1,envMapIntensity:.5}),sciana=M({color:0xf1efe9,roughness:.95,envMapIntensity:.5}),
      drzwi=M({color:0x2f363b,roughness:.5}),szybaD=M({color:0x7d929d,roughness:.12,metalness:.3,envMapIntensity:1.1});
  var al=function(){return M({color:0x383e42,roughness:.48,metalness:.35,transparent:true})},
      mT=al(),mS=al(),mD=al(),gum=M({color:0x1b1e20,roughness:.8,transparent:true}),
      gl=new T.MeshPhysicalMaterial({color:LIN(0xcfe6ee),roughness:.03,metalness:0,transparent:true,opacity:.24,envMapIntensity:1.5,clearcoat:1,side:T.DoubleSide,depthWrite:false}),
      kr=M({color:0x9fc4c4,roughness:.2,transparent:true,opacity:.75});
  var ziem=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.17}));ziem.rotation.x=-Math.PI/2;ziem.position.y=-.151;ziem.receiveShadow=true;sc.add(ziem);
  var G=new T.Group();sc.add(G);var runs=[],P={},box=null,lines=null;
  function bx(w,h,d,m,x,y,z,p){var q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=m!==gl&&m!==kr;q.receiveShadow=m!==gl;(p||G).add(q);return q}
  function otwor(w,h,kier){                    // jeden otwór w układzie x:0..w, y:0..h
    var g=new T.Group(),s=window.dobierz(w*1000,kier),n=s.tory,gl0=.058+(n-3)*.02,R={g:g,gora:new T.Group(),dol:new T.Group(),bok:new T.Group(),sk:[],w:w};
    g.add(R.gora,R.dol,R.bok);
    bx(w,.046,gl0,mT,w/2,h-.023,0,R.gora);bx(w,.012,gl0,mT,w/2,.006,0,R.dol);
    for(var i=0;i<n;i++)bx(w,.012,.005,mT,w/2,.016,(i-(n-1)/2)*.02,R.dol);
    bx(.012,h-.05,gl0,mS,.006,h/2,0,R.bok);bx(.012,h-.05,gl0,mS,w-.006,h/2,0,R.bok);
    var pol=s.srodek?w/2:w,sw=(pol-.02)/n+.026;
    function strona(lewa){for(var k=0;k<n;k++){
      var q=new T.Group(),hh=h-.075,z=((lewa?k:k)-(n-1)/2)*.02;
      bx(sw,hh-.05,.008,gl,0,.075+(hh-.05)/2,0,q);
      bx(sw,.06,.017,mD,0,.052,0,q);
      bx(.003,hh-.05,.0085,kr,-sw/2,.075+(hh-.05)/2,0,q);bx(.003,hh-.05,.0085,kr,sw/2,.075+(hh-.05)/2,0,q);
      var o=lewa?1:-1;if(k===n-1)bx(.026,hh-.05,.036,mD,o*(sw/2-.013),.075+(hh-.05)/2,0,q);
      if(k<n-1)bx(.012,.066,.024,gum,o*(sw/2-.008),.052,0,q);
      var a=.012+sw/2+k*(pol-.02-sw)/(n-1||1),b=.012+sw/2+k*.022;
      R.sk.push({q:q,a:lewa?a:w-a,b:lewa?b:w-b,z:z,k:R.sk.length});g.add(q)}}
    if(s.srodek){strona(true);strona(false)}else strona(kier!=='R');
    return R}
  /* stan: {w:mm, h:mm, kier:'L'|'R'|'S', ral:'#', szklo:''} */
  me.ustaw=function(s){
    P=s;while(G.children.length){var c=G.children[0];G.remove(c);c.traverse(function(o){if(o.geometry)o.geometry.dispose()})}
    runs=[];var W=s.w/1000,H=s.h/1000,x0=-W/2-C-LM,x1=W/2+C+PM,HT=H+B+.62,gl2=GL+.9,mz=.04;
    function blok(ax,bx_,ay,by,az,bz,mat){return bx(bx_-ax,by-ay,bz-az,mat,(ax+bx_)/2,(ay+by)/2,(az+bz)/2)}
    // bryła domu: mur z lewej i prawej, piętro nad wnęką, ściana w głębi
    blok(x0,-W/2-.015,-.15,HT,-gl2,mz,sciana);blok(W/2+.015,x1,-.15,HT,-gl2,mz,sciana);
    blok(-W/2-.015,W/2+.015,H+.015,HT,-gl2,mz,sciana);blok(-W/2-.015,W/2+.015,-.15,H+.015,-gl2,-GL,sciana);
    blok(x0-.05,x1+.05,HT,HT+.07,-gl2-.05,mz+.06,drzwi);
    // betonowa opaska wokół wnęki
    blok(-W/2-C,-W/2,-.15,H+B,-.19,.15,mur);blok(W/2,W/2+C,-.15,H+B,-.19,.15,mur);blok(-W/2,W/2,H,H+B,-.19,.15,mur);
    // posadzka i płyty przed domem
    blok(-W/2-.01,W/2+.01,-.15,0,-GL,.15,plyta);blok(x0-.1,x1+.1,-.15,-.012,.15,1.15,plyta);
    for(var t=x0+.7;t<x1;t+=.8)bx(.008,.004,.99,fuga,t,-.011,.65);bx(x1-x0+.18,.004,.008,fuga,(x0+x1)/2,-.011,.65);
    // drzwi balkonowe w głębi, okno i kinkiet na elewacji
    var dw=Math.min(2.4,W*.6),dh=Math.min(2.1,H-.12);bx(dw+.12,dh+.06,.05,drzwi,0,dh/2+.03,-GL+.02);
    [-1,1].forEach(function(k){bx(dw/2-.06,dh-.09,.02,szybaD,k*dw/4,dh/2+.025,-GL+.045)});
    var ox=W/2+C+PM/2+.03,oh=Math.min(1.3,H-.75);bx(1.16,oh+.12,.06,drzwi,ox,.75+oh/2,mz+.01);[-1,1].forEach(function(k){bx(.49,oh,.02,szybaD,ox+k*.27,.75+oh/2,mz+.04)});bx(1.3,.04,.16,mur,ox,.67,mz+.06);
    if(W>2.3){var sx=W/2-1.15;bx(1.7,.26,.72,sofa,sx,.27,-GL+.5);bx(1.7,.42,.16,sofa,sx,.58,-GL+.2);bx(.14,.42,.72,sofa,sx+.85,.36,-GL+.5);bx(.7,.05,.5,drzwi,sx-.1,.34,-GL+1.25);[-1,1].forEach(function(k){bx(.04,.32,.44,drzwi,sx-.1+k*.3,.16,-GL+1.25)})}
    var R=otwor(W,H,s.kier);R.g.position.set(-W/2,0,0);G.add(R.g);runs.push(R);
    box={x0:x0-.1,x1:x1+.1,y0:-.15,y1:HT+.07,z0:-gl2,z1:1.15,W:W,H:H,C:C};
    [mT,mS,mD].forEach(function(m){m.color.copy(LIN(s.ral||'#383e42'));m.metalness=s.ral==='#a5a8a6'?.7:.3});
    var g=s.szklo||'bezbarwne';gl.color.copy(LIN(g==='grafitowe'?0x39444a:g==='mleczne'?0xf2f6f7:0xcfe6ee));gl.opacity=me.gO=g==='grafitowe'?.58:g==='mleczne'?.8:.24;gl.roughness=g==='mleczne'?.55:.03;
    poloz();me.brud=true};
  me.etap=9;me.otw=0;
  function poloz(){var e=me.etap,g1=ss(.55,1.15,e),b1=ss(1.55,2.1,e);
    mT.opacity=ss(.55,.85,e);mS.opacity=ss(1.55,1.85,e);
    runs.forEach(function(R){R.gora.position.y=(1-g1)*.8;R.dol.position.z=(1-g1)*1.1;R.gora.visible=R.dol.visible=e>.55;
      R.bok.position.z=(1-b1)*.9;R.bok.visible=e>1.55;
      R.sk.forEach(function(s,i){var st=2.55+i*.55/R.sk.length,t=ss(st,st+.55,e);s.q.visible=e>st;
        s.q.position.set(s.a+(s.b-s.a)*me.otw,(1-t)*.05,s.z+(1-t)*1.7);s.q.rotation.x=(1-t)*.12})});
    var o=ss(2.55,2.95,e);mD.opacity=o;gum.opacity=o;gl.opacity=(me.gO||.24)*o;kr.opacity=.75*o}
  me.ruch=function(e,o){if(e===me.etap&&o===me.otw)return;me.etap=e;me.otw=o;poloz();me.brud=true};
  me.az=opt.az||.62;me.el=opt.el||.2;me.margX=opt.margX||.93;me.margY=opt.margY||.9;
  var v=new T.Vector3(),cel=new T.Vector3();
  function kadr(){if(!box)return;var d0=1.5,d1=70,dir=new T.Vector3(Math.sin(me.az)*Math.cos(me.el),Math.sin(me.el),Math.cos(me.az)*Math.cos(me.el));
    cel.set((box.x0+box.x1)/2,(box.y1+box.y0)/2,(box.z0+box.z1)/2);
    for(var i=0;i<18;i++){var d=(d0+d1)/2,ok=true;cam.position.copy(cel).addScaledVector(dir,d);cam.lookAt(cel);cam.updateMatrixWorld();
      for(var k=0;k<8&&ok;k++){v.set(k&1?box.x1:box.x0,k&2?box.y1:box.y0,k&4?box.z1:box.z0).project(cam);if(Math.abs(v.x)>me.margX||Math.abs(v.y)>me.margY||v.z>1)ok=false}
      if(ok)d1=d;else d0=d}
    cam.position.copy(cel).addScaledVector(dir,d1);cam.lookAt(cel);cam.updateMatrixWorld()}
  me.rozmiar=function(){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();me.brud=true};
  /* punkt sceny -> piksele (napisy z wymiarami) */
  me.rzut=function(x,y,z){v.set(x,y,z).project(cam);return [(v.x+1)/2*cv.clientWidth,(1-v.y)/2*cv.clientHeight]};
  me.dane=function(){return box};
  me.rysuj=function(){kadr();r.render(sc,cam);me.brud=false;if(me.po)me.po()};
  me.zdjecie=function(){me.rysuj();return cv.toDataURL('image/png')};
  var wid=true;if(window.IntersectionObserver)new IntersectionObserver(function(e){wid=e[0].isIntersecting;me.brud=true},{rootMargin:'20%'}).observe(cv);
  new ResizeObserver(me.rozmiar).observe(cv);
  (function petla(){requestAnimationFrame(petla);if(!wid)return;if(me.tik)me.tik();if(me.brud)me.rysuj()})();
  me.rozmiar();
};
})();
