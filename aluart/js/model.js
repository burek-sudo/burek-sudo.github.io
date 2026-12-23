/* Model 3D: dom z wnęką w betonowej opasce (wieńcu) + szklany zestaw przesuwny.
   Dom jest sklejany w jedną siatkę na materiał, obraz rysuje się tylko wtedy, gdy coś się zmienia. */
(function(){
var T=THREE,C=.26,B=.3,LM=.95,PM=2.3,GL=2.2,DD=5.6,MZ=.04,KAT=.4;   // opaska: boki, góra; mur z lewej, z prawej; głębokość wnęki i domu [m]; spadek dachu
var ss=function(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},LIN=function(c){return new T.Color(c).convertSRGBToLinear()};
var ziarno=7,los=function(){ziarno=(ziarno*16807)%2147483647;return ziarno/2147483647};
/* tekstury rysowane w pamięci: nic się nie pobiera */
function tek(n,m,f){var c=document.createElement('canvas');c.width=c.height=n;var g=c.getContext('2d');f(g,n);var t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/m,1/m);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
function szum(g,n,ile,r,jas,a){for(var i=0;i<ile;i++){var v=los()<.5?0:255;g.fillStyle='rgba('+v+','+v+','+v+','+a*los()+')';var s=r*(.4+los());g.fillRect(los()*n,los()*n,s,s*jas)}}
/* sklejanie brył */
var SC=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
function Zbior(){this.l=[]}
Zbior.prototype={
  _b:function(m){for(var i=0;i<this.l.length;i++)if(this.l[i].m===m)return this.l[i];var b={m:m,p:[],n:[],u:[],i:[]};this.l.push(b);return b},
  box:function(w,h,d,m,x,y,z,rx){var b=this._b(m),co=Math.cos(rx||0),si=Math.sin(rx||0),H=[w/2,h/2,d/2];
    for(var f=0;f<6;f++){var N=SC[f],ax=f>>1,s=N[ax],u=ax===0?2:0,v=ax===1?2:1,o=b.p.length/3;
      for(var k=0;k<4;k++){var a=(k===1||k===2)?1:-1,c=k>1?1:-1,P=[0,0,0];P[ax]=s*H[ax];P[u]=a*H[u];P[v]=c*H[v];
        var X=P[0]+x,Y=P[1]*co-P[2]*si+y,Z=P[1]*si+P[2]*co+z;b.p.push(X,Y,Z);b.n.push(N[0],N[1]*co-N[2]*si,N[1]*si+N[2]*co);
        b.u.push(rx?P[u]:(u===0?X:Z),rx?P[v]:(v===1?Y:Z))}
      var od=(ax===0?-s:ax===1?-s:s)>0;if(od)b.i.push(o,o+1,o+2,o,o+2,o+3);else b.i.push(o,o+2,o+1,o,o+3,o+2)}return this},
  blok:function(a,b,c,d,e,f,m){return this.box(b-a,d-c,f-e,m,(a+b)/2,(c+d)/2,(e+f)/2)},
  geo:function(g,m,x,y,z,sx,sy,sz,rx,ry,rz){var b=this._b(m),M4=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0)),new T.Vector3(sx||1,sy||sx||1,sz||sx||1)),NM=new T.Matrix3().getNormalMatrix(M4),v=new T.Vector3(),o=b.p.length/3,A=g.attributes,i;
    for(i=0;i<A.position.count;i++){v.fromBufferAttribute(A.position,i).applyMatrix4(M4);b.p.push(v.x,v.y,v.z);v.fromBufferAttribute(A.normal,i).applyMatrix3(NM).normalize();b.n.push(v.x,v.y,v.z);b.u.push(A.uv?A.uv.getX(i):0,A.uv?A.uv.getY(i):0)}
    if(g.index)for(i=0;i<g.index.count;i++)b.i.push(g.index.getX(i)+o);else for(i=0;i<A.position.count;i++)b.i.push(i+o);return this},
  troj:function(p,n,m){var b=this._b(m),o=b.p.length/3;p.forEach(function(q){b.p.push(q[0],q[1],q[2]);b.n.push(n[0],n[1],n[2]);b.u.push(n[0]?q[2]:q[0],q[1])});b.i.push(o,o+1,o+2);return this},
  do:function(G,cien){this.l.forEach(function(b){var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));g.setIndex(b.i);
    var q=new T.Mesh(g,b.m);q.castShadow=!b.m.userData.bez&&cien!==false;q.receiveShadow=!b.m.userData.bez;G.add(q)});return G}};
/* roślina: kula z nierówną powierzchnią (zw>0: zwęża się ku górze) */
function krzak(det,nier,zw){var g=new T.IcosahedronGeometry(1,det),p=g.attributes.position,v=new T.Vector3();
  for(var i=0;i<p.count;i++){v.fromBufferAttribute(p,i);var h=Math.sin(v.x*127.1+v.y*311.7+v.z*74.7)*43758.5;h-=Math.floor(h);var s=1-nier*h,t=1-zw*(v.y+1)/2;p.setXYZ(i,v.x*s*t,v.y*(1-nier*h*.4),v.z*s*t)}g.computeVertexNormals();
  var n=g.attributes.normal;for(i=0;i<n.count;i++){v.fromBufferAttribute(p,i).normalize().multiplyScalar(1.1);v.x+=n.getX(i);v.y+=n.getY(i);v.z+=n.getZ(i);v.normalize();n.setXYZ(i,v.x,v.y,v.z)}return g}
function trawa(ile,h){var p=[],n=[];for(var i=0;i<ile;i++){var a=los()*6.28,r=los()*.1,H=h*(.6+.4*los()),o=H*(.18+.5*los()),c=Math.cos(a),s=Math.sin(a),x=c*r,z=s*r,w=.007;
    p.push(x-s*w,0,z+c*w,x+s*w,0,z-c*w,x+c*o*.35,H*.65,z+s*o*.35, x+c*o*.35-s*w,H*.62,z+s*o*.35+c*w,x+c*o*.35+s*w,H*.62,z+s*o*.35-c*w,x+c*o,H*.95,z+s*o);for(var k=0;k<6;k++)n.push(c*.4,.9,s*.4)}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));return g}
function poduszka(w,h,d,r){var s=new T.Shape(),a=w/2-r,b=d/2-r;s.moveTo(-a,-b-r*.5);s.lineTo(a,-b-r*.5);s.quadraticCurveTo(a+r*.5,-b-r*.5,a+r*.5,-b);s.lineTo(a+r*.5,b);s.quadraticCurveTo(a+r*.5,b+r*.5,a,b+r*.5);s.lineTo(-a,b+r*.5);s.quadraticCurveTo(-a-r*.5,b+r*.5,-a-r*.5,b);s.lineTo(-a-r*.5,-b);s.quadraticCurveTo(-a-r*.5,-b-r*.5,-a,-b-r*.5);
  var g=new T.ExtrudeGeometry(s,{depth:h-r,bevelThickness:r/2,bevelSize:r/2,bevelSegments:3,curveSegments:4});g.rotateX(-Math.PI/2);g.translate(0,r/2,0);return g}

window.ModelWienca=function(cv,opt){
  opt=opt||{};var me=this,dotyk=matchMedia('(hover:none)').matches,r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
  r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false;
  var sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.5,90);
  /* otoczenie do odbić: niebo, linia drzew, trawnik */
  (function(){var s=new T.Scene(),t=tek(256,1,function(g,n){var a=g.createLinearGradient(0,0,0,n);[[0,'#6fa3cf'],[.3,'#b5d3e8'],[.47,'#f4f8fa'],[.5,'#8fa08a'],[.54,'#77856a'],[.6,'#a7a99b'],[1,'#8d9184']].forEach(function(x){a.addColorStop(x[0],x[1])});g.fillStyle=a;g.fillRect(0,0,n,n);g.fillStyle='rgba(255,255,255,.55)';for(var i=0;i<26;i++){g.beginPath();g.ellipse(los()*n,n*(.12+.26*los()),18+22*los(),4+5*los(),0,0,7);g.fill()}g.fillStyle='#6b7a60';for(i=0;i<60;i++){var h=6+10*los();g.fillRect(los()*n,n*.515-h,7,h)}});
    s.add(new T.Mesh(new T.SphereGeometry(20,32,24),new T.MeshBasicMaterial({map:t,side:T.BackSide})));var l=new T.Mesh(new T.SphereGeometry(1.6,12,8),new T.MeshBasicMaterial({color:new T.Color(14,13,11)}));l.position.set(-7,11,9);s.add(l);var pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(s,.015).texture;pm.dispose()})();
  sc.add(new T.HemisphereLight(0xdfeaf5,0xb9b4a2,.72));
  var sun=new T.DirectionalLight(0xfff0dc,2.5);sun.position.set(-6.5,9.5,9);sun.castShadow=true;sun.shadow.mapSize.setScalar(dotyk?1024:2048);sun.shadow.radius=3;sun.shadow.bias=-.0005;sun.shadow.normalBias=.025;sc.add(sun,sun.target);
  var M=function(o){o.color=LIN(o.color===undefined?0xffffff:o.color);if(o.envMapIntensity===undefined)o.envMapIntensity=.55;return new T.MeshStandardMaterial(o)};
  /* powierzchnie matowe: lżejszy materiał bez odbić */
  var L=function(o){return new T.MeshLambertMaterial({color:LIN(o.color===undefined?0xffffff:o.color),map:o.map||null,side:o.side||T.FrontSide,transparent:!!o.transparent})};
  var tynk=L({color:0xf3f0ea,roughness:.95,map:tek(256,1.6,function(g,n){g.fillStyle='#fff';g.fillRect(0,0,n,n);szum(g,n,5200,2.4,1,.06)})}),
      beton=L({color:0x85898a,roughness:.9,map:tek(512,2.4,function(g,n){g.fillStyle='#f4f4f4';g.fillRect(0,0,n,n);szum(g,n,90,120,.5,.035);szum(g,n,5000,3,1,.09);g.fillStyle='rgba(0,0,0,.35)';for(var i=0;i<60;i++){g.beginPath();g.arc(los()*n,los()*n,.8+los()*1.4,0,7);g.fill()}})}),
      cokol=L({color:0x5d6265,roughness:.9}),bialy=L({color:0xe9e7e2,roughness:.8}),
      dach=M({color:0x3b4146,roughness:.55,metalness:.45,envMapIntensity:.8}),ciemny=M({color:0x2b3034,roughness:.5,metalness:.3}),
      plyty=L({color:0xc9c6bf,roughness:.85,map:tek(1024,3.2,function(g,n){var k=n/4;for(var i=0;i<4;i++)for(var j=0;j<4;j++){var v=236+Math.round(los()*18);g.fillStyle='rgb('+v+','+v+','+(v-3)+')';g.fillRect(i*k,j*k,k,k)}szum(g,n,9000,3,1,.06);g.strokeStyle='rgba(60,60,58,.62)';g.lineWidth=3;for(i=0;i<=4;i++){g.beginPath();g.moveTo(i*k,0);g.lineTo(i*k,n);g.moveTo(0,i*k);g.lineTo(n,i*k);g.stroke()}})}),
      drewno=[0xa9713f,0xb67e4a,0x9c6637].map(function(c){return L({color:c})}),kora=L({color:0x6b4a33,roughness:1}),
      tkan=L({color:0xd9d5cc,roughness:1}),tkanB=L({color:0x4f86a6,roughness:1}),dywan=L({color:0xb9b2a4,roughness:1}),donica=L({color:0x4a5054,roughness:.8}),
      zielB=L({color:0x4f7340,roughness:1,envMapIntensity:.4}),zielT=L({color:0x3f6238,roughness:1,envMapIntensity:.35}),zielG=L({color:0x9aa760,roughness:1,side:T.DoubleSide}),
      lampa=M({color:0xfff1d6,roughness:.4,emissive:LIN(0xffd79a),emissiveIntensity:.9}),
      wnt=tek(512,1,function(g,n){var a=g.createLinearGradient(0,0,0,n);a.addColorStop(0,'#3c4247');a.addColorStop(.75,'#5a5348');a.addColorStop(1,'#7b6a53');g.fillStyle=a;g.fillRect(0,0,n,n);var b=g.createRadialGradient(n*.62,n*.3,4,n*.62,n*.3,n*.36);b.addColorStop(0,'rgba(255,224,170,.95)');b.addColorStop(.12,'rgba(255,206,140,.55)');b.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=b;g.fillRect(0,0,n,n);
        g.fillStyle='#2f3539';g.fillRect(n*.36,n*.66,n*.34,n*.16);g.fillStyle='#8c8f8c';g.fillRect(n*.38,n*.58,n*.3,n*.11);[[0,.17],[.84,1]].forEach(function(z){for(var x=z[0];x<z[1];x+=.021){g.fillStyle=Math.round(x/.021)%2?'#d8d2c6':'#c2bbad';g.fillRect(x*n,0,n*.022,n)}})}),
      okno=M({roughness:.06,map:wnt,emissive:0xffffff,emissiveMap:wnt,emissiveIntensity:.2,envMapIntensity:1});
  /* zestaw przesuwny: osobne materiały, bo elementy wchodzą po kolei */
  var al=function(){return M({color:0x383e42,roughness:.45,metalness:.4,transparent:true,envMapIntensity:.8})},mG=al(),mB=al(),mS=al(),mD=al(),gum=M({color:0x1b1e20,roughness:.8,transparent:true}),
      gl=new T.MeshStandardMaterial({color:LIN(0xcfe6ee),roughness:.02,transparent:true,opacity:.14,envMapIntensity:2.6,side:T.DoubleSide,depthWrite:false}),kr=M({color:0x8fbdbb,roughness:.2,transparent:true,opacity:.7});
  gl.userData.bez=kr.userData.bez=true;
  /* trawnik gasnący ku brzegom */
  var traw=L({color:0xa9bd86,roughness:1,transparent:true,map:tek(512,3,function(g,n){g.fillStyle='#e6ebdc';g.fillRect(0,0,n,n);for(var i=0;i<9000;i++){g.fillStyle=['rgba(70,100,45,.22)','rgba(255,255,220,.2)','rgba(110,140,70,.22)'][i%3];g.fillRect(los()*n,los()*n,1.6,3+5*los())}}),envMapIntensity:.4});traw.userData.bez=true;
  traw.onBeforeCompile=function(s){s.uniforms.uR={value:me.uR};s.vertexShader='varying vec2 vXZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvXZ=(modelMatrix*vec4(position,1.)).xz;');s.fragmentShader='uniform vec3 uR;varying vec2 vXZ;\n'+s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a*=1.-smoothstep(.52,1.,length((vXZ-vec2(uR.x,-2.))/vec2(uR.y,uR.z)));')};
  me.uR=new T.Vector3(0,9,8);
  var pl=new T.PlaneGeometry(70,50);(function(u,p){for(var i=0;i<u.count;i++)u.setXY(i,p.getX(i),p.getY(i))})(pl.attributes.uv,pl.attributes.position);var ziem=new T.Mesh(pl,traw);ziem.rotation.x=-Math.PI/2;ziem.position.y=-.16;ziem.receiveShadow=true;ziem.renderOrder=-1;sc.add(ziem);
  var Gk=krzak(dotyk?5:7,.16,0),Gt=krzak(dotyk?6:9,.2,.72),Gw=[trawa(90,.95),trawa(80,.8)],Wal=new T.CylinderGeometry(1,1,1,20),Don=new T.CylinderGeometry(1,.78,1,20),Kul=new T.SphereGeometry(1,18,12),Pd={};
  var pod=function(w,h,d){var k=w+'_'+h+'_'+d;return Pd[k]||(Pd[k]=poduszka(w,h,d,.07))};
  var G=new T.Group(),K=new T.Group(),Ro=new T.Group(),Z=null,P={},box=null;sc.add(G,K,Ro);
  /* rośliny to stałe siatki: przy zmianie wymiarów zmienia się tylko ich miejsce */
  var nr=0;function ros(g,m,x,y,z,sx,sy,sz,ry){var q=Ro.children[nr++];if(!q){q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;Ro.add(q)}q.geometry=g;q.material=m;q.visible=true;q.position.set(x,y,z);q.scale.set(sx,sy||sx,sz||sx);q.rotation.y=ry||0}
  function sprz(g){while(g.children.length){var c=g.children[0];g.remove(c);c.traverse(function(o){if(o.geometry)o.geometry.dispose()})}}
  function okienko(z,x,y,w,h,zz,n){z.box(w+.12,h+.12,.09,ciemny,x,y,zz);z.geo(new T.PlaneGeometry(w,h),okno,x,y,zz+.047);for(var i=1;i<n;i++)z.box(.06,h,.05,ciemny,x-w/2+i*w/n,y,zz+.05)}
  function dom(W,H){
    var z=new Zbior(),xl=-W/2-C,xr=W/2+C,x0=xl-LM,x1=xr+PM,HT=H+B+.42,zr=(MZ-DD)/2,tg=Math.tan(KAT),yr=HT+(MZ-zr)*tg,i;
    /* mury, szczyty, cokół */
    z.blok(x0,-W/2-.02,-.16,HT,-DD,MZ,tynk).blok(W/2+.02,x1,-.16,HT,-DD,MZ,tynk).blok(-W/2-.02,W/2+.02,H+.02,HT,-DD,MZ,tynk).blok(-W/2-.02,W/2+.02,-.16,H+.02,-DD,-GL,tynk);
    z.troj([[x0,HT,-DD],[x0,HT,MZ],[x0,yr,zr]],[-1,0,0],tynk).troj([[x1,HT,MZ],[x1,HT,-DD],[x1,yr,zr]],[1,0,0],tynk);
    z.blok(x0-.02,xl,-.16,.1,-DD,MZ+.02,cokol).blok(xr,x1+.02,-.16,.1,-DD,MZ+.02,cokol);
    /* dach na rąbek, podbitka, rynny, komin, okna dachowe */
    var ok=.34,Lx=x1-x0+.7,xc=(x0+x1)/2,Ls=(ok-zr)/Math.cos(KAT),cz=(ok+zr)/2,cy=yr-(cz-zr)*tg,nx=Math.sin(KAT),ny=Math.cos(KAT),kl=function(o,k){return [cy+o*ny,k>0?cz+o*nx:2*zr-cz-o*nx]};
    [1,-1].forEach(function(k){var a=kl(.1,k),b=kl(.015,k),c=kl(.2,k),e=kl(.17,k);z.box(Lx,.15,Ls,dach,xc,a[0],a[1],k*KAT).box(Lx-.04,.02,Ls-.04,bialy,xc,b[0],b[1],k*KAT);
      var n=Math.round(Lx/.5);for(var i=0;i<=n;i++)z.box(.022,.05,Ls,dach,xc-Lx/2+.011+i*(Lx-.022)/n,e[0]+.02,e[1],k*KAT)});
    z.box(Lx,.05,.3,dach,xc,yr+.2,zr);
    var yo=yr-(ok-zr)*tg+.08;z.geo(Wal,ciemny,xc,yo,ok+.07,.065,Lx+.02,.065,0,0,Math.PI/2);z.geo(Wal,ciemny,x1-.14,(yo-.3)/2-.05,MZ+.06,.04,yo-.2,.04);z.geo(Wal,ciemny,x1-.14,yo-.13,(ok+MZ)/2+.07,.04,.52,.04,1.15);
    var kx=x1-1.5;z.box(.55,1.5,.55,tynk,kx,yr+.05,zr-.5).box(.68,.07,.68,ciemny,kx,yr+.83,zr-.5);
    var no=W>4.6?2:1;for(i=0;i<no;i++){var ox=(no===1?-.1:(i-.5)*Math.min(3,W*.42)),q=kl(.2,1);z.box(.84,.09,1.24,ciemny,ox,q[0],q[1],KAT).box(.7,.1,1.1,okD,ox,q[0]+.004,q[1],KAT)}
    /* betonowa opaska wokół wnęki */
    z.blok(xl,-W/2,-.16,H+B,-.2,.13,beton).blok(W/2,xr,-.16,H+B,-.2,.13,beton).blok(-W/2,W/2,H,H+B,-.2,.13,beton);
    /* posadzka i taras */
    var tx=xr+.55;z.blok(-W/2-.01,W/2+.01,-.16,0,-GL,.16,plyty).blok(x0-.25,tx,-.16,-.012,.16,2.15,plyty);
    /* drzwi balkonowe w głębi */
    var dw=Math.min(3.2,W*.66),dh=Math.min(2.15,H-.1);okienko(z,0,dh/2+.03,dw,dh-.06,-GL+.03,dw>2?3:2);
    /* prawa ściana: lamele z oknem */
    var ax=xr+.42,bx=x1-.42,lw=.085,n=Math.floor((bx-ax)/.115),lg=HT-.1,oh=Math.min(1.35,H-.7),ow=bx-ax-.62,mx=(ax+bx)/2,oy=.78+oh/2;
    z.blok(ax-.03,bx+.03,.1,lg,MZ,MZ+.02,kora);
    for(i=0;i<n;i++){var lx=ax+(i+.5)*(bx-ax)/n,m=drewno[(i*7+(i%3))%3];if(Math.abs(lx-mx)<ow/2+.1){z.blok(lx-lw/2,lx+lw/2,.1,oy-oh/2-.09,MZ,MZ+.05,m);if(oy+oh/2+.08<lg)z.blok(lx-lw/2,lx+lw/2,oy+oh/2+.08,lg,MZ,MZ+.05,m)}else z.blok(lx-lw/2,lx+lw/2,.1,lg,MZ,MZ+.05,m)}
    okienko(z,mx,oy,ow,oh,MZ+.04,2);z.box(ow+.24,.04,.18,ciemny,mx,oy-oh/2-.08,MZ+.1);
    /* okno w ścianie szczytowej */
    z.box(.09,1.62,1.32,ciemny,x0-.005,1.35,-2.6);z.geo(new T.PlaneGeometry(1.2,1.5),okno,x0-.055,1.35,-2.6,1,1,1,0,-Math.PI/2);z.box(.05,1.5,.06,ciemny,x0-.05,1.35,-2.6);
    /* kinkiety, lampa we wnęce */
    z.box(.09,.24,.1,ciemny,xl-.32,Math.min(1.75,H-.2),MZ+.05).box(.05,.02,.06,lampa,xl-.32,Math.min(1.75,H-.2)-.13,MZ+.05);
    if(H>1.9){z.box(.012,.32,.012,ciemny,W>2.6?W/2-1.3:0,H-.14,-GL+1.1);z.geo(Kul,lampa,W>2.6?W/2-1.3:0,H-.38,-GL+1.1,.12)}
    /* meble */
    if(W>2.3){var S=Math.min(1,(W-.5)/2.6),sx=W/2-.18-1.05*S,sz=-GL+.62;
      z.box(2.1*S,.1,.86,ciemny,sx,.13,sz);[-.5,.5].forEach(function(k){z.geo(pod(1,.2,.72),tkan,sx+k*S,.18,sz+.05,S,1,1);z.geo(pod(.94,.2,.44),tkan,sx+k*S,.6,sz-.24,S,1,1,1.32)});
      z.geo(pod(.46,.16,.42),tkanB,sx-.62*S,.56,sz-.02,.9,.9,.9,1.1,.25);z.geo(pod(.46,.16,.42),tkanB,sx+.7*S,.56,sz-.02,.8,.8,.8,1.1,-.3);
      z.box(2.3*S,.012,1.5,dywan,sx,.008,sz+.95);z.geo(Wal,drewno[1],sx-.1,.36,sz+1.02,.36,.04,.36);z.geo(Wal,ciemny,sx-.1,.18,sz+1.02,.035,.34,.035);z.geo(Wal,ciemny,sx-.1,.02,sz+1.02,.2,.02,.2);
      if(W>3.4){z.geo(Don,donica,-W/2+.45,.22,-GL+.5,.2,.44,.2);ros(Gk,zielB,-W/2+.45,.85,-GL+.5,.33,.45,.33)}}
    /* rośliny przed domem */
    z.geo(Don,donica,x0+.42,.2,.62,.24,.44,.24);ros(Gk,zielB,x0+.42,.68,.62,.34);
    var rb=x1+.15;z.blok(tx+.06,rb,-.17,-.13,.12,1.15,cokol);
    [[.12,.6,.34],[.4,.42,.24],[.86,.62,.3]].forEach(function(k){ros(Gk,zielB,tx+.06+(rb-tx-.06)*k[0]+.12,-.13+k[2]*.8,k[1],k[2])});
    ros(Gw[0],zielG,tx+(rb-tx)*.62,-.13,.62,1);ros(Gw[1],zielG,tx+(rb-tx)*.3,-.13,.85,.9);ros(Gw[1],zielG,rb-.05,-.13,.4,1,1,1,2);
    /* żywopłot z tui w tle */
    [[x0-1.5,-5.2,1.25],[x0-2.5,-5.6,1.4],[x1+1.2,-4.3,1.3],[x1+2.15,-4.6,1.45],[x1+3.1,-4.5,1.3]].forEach(function(k,i){ros(Gt,zielT,k[0],k[2]*1.02-.2,k[1],.62,k[2],.62,i*1.7)});
    z.do(G);for(i=nr;i<Ro.children.length;i++)Ro.children[i].visible=false;nr=0;
    box={x0:x0-.35,x1:x1+.35,y0:-.16,y1:yr+.25,z0:-DD,z1:1.1,W:W,H:H,C:C};
    me.uR.set(xc,Lx/2+5.2,8.6);
    var sk=sun.shadow.camera,R=Lx/2+3.4;sun.target.position.set(xc,0,-2);sun.position.set(xc-6.5,9.5,7);sk.left=-R;sk.right=R;sk.top=7.5;sk.bottom=-7;sk.near=1;sk.far=30;sk.updateProjectionMatrix();sun.target.updateMatrixWorld()}
  var okD=M({color:0x6f8ea3,roughness:.08,metalness:.2,envMapIntensity:1.3});
  function zestaw(w,h,kier){                    // układ: x od lewej krawędzi wnęki, y od posadzki
    var s=window.dobierz(w*1000,kier),n=s.tory,gr=.058+(n-3)*.02,g=new T.Group(),R={g:g,gora:new T.Group(),dol:new T.Group(),bok:new T.Group(),sk:[]},z;
    g.add(R.bok,R.gora,R.dol);
    new Zbior().box(w,.048,gr,mG,w/2,h-.024,0).do(R.gora);
    z=new Zbior().box(w,.012,gr,mB,w/2,.006,0);for(var i=0;i<n;i++)z.box(w,.012,.005,mB,w/2,.016,(i-(n-1)/2)*.02);z.do(R.dol);
    new Zbior().box(.014,h,gr+.004,mS,.007,h/2,0).box(.014,h,gr+.004,mS,w-.007,h/2,0).do(R.bok);
    var pol=s.srodek?w/2:w,sw=(pol-.028)/n+.026,hh=h-.075;
    function strona(lewa){for(var k=0;k<n;k++){var o=lewa?1:-1,q=new T.Group(),z=new Zbior();
      z.box(sw,hh-.05,.008,gl,0,.075+(hh-.05)/2,0).box(sw,.06,.017,mD,0,.052,0).box(.003,hh-.05,.0085,kr,-sw/2,.075+(hh-.05)/2,0).box(.003,hh-.05,.0085,kr,sw/2,.075+(hh-.05)/2,0);
      if(k===n-1)z.box(.028,hh-.05,.038,mD,o*(sw/2-.014),.075+(hh-.05)/2,0);else z.box(.012,.066,.024,gum,o*(sw/2-.008),.052,0);
      z.do(q);var a=.014+sw/2+k*(pol-.028-sw)/(n-1),b=.014+sw/2+k*.022;R.sk.push({q:q,a:lewa?a:w-a,b:lewa?b:w-b,z:(k-(n-1)/2)*.02,o:o});g.add(q)}}
    if(s.srodek){strona(true);strona(false)}else strona(kier!=='R');
    g.position.set(-w/2,0,0);K.add(g);return R}
  /* stan: {w:mm, h:mm, kier:'L'|'R'|'S', ral:'#', szklo:''}; przebudowa najwyżej raz na klatkę */
  var nowy=null,klucz='';me.ustaw=function(s){nowy=s;me.brud=true};
  function buduj(){var s=nowy;nowy=null;P=s;var k=s.w+'x'+s.h;if(k!==klucz){klucz=k;sprz(G);dom(s.w/1000,s.h/1000)}
    sprz(K);Z=zestaw(s.w/1000,s.h/1000,s.kier);
    [mG,mB,mS,mD].forEach(function(m){m.color.copy(LIN(s.ral||'#383e42'));m.metalness=s.ral==='#a5a8a6'?.75:.35});
    var g=s.szklo;gl.color.copy(LIN(g==='grafitowe'?0x2f3a40:g==='mleczne'?0xf4f8f9:g==='brązowe'?0x3a2213:0xcfe6ee));me.gO=g==='grafitowe'?.6:g==='mleczne'?.82:g==='brązowe'?.58:.14;gl.roughness=g==='mleczne'?.6:.02;poloz()}
  /* montaż w sekundach: 1. profile ramowe na boki, 2. tor górny, 3. tor dolny, 4. szyby jedna po drugiej */
  me.KON=4.3;me.etap=0;me.otw=0;
  function poloz(){if(!Z)return;var e=me.etap,b=ss(.1,.95,e),g=ss(1,1.65,e),d=ss(1.35,2,e),n=Z.sk.length,kr1=Math.min(.24,1.5/n);
    mS.opacity=ss(.1,.4,e);mG.opacity=ss(1,1.2,e);mB.opacity=ss(1.35,1.55,e);
    Z.bok.visible=e>.1;Z.bok.position.z=(1-b)*1.1;Z.gora.visible=e>1;Z.gora.position.set(0,-(1-g)*.12,(1-g)*1);Z.dol.visible=e>1.35;Z.dol.position.set(0,(1-d)*.1,(1-d)*1.2);
    Z.sk.forEach(function(s,i){var st=2+i*kr1,t=ss(st,st+.8,e);s.q.visible=e>st;s.q.position.set(s.a+(s.b-s.a)*me.otw+(1-t)*s.o*.25,(1-t)*.06,s.z+(1-t)*1.5);s.q.rotation.x=-(1-t)*.09});
    var o=ss(2,2.35,e);mD.opacity=gum.opacity=o;gl.opacity=me.gO*o;kr.opacity=.7*o;me.cien=true}
  me.ruch=function(e,o){if(e===me.etap&&o===me.otw)return;me.etap=e;me.otw=o;poloz();me.brud=true};
  me.az=opt.az;me.el=opt.el;var v=new T.Vector3(),cel=new T.Vector3(),dir=new T.Vector3(),PRZ=.1;
  function kadr(){var d0=3,d1=75;dir.set(Math.sin(me.az)*Math.cos(me.el),Math.sin(me.el),Math.cos(me.az)*Math.cos(me.el));cel.set((box.x0+box.x1)/2,(box.y1+box.y0)/2,(box.z0+box.z1)/2);
    for(var i=0;i<16;i++){var d=(d0+d1)/2,ok=true;cam.position.copy(cel).addScaledVector(dir,d);cam.lookAt(cel);cam.updateMatrixWorld();
      for(var k=0;k<8&&ok;k++){var y=k&2?box.y1:box.y0,z=k&4?box.z1:box.z0;if(k&2)z=(k&4)?.5:-DD;v.set(k&1?box.x1:box.x0,k&2&&k&4?box.H+.5:y,z).project(cam);if(Math.abs(v.x)>opt.mx||v.y>opt.mg||v.y<-opt.md||v.z>1)ok=false}
      if(ok)d1=d;else d0=d}
    cam.position.copy(cel).addScaledVector(dir,d1);cam.lookAt(cel);cam.updateMatrixWorld()}
  var pr=Math.min(devicePixelRatio||1,dotyk?1.75:2);
  me.rozmiar=function(){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min(pr,Math.max(1,Math.sqrt(1.7e6/(w*h)))));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=PRZ;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();me.brud=true};
  me.rzut=function(x,y,z){v.set(x,y,z).project(cam);return [(v.x+1)/2*cv.clientWidth,(1-v.y)/2*cv.clientHeight]};
  me.dane=function(){return box};me.info=function(){return {pr:pr,rys:r.info.render.calls,troj:r.info.render.triangles}};
  me.rysuj=function(){if(nowy)buduj();if(!box)return;kadr();if(me.cien){r.shadowMap.needsUpdate=true;me.cien=false}r.render(sc,cam);me.brud=false;if(me.po)me.po()};
  var wid=true;if(window.IntersectionObserver)new IntersectionObserver(function(e){wid=e[0].isIntersecting;if(wid)me.brud=true},{rootMargin:'5%'}).observe(cv);
  new ResizeObserver(me.rozmiar).observe(cv);
  /* gdy sprzęt nie nadąża, obraz schodzi z rozdzielczości zamiast zacinać */
  var pop=0,wol=0;(function petla(t){requestAnimationFrame(petla);if(!wid){pop=0;return}if(me.tik)me.tik(t||0);if(!me.brud){pop=0;return}
    if(pop&&t-pop<200){wol=wol*.88+(t-pop)*.12;if(wol>25&&pr>1){pr=Math.max(1,pr-.35);wol=14;me.rozmiar()}}pop=t;me.rysuj()})();
  me.rozmiar();
};
})();
