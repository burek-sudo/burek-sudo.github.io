/* Model 3D: dom z wnęką w betonowej opasce (wieńcu) + szklany zestaw przesuwny.
   Dom jest sklejany w jedną siatkę na materiał, obraz rysuje się tylko wtedy, gdy coś się zmienia. */
(function(){
var T=THREE,C=.24,B=.28,LM=1.15,PM=2.35,GL=2.7,DD=5.4,MZ=.04,KAT=.42;   // opaska: boki, góra; mur z lewej, z prawej; głębokość wnęki i domu [m]; spadek dachu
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
  geo:function(g,m,x,y,z,sx,sy,sz,rx,ry,rz){var b=this._b(m),M4=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0)),new T.Vector3(sx||1,sy||sx||1,sz||sx||1)),e=M4.elements,q=new T.Matrix3().getNormalMatrix(M4).elements,o=b.p.length/3,A=g.attributes,P=A.position.array,N=A.normal.array,U=A.uv&&A.uv.array,n=A.position.count,i,k,a,c,d,l;
    for(i=0,k=0;i<n;i++,k+=3){a=P[k];c=P[k+1];d=P[k+2];b.p.push(e[0]*a+e[4]*c+e[8]*d+e[12],e[1]*a+e[5]*c+e[9]*d+e[13],e[2]*a+e[6]*c+e[10]*d+e[14]);
      a=N[k];c=N[k+1];d=N[k+2];x=q[0]*a+q[3]*c+q[6]*d;y=q[1]*a+q[4]*c+q[7]*d;z=q[2]*a+q[5]*c+q[8]*d;l=1/(Math.sqrt(x*x+y*y+z*z)||1);b.n.push(x*l,y*l,z*l);b.u.push(U?U[2*i]:0,U?U[2*i+1]:0)}
    if(g.index)for(i=0;i<g.index.count;i++)b.i.push(g.index.getX(i)+o);else for(i=0;i<n;i++)b.i.push(i+o);return this},
  troj:function(p,n,m){var b=this._b(m),o=b.p.length/3;p.forEach(function(q){b.p.push(q[0],q[1],q[2]);b.n.push(n[0],n[1],n[2]);b.u.push(n[0]?q[2]:q[0],q[1])});b.i.push(o,o+1,o+2);return this},
  do:function(G,cien){this.l.forEach(function(b){var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));g.setIndex(b.i);
    var q=new T.Mesh(g,b.m);q.frustumCulled=false;q.castShadow=!b.m.userData.bez&&cien!==false;q.receiveShadow=!b.m.userData.bez;if(b.m.userData.szklo)q.layers.set(1);G.add(q)});return G}};
function trawa(ile,h){var p=[],n=[];for(var i=0;i<ile;i++){var a=los()*6.28,r=los()*.1,H=h*(.6+.4*los()),o=H*(.18+.5*los()),c=Math.cos(a),s=Math.sin(a),x=c*r,z=s*r,w=.007;
    p.push(x-s*w,0,z+c*w,x+s*w,0,z-c*w,x+c*o*.35,H*.65,z+s*o*.35, x+c*o*.35-s*w,H*.62,z+s*o*.35+c*w,x+c*o*.35+s*w,H*.62,z+s*o*.35-c*w,x+c*o,H*.95,z+s*o);for(var k=0;k<6;k++)n.push(c*.4,.9,s*.4)}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));return g}
function poduszka(w,h,d,r){var s=new T.Shape(),a=w/2-r,b=d/2-r;s.moveTo(-a,-b-r*.5);s.lineTo(a,-b-r*.5);s.quadraticCurveTo(a+r*.5,-b-r*.5,a+r*.5,-b);s.lineTo(a+r*.5,b);s.quadraticCurveTo(a+r*.5,b+r*.5,a,b+r*.5);s.lineTo(-a,b+r*.5);s.quadraticCurveTo(-a-r*.5,b+r*.5,-a-r*.5,b);s.lineTo(-a-r*.5,-b);s.quadraticCurveTo(-a-r*.5,-b-r*.5,-a,-b-r*.5);
  var g=new T.ExtrudeGeometry(s,{depth:h-r,bevelThickness:r/2,bevelSize:r/2,bevelSegments:2,curveSegments:3});g.rotateX(-Math.PI/2);g.translate(0,r/2,0);return g}

/* listowie: chmura małych liści z normalnymi „na zewnątrz”, dzięki temu krzaki i drzewa są miękkie, a nie kanciaste */
function listki(ile,pkt,rdzen){var p=[],n=[],c=[],ix=[],A=new T.Vector3(),B=new T.Vector3(),N=new T.Vector3(),kol=new T.Color();
  for(var i=0;i<ile;i++){var q=pkt(i),s=q.s*(.7+.6*los()),o=p.length/3;N.set(q.n[0],q.n[1],q.n[2]).normalize();
    A.set(los()-.5,los()-.5,los()-.5).normalize();B.crossVectors(N,A).normalize();A.crossVectors(B,N).addScaledVector(N,(los()-.35)*1.1).normalize();
    [[A,-s],[B,s*(q.w||.5)],[A,s],[B,-s*(q.w||.5)]].forEach(function(k){p.push(q.p[0]+k[0].x*k[1],q.p[1]+k[0].y*k[1],q.p[2]+k[0].z*k[1]);n.push(N.x,N.y,N.z);kol.copy(LIN(q.k)).multiplyScalar(q.j);c.push(kol.r,kol.g,kol.b)});ix.push(o,o+1,o+2,o,o+2,o+3)}
  (rdzen||[]).forEach(function(k){var g=new T.IcosahedronGeometry(1,2),a=g.attributes.position,o=p.length/3;kol.copy(LIN(k.k));for(var i=0;i<a.count;i++){var y=a.getY(i),t=1-(k.zw||0)*(y+1)/2;p.push(k.p[0]+a.getX(i)*k.r[0]*t,k.p[1]+y*k.r[1],k.p[2]+a.getZ(i)*k.r[2]*t);n.push(a.getX(i),y,a.getZ(i));c.push(kol.r,kol.g,kol.b);ix.push(o+i)}});
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);return g}
function kier3(){var y=los()*2-1,a=los()*6.283,r=Math.sqrt(1-y*y);return [r*Math.cos(a),y,r*Math.sin(a)]}
var wyb=function(t){return t[Math.floor(los()*t.length)]};
/* kula (krzew); kw: kolory kwiatów na wierzchu */
function kulka(ile,s,kol,kw,ilekw){var gl=[];for(var i=0;i<(kw?ilekw:0);i++){var d=kier3();d[1]=Math.abs(d[1])*.8+.15;var l=Math.hypot(d[0],d[1],d[2]);gl.push({d:[d[0]/l,d[1]/l,d[2]/l],k:wyb(kw)})}
  var nk=kw?ilekw*26:0;return listki(ile+nk,function(i){if(i<nk){var g=gl[i%ilekw],e=kier3(),R=.17;return {p:[g.d[0]*.97+e[0]*R,g.d[1]*.97+e[1]*R,g.d[2]*.97+e[2]*R],n:[g.d[0]*.5+e[0],g.d[1]*.5+e[1],g.d[2]*.5+e[2]],s:.055,w:.8,k:g.k,j:.75+.3*(e[1]+1)/2}}
    var d=kier3(),r=.8+.22*los()+.05*Math.sin(d[0]*7+d[1]*5)*Math.cos(d[2]*6);return {p:[d[0]*r,d[1]*r,d[2]*r],n:d,s:s,k:wyb(kol),j:(.35+.65*ss(.78,1,r))*(.62+.38*(d[1]+1)/2)}},[{p:[0,0,0],r:[.82,.82,.82],k:0x1f3318}])}
function tuja(ile,s,kol){return listki(ile,function(){var y=Math.pow(los(),1.15)*2-1,a=los()*6.283,h=(y+1)/2,R=Math.pow(1-h,.62)*ss(-.12,.14,h)*(.86+.2*los()),c=Math.cos(a),q=Math.sin(a);return {p:[c*R,y,q*R],n:[c,.45,q],s:s,k:wyb(kol),j:.5+.5*los()}},[{p:[0,-.12,0],r:[.8,.86,.8],zw:.75,k:0x1d3019}])}
function korona(ile,s,kol){var b=[[0,.1,0,.72],[-.5,-.12,.1,.5],[.52,-.05,-.05,.52],[.1,-.1,.5,.48],[-.1,-.05,-.5,.5],[-.25,.5,.05,.46],[.3,.48,.1,.44]];
  return listki(ile,function(i){var k=b[i%7],d=kier3(),r=k[3]*(.82+.24*los()),x=k[0]+d[0]*r,y=k[1]+d[1]*r,z=k[2]+d[2]*r;return {p:[x,y,z],n:[d[0]+x*.6,d[1]+y*.6,d[2]+z*.6],s:s,k:wyb(kol),j:(.4+.6*ss(-.7,.7,y))*(.6+.4*(d[1]+1)/2)}},b.map(function(k){return {p:k,r:[k[3]*.8,k[3]*.8,k[3]*.8],k:0x26401c}}))}
function lawenda(){return listki(620,function(i){var a=los()*6.283,r=Math.sqrt(los()),x=Math.cos(a)*r,z=Math.sin(a)*r,kw=i%5>1,y=kw?.55+.42*los():.5*los();return {p:[x*(.75+.35*y),y,z*(.75+.35*y)],n:[x*.6,1,z*.6],s:kw?.07:.13,w:kw?.6:.2,k:kw?wyb([0x8d74c9,0xa58be0,0x7a5fb8]):wyb([0x7d9a6a,0x6b8a58]),j:.6+.45*y}})}
/* duże liście (monstera, figowiec) na łodygach */
function lisciasta(ile,s){return listki(ile,function(i){var d=kier3(),r=.55+.45*los();return {p:[d[0]*r,d[1]*r*.95,d[2]*r],n:[d[0]*.6,.8,d[2]*.6+.3],s:s,w:.55,k:wyb([0x3f7a3a,0x4f8f45,0x2f6630]),j:.55+.45*(d[1]+1)/2}})}
function zdzbla(ile){var p=[],n=[],c=[],k=new T.Color();for(var i=0;i<ile;i++){var x=(los()-.5)*30,z=los()*13-4,a=los()*6.283,h=.05+.075*los(),w=.012,dx=Math.cos(a)*w,dz=Math.sin(a)*w;p.push(x-dx,0,z-dz,x+dx,0,z+dz,x+(los()-.5)*.07,h,z+(los()-.5)*.07);k.copy(LIN(wyb([0x7fa24a,0x93b557,0x6c9340,0xa3c066])));for(var j=0;j<3;j++){n.push(0,1,0);var q=j===2?1.15:.8;c.push(k.r*q,k.g*q,k.b*q)}}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g}

window.ModelWienca=function(cv,opt){
  opt=opt||{};var me=this,dotyk=matchMedia('(hover:none)').matches,r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
  r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.98;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false;r.autoClear=false;
  var sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,1,140);cam.layers.enable(1);sc.fog=new T.Fog(LIN(0xdfebf1),30,80);
  /* otoczenie do odbić: niebo, linia drzew, trawnik */
  (function(){var s=new T.Scene(),t=tek(512,1,function(g,n){var a=g.createLinearGradient(0,0,0,n);[[0,'#4f8fca'],[.3,'#a6cdea'],[.47,'#f8f6ee'],[.5,'#7f9670'],[.54,'#66804f'],[.6,'#93a676'],[1,'#8d9184']].forEach(function(x){a.addColorStop(x[0],x[1])});g.fillStyle=a;g.fillRect(0,0,n,n);g.fillStyle='rgba(255,255,255,.6)';for(var i=0;i<40;i++){g.beginPath();g.ellipse(los()*n,n*(.14+.26*los()),30+44*los(),7+9*los(),0,0,7);g.fill()}g.fillStyle='#4f6a42';for(i=0;i<70;i++){var h=10+34*los();g.beginPath();g.ellipse(los()*n,n*.515,10+12*los(),h,0,0,7);g.fill()}});
    s.add(new T.Mesh(new T.SphereGeometry(20,32,24),new T.MeshBasicMaterial({map:t,side:T.BackSide})));var l=new T.Mesh(new T.SphereGeometry(1.6,12,8),new T.MeshBasicMaterial({color:new T.Color(15,12.5,9)}));l.position.set(-7,11,9);s.add(l);var pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(s,.01).texture;pm.dispose()})();
  sc.add(new T.HemisphereLight(0xcfe3f7,0xa9a583,.78));
  var sun=new T.DirectionalLight(0xffe3bd,2.7);sun.castShadow=true;sun.shadow.mapSize.setScalar(dotyk?1536:3072);sun.shadow.radius=2.4;sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;sc.add(sun,sun.target);
  /* ciepłe światło w pokoju */
  var cieplo=[0,1].map(function(){var l=new T.PointLight(0xffc27a,.6,5.5,1.6);sc.add(l);return l});
  var M=function(o){o.color=LIN(o.color===undefined?0xffffff:o.color);if(o.envMapIntensity===undefined)o.envMapIntensity=.55;return new T.MeshStandardMaterial(o)};
  /* powierzchnie matowe: lżejszy materiał bez odbić */
  var L=function(o){return new T.MeshLambertMaterial({color:LIN(o.color===undefined?0xffffff:o.color),map:o.map||null,side:o.side||T.FrontSide,transparent:!!o.transparent,vertexColors:!!o.vc})};
  var ROS=function(o){var m=L({color:o||0xffffff,vc:true,side:T.DoubleSide});m.onBeforeCompile=function(s){s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;')};return m};
  /* deski: dl = długość deski, sz = ile desek na kafel */
  var deski=function(n,m,sz,kol,pion){return tek(n,m,function(g,n){var k=n/sz;for(var i=0;i<sz;i++)for(var j=0,x0=-los()*n*.5;x0<n;j++){var dl=n*(.45+.3*los());g.save();if(pion){g.translate(n,0);g.rotate(Math.PI/2)}g.fillStyle=wyb(kol);g.fillRect(x0,i*k,dl,k);for(var q=0;q<9;q++){g.fillStyle='rgba(70,38,14,'+(.03+.07*los())+')';g.fillRect(x0,i*k+los()*k,dl,1+los()*1.6)}g.fillStyle='rgba(40,22,10,.5)';g.fillRect(x0,i*k,1.6,k);g.fillRect(x0,i*k,dl,1.6);g.restore();x0+=dl}})};
  var tynk=L({color:0xf6f1e7,map:tek(256,1.6,function(g,n){g.fillStyle='#fff';g.fillRect(0,0,n,n);szum(g,n,5200,2.4,1,.05)})}),
      sciana=L({color:0xe2d5c1}),
      beton=L({color:0x9a9c9b,map:tek(512,2.4,function(g,n){g.fillStyle='#f4f4f4';g.fillRect(0,0,n,n);szum(g,n,90,120,.5,.035);szum(g,n,5000,3,1,.08);g.fillStyle='rgba(0,0,0,.3)';for(var i=0;i<50;i++){g.beginPath();g.arc(los()*n,los()*n,.8+los()*1.4,0,7);g.fill()}})}),
      cokol=L({color:0x5b5f61}),bialy=L({color:0xf4f1ea}),
      dach=M({color:0x3d4246,roughness:.5,metalness:.4,envMapIntensity:.7}),ciemny=M({color:0x2b2f32,roughness:.5,metalness:.3}),
      plyty=L({color:0xd9d1c3,map:tek(1024,3.2,function(g,n){var k=n/4;for(var i=0;i<4;i++)for(var j=0;j<4;j++){var v=232+Math.round(los()*22);g.fillStyle='rgb('+v+','+(v-2)+','+(v-8)+')';g.fillRect(i*k,j*k,k,k)}szum(g,n,9000,3,1,.06);g.strokeStyle='rgba(92,84,72,.6)';g.lineWidth=4;for(i=0;i<=4;i++){g.beginPath();g.moveTo(i*k,0);g.lineTo(i*k,n);g.moveTo(0,i*k);g.lineTo(n,i*k);g.stroke()}})}),
      parkiet=L({color:0xffffff,map:deski(1024,1.9,11,['#c89a68','#bd8d5b','#d3a876','#c4935f','#b98553'])}),
      drewno=[0xb97b45,0xc78a53,0xa96d3b].map(function(c){return L({color:c})}),orzech=L({color:0x7a4f30}),kora=L({color:0x6e5540}),ziemia=L({color:0x5a4433}),
      kamien=L({color:0xb9b4a9}),
      tkan=L({color:0xded4c3}),tkanB=L({color:0x2f7f9e}),tkanM=L({color:0xd99a4a}),tkanR=L({color:0xc8674a}),fotel=L({color:0x4d8a7c}),
      dywan=L({color:0xffffff,map:tek(256,.62,function(g,n){g.fillStyle='#efe6d6';g.fillRect(0,0,n,n);g.strokeStyle='#b9a88c';g.lineWidth=7;[0,1].forEach(function(k){g.beginPath();g.moveTo(k*n,0);g.lineTo((1-k)*n,n);g.stroke()});szum(g,n,4000,2,2,.08)})}),
      donica=L({color:0x53595c}),donicaB=L({color:0xf0ece4}),terak=L({color:0xc77b52}),ksiazki=[0xd9a441,0x2f7f9e,0xb9553f,0xe9e2d3,0x54705a].map(function(c){return L({color:c})}),
      mLis=ROS(),mTlo=ROS(0xdfe8e4),zielG=L({color:0xb7b56e,side:T.DoubleSide}),
      lampa=M({color:0xfff1d6,roughness:.4,emissive:LIN(0xffd08a),emissiveIntensity:1.5}),
      wnt=tek(512,1,function(g,n){var a=g.createLinearGradient(0,0,0,n);a.addColorStop(0,'#6d5a45');a.addColorStop(.72,'#a98a62');a.addColorStop(1,'#8b6a45');g.fillStyle=a;g.fillRect(0,0,n,n);var b=g.createRadialGradient(n*.6,n*.3,4,n*.6,n*.3,n*.45);b.addColorStop(0,'rgba(255,236,190,1)');b.addColorStop(.12,'rgba(255,216,150,.7)');b.addColorStop(1,'rgba(255,196,120,0)');g.fillStyle=b;g.fillRect(0,0,n,n);
        g.fillStyle='#4b3a2b';g.fillRect(n*.34,n*.6,n*.36,n*.03);g.fillRect(n*.37,n*.63,n*.02,n*.2);g.fillRect(n*.65,n*.63,n*.02,n*.2);g.fillStyle='#5f8a4e';g.beginPath();g.ellipse(n*.5,n*.52,n*.05,n*.08,0,0,7);g.fill();
        [[0,.19],[.81,1]].forEach(function(z){for(var x=z[0];x<z[1];x+=.021){g.fillStyle=Math.round(x/.021)%2?'#f1e9da':'#d9cdb8';g.fillRect(x*n,0,n*.022,n)}})}),
      okno=M({roughness:.06,map:wnt,emissive:0xffffff,emissiveMap:wnt,emissiveIntensity:.45,envMapIntensity:.7}),
      obraz=[['#e9dcc3','#2f7f9e','#d99a4a'],['#f1e9da','#c8674a','#54705a']].map(function(k){return L({map:tek(256,1,function(g,n){g.fillStyle=k[0];g.fillRect(0,0,n,n);g.fillStyle=k[2];g.beginPath();g.arc(n*.62,n*.36,n*.17,0,7);g.fill();g.fillStyle=k[1];g.beginPath();g.moveTo(0,n*.72);g.quadraticCurveTo(n*.3,n*.45,n*.55,n*.68);g.quadraticCurveTo(n*.8,n*.85,n,n*.6);g.lineTo(n,n);g.lineTo(0,n);g.fill()})})});
  /* zestaw przesuwny: osobne materiały, bo elementy wchodzą po kolei */
  var al=function(){return M({color:0x383e42,roughness:.38,metalness:.4,transparent:true,envMapIntensity:.95})},mG=al(),mB=al(),mS=al(),mD=al(),gum=M({color:0x1b1e20,roughness:.8,transparent:true}),
      gl=new T.MeshStandardMaterial({color:LIN(0xbfe0e6),roughness:.02,transparent:true,opacity:.14,envMapIntensity:1.4,side:T.DoubleSide,depthWrite:false}),kr=M({color:0x4f8f88,roughness:.25,transparent:true,opacity:.9}),
      inox=M({color:0xd5d8da,roughness:.25,metalness:.9,transparent:true,envMapIntensity:1.3}),
      /* ukośny blask na każdej tafli: dzięki niemu widać, gdzie jest szyba */
      blik=new T.MeshBasicMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,map:(function(){var t=tek(256,1,function(g,n){g.clearRect(0,0,n,n);var a=g.createLinearGradient(0,n,n,0);[[0,0],[.3,0],[.36,.5],[.5,.34],[.52,0],[.57,0],[.59,.38],[.64,.28],[.66,0],[1,0]].forEach(function(k){a.addColorStop(k[0],'rgba(255,255,255,'+k[1]+')')});g.fillStyle=a;g.fillRect(0,0,n,n)});return t})()});
  gl.userData.bez=kr.userData.bez=blik.userData.bez=true;gl.userData.szklo=kr.userData.szklo=blik.userData.szklo=true;
  /* trawnik w pasy po koszeniu, daleko przechodzi w mgłę */
  var traw=L({color:0xa6c274,transparent:true,map:tek(1024,4,function(g,n){g.fillStyle='#dfe6c8';g.fillRect(0,0,n,n);g.fillStyle='rgba(120,150,60,.16)';g.fillRect(0,0,n/2,n);for(var i=0;i<26000;i++){g.fillStyle=['rgba(70,105,35,.24)','rgba(255,255,205,.2)','rgba(110,145,60,.24)'][i%3];g.fillRect(los()*n,los()*n,1.7,3+6*los())}})});traw.userData.bez=true;
  var pl=new T.PlaneGeometry(120,64);(function(u,p){for(var i=0;i<u.count;i++)u.setXY(i,p.getX(i),p.getY(i))})(pl.attributes.uv,pl.attributes.position);var ziem=new T.Mesh(pl,traw);ziem.rotation.x=-Math.PI/2;ziem.position.y=-.16;ziem.receiveShadow=true;ziem.position.z=6;ziem.renderOrder=-1;sc.add(ziem);
  var ZI=[0x5f8f3f,0x73a34a,0x4f7f38,0x86b356],TU=[0x3f6d38,0x4c7d42,0x35602f,0x5a8c4c],DZ=[0x6f9d44,0x83b04f,0x5d8c3a,0x9abf5c],m0=dotyk?.55:1,
      Gk=[kulka(2600*m0,.075,ZI),kulka(2600*m0,.075,[0x4c7d42,0x5f8f4b,0x3f6d38])],Gh=[kulka(900*m0,.13,ZI,[0xfbf3f0,0xf3cfd6,0xffffff],24),kulka(900*m0,.13,ZI,[0xe58fa6,0xf0b3c2,0xd9748f],22)],Gt=tuja(5200*m0,.065,TU),Gd=[korona(9000*m0,.05,DZ),korona(8000*m0,.052,[0x7fa84f,0x95b95e,0x6b9643])],Gl=lawenda(),Gm=lisciasta(90,.3),Go=korona(1500*m0,.075,[0x8fa57a,0xa3b78c,0x7b9468]),Gw=[trawa(110,.95),trawa(90,.8)],
      Wal=new T.CylinderGeometry(1,1,1,28),Don=new T.CylinderGeometry(1,.76,1,28),Kul=new T.SphereGeometry(1,22,14),Kl=new T.SphereGeometry(1,24,10,0,6.2832,0,1.5708),Pd={};
  var zdz=new T.Mesh(zdzbla(dotyk?9000:22000),mLis);zdz.position.y=-.16;zdz.receiveShadow=true;zdz.layers.set(1);sc.add(zdz);
  var pod=function(w,h,d){var k=w+'_'+h+'_'+d;return Pd[k]||(Pd[k]=poduszka(w,h,d,.09))};
  var G=new T.Group(),K=new T.Group(),Ro=new T.Group(),Z=null,P={},box=null;sc.add(G,K,Ro);
  /* rośliny to stałe siatki: przy zmianie wymiarów zmienia się tylko ich miejsce */
  var nr=0;function ros(g,m,x,y,z,sx,sy,sz,ry){var q=Ro.children[nr++];if(!q){q=new T.Mesh(g,m);Ro.add(q)}q.castShadow=m!==mTlo;q.receiveShadow=m!==mTlo;q.geometry=g;q.material=m;q.visible=true;q.position.set(x,y,z);q.scale.set(sx,sy||sx,sz||sx);q.rotation.y=ry||0}
  function sprz(g){while(g.children.length){var c=g.children[0];g.remove(c);c.traverse(function(o){if(o.geometry)o.geometry.dispose()})}}
  var PLA=new T.PlaneGeometry(1,1);
  function okienko(z,x,y,w,h,zz,n){z.box(w+.14,h+.14,.1,ciemny,x,y,zz);z.geo(PLA,okno,x,y,zz+.052,w,h,1);for(var i=1;i<n;i++)z.box(.06,h,.05,ciemny,x-w/2+i*w/n,y,zz+.05)}
  function poduch(z,m,x,y,s,rz){z.geo(pod(.46,.16,.42),m,x,y,s,1,1,1,1.12,rz)}
  function sofa(z,x,zt,n,kat){var w=n*.92;                          // n miejsc, zt = tył; kat: szezlong z prawej
    z.box(w+.36,.2,.92,tkan,x,.2,zt+.47).box(w+.36,.05,.86,orzech,x,.08,zt+.47);
    [-1,1].forEach(function(k){z.geo(pod(.2,.56,.96),tkan,x+k*(w/2+.1),.08,zt+.48)});z.geo(pod(w+.3,.74,.2),tkan,x,.08,zt+.1);
    for(var i=0;i<n;i++){var a=x+(i-(n-1)/2)*.92;z.geo(pod(.9,.2,.76),tkan,a,.29,zt+.55);z.geo(pod(.88,.2,.46),tkan,a,.7,zt+.27,1,1,1,1.3)}
    if(kat)z.geo(pod(.9,.2,.8),tkan,x+w/2-.46,.29,zt+1.2).box(.9,.2,.78,tkan,x+w/2-.46,.2,zt+1.2).box(.86,.05,.72,orzech,x+w/2-.46,.08,zt+1.2);
    poduch(z,tkanB,x-w/2+.3,.68,zt+.46,.16);poduch(z,tkanM,x-w/2+.66,.64,zt+.54,-.2);if(n>1)poduch(z,tkanR,x+w/2-.32,.68,zt+.46,-.14)}
  function fotelik(z,x,zz,ry){var c=Math.cos(ry),s=Math.sin(ry),q=function(g,m,a,y,b,sx,sy,sz,rx){z.geo(g,m,x+a*c+b*s,y,zz-a*s+b*c,sx,sy,sz,rx||0,ry)};
    q(pod(.7,.2,.68),fotel,0,.27,0);q(pod(.72,.17,.56),fotel,0,.66,-.27,1,1,1,1.32);[-1,1].forEach(function(k){q(pod(.13,.36,.66),fotel,k*.37,.24,0);[-1,1].forEach(function(j){q(Wal,orzech,k*.28,.13,j*.26,.02,.27,.02)})})}
  function donicz(z,m,x,y,zz,R,h){z.geo(Don,m,x,y+h/2,zz,R,h,R);z.geo(Wal,ziemia,x,y+h-.012,zz,R*.92,.03,R*.92)}
  function pokoj(z,W,H){
    var t=-GL,yl=Math.min(H-.42,1.98);
    z.blok(-W/2-.01,W/2+.01,-.16,0,-GL,-.13,parkiet);
    z.blok(-W/2-.02,W/2+.02,0,H+.02,-GL,-GL+.02,sciana).blok(-W/2-.02,-W/2+.004,0,H+.02,-GL,-.2,sciana).blok(W/2-.004,W/2+.02,0,H+.02,-GL,-.2,sciana);
    z.blok(-W/2,W/2,0,.09,-GL+.02,-GL+.04,bialy).blok(W/2-.022,W/2-.004,0,.09,-GL,-.2,bialy);
    /* drzwi do domu z lewej, reszta ściany w lamelach */
    var dw=W>2.3?Math.min(2.2,W*.36):W*.6,dh=Math.min(2.08,H-.12),dx=W>2.3?-W/2+.32+dw/2:0;okienko(z,dx,dh/2+.04,dw,dh-.08,-GL+.05,dw>1.5?3:2);
    if(W<=2.3){cieplo[0].position.set(0,H*.8,-1.2);cieplo[1].intensity=0;donicz(z,donicaB,W/2-.34,0,-.95,.17,.34);ros(Gm,mLis,W/2-.34,.62,-.95,.34,.4,.34);return}
    var a=dx+dw/2+.22,b=W/2-.03;for(var x=a,i=0;x<b;x+=.092,i++)z.blok(x,x+.052,.09,H,-GL+.02,-GL+.055,drewno[(i*5+i%2)%3]);
    /* strefa wypoczynkowa z prawej */
    var ns=W>4.2?3:W>3?2:1,sx=W/2-.34-(ns*.92+.36)/2,st=-GL+.1,kat=W>4.2;sofa(z,sx,st,ns,kat);
    if(H>1.75){var ob=Math.min(.62,H-1.35);[-1,1].slice(ns<2?1:0).forEach(function(k,i){var X=sx+(ns<2?0:k*.42);z.box(ob+.06,ob+.06,.03,ciemny,X,1.12+ob/2,-GL+.075);z.geo(PLA,obraz[i],X,1.12+ob/2,-GL+.092,ob,ob,1)})}
    var tz=st+1.55,tx=sx-(kat?.5:0);z.box(ns*.92+.7,.016,1.55,dywan,sx,.009,st+1.42);
    z.geo(Wal,drewno[1],tx,.36,tz,.38,.045,.38);[0,2.1,4.2].forEach(function(q){z.geo(Wal,ciemny,tx+Math.cos(q)*.24,.17,tz+Math.sin(q)*.24,.014,.34,.014)});
    z.box(.24,.03,.17,ksiazki[0],tx+.12,.398,tz+.08).box(.21,.028,.15,ksiazki[1],tx+.11,.427,tz+.08);z.geo(Don,donicaB,tx-.13,.44,tz-.05,.06,.12,.06);ros(Gh[1],mLis,tx-.13,.57,tz-.05,.11);
    if(W>3.2)fotelik(z,sx-ns*.46-.62,st+1.35,.95);
    /* rośliny, lampy */
    if(W>2.9){donicz(z,terak,-W/2+.36,0,-.72,.19,.36);ros(Gm,mLis,-W/2+.36,.74,-.72,.4,.5,.4)}
    donicz(z,donicaB,W/2-.24,0,st+.95+(kat?1.05:.2),.14,.3);if(!kat)ros(Gm,mLis,W/2-.26,.52,st+1.15,.25,.32,.25,2);else ros(Gm,mLis,W/2-.26,.52,st+2,.25,.32,.25,2);
    if(H>1.85)[[-.24,0],[.16,.17],[.42,-.06]].forEach(function(k){z.box(.01,H-yl-k[1],.01,ciemny,tx+k[0],(H+yl+k[1])/2,tz-.1);z.geo(Kul,lampa,tx+k[0],yl+k[1]-.08,tz-.1,.1)});
    cieplo[0].position.set(tx,Math.min(yl,H*.8),tz-.1);cieplo[0].intensity=.6;cieplo[1].intensity=0;
    /* szeroka wnęka: stół z krzesłami */
    if(W>5.6){var jx=-W/2+Math.min(2.5,W*.27),jz=-1.35,jl=Math.min(2.2,W*.27);z.box(jl,.05,.86,drewno[0],jx,.74,jz);[-1,1].forEach(function(k){z.box(.07,.72,.6,ciemny,jx+k*(jl/2-.25),.36,jz)});
      for(var kk=0,nk=jl>1.8?3:2;kk<nk;kk++)[-1,1].forEach(function(s){var X=jx+(kk-(nk-1)/2)*.62,Zz=jz+s*.62;z.geo(pod(.44,.08,.42),fotel,X,.44,Zz);z.box(.42,.36,.035,orzech,X,.74,Zz+s*.2);[-1,1].forEach(function(u){[-1,1].forEach(function(v){z.box(.03,.44,.03,orzech,X+u*.18,.22,Zz+v*.17)})})});
      z.geo(Don,donicaB,jx,.84,jz,.09,.15,.09);ros(Gh[0],mLis,jx,1.02,jz,.2);
      if(H>1.85)[-.45,.45].forEach(function(k){z.box(.01,H-yl,.01,ciemny,jx+k,(H+yl)/2,jz);z.geo(Kl,ciemny,jx+k,yl-.16,jz,.17,.17,.17);z.geo(Kul,lampa,jx+k,yl-.14,jz,.07)});cieplo[1].position.set(jx,yl-.25,jz);cieplo[1].intensity=.6}
    /* bardzo szeroka: druga para foteli pośrodku */
    if(W>8.6){fotelik(z,-.55-W*.02,-1.7,.5);fotelik(z,.75-W*.02,-1.7,-.5);z.geo(Wal,drewno[2],.1-W*.02,.4,-1.45,.24,.04,.24);z.geo(Wal,ciemny,.1-W*.02,.2,-1.45,.025,.4,.025)}}
  function dom(W,H){
    var z=new Zbior(),xl=-W/2-C,xr=W/2+C,x0=xl-LM,x1=xr+PM,HT=H+B+.36,zr=(MZ-DD)/2,tg=Math.tan(KAT),yr=HT+(MZ-zr)*tg,i;
    /* mury, szczyty, cokół */
    z.blok(x0,-W/2-.02,-.16,HT,-DD,MZ,tynk).blok(W/2+.02,x1,-.16,HT,-DD,MZ,tynk).blok(-W/2-.02,W/2+.02,H+.02,HT,-DD,MZ,tynk).blok(-W/2-.02,W/2+.02,-.16,H+.02,-DD,-GL,tynk);
    z.troj([[x0,HT,-DD],[x0,HT,MZ],[x0,yr,zr]],[-1,0,0],tynk).troj([[x1,HT,MZ],[x1,HT,-DD],[x1,yr,zr]],[1,0,0],tynk);
    z.blok(x0-.02,xl,-.16,.1,-DD,MZ+.02,cokol).blok(xr,x1+.02,-.16,.1,-DD,MZ+.02,cokol);
    /* dach na rąbek, podbitka z drewna, rynny, komin, okna dachowe */
    var ok=.52,Lx=x1-x0+.76,xc=(x0+x1)/2,Ls=(ok-zr)/Math.cos(KAT),cz=(ok+zr)/2,cy=yr-(cz-zr)*tg,nx=Math.sin(KAT),ny=Math.cos(KAT),kl=function(o,k){return [cy+o*ny,k>0?cz+o*nx:2*zr-cz-o*nx]};
    [1,-1].forEach(function(k){var a=kl(.11,k),b=kl(.015,k),e=kl(.17,k);z.box(Lx,.13,Ls,dach,xc,a[0],a[1],k*KAT).box(Lx-.05,.03,Ls-.05,drewno[1],xc,b[0],b[1],k*KAT);
      var n=Math.round(Lx/.46);for(var i=0;i<=n;i++)z.box(.024,.05,Ls,dach,xc-Lx/2+.012+i*(Lx-.024)/n,e[0]+.02,e[1],k*KAT)});
    z.box(Lx,.05,.3,dach,xc,yr+.2,zr);
    var yo=yr-(ok-zr)*tg+.08;z.geo(Wal,ciemny,xc,yo,ok+.07,.065,Lx+.02,.065,0,0,Math.PI/2);z.geo(Wal,ciemny,x1-.14,(yo-.3)/2-.05,MZ+.06,.04,yo-.2,.04);z.geo(Wal,ciemny,x1-.14,yo-.13,(ok+MZ)/2+.07,.04,.62,.04,1.15);
    var kx=x1-1.3;z.box(.6,1.5,.6,tynk,kx,yr+.05,zr-.4).box(.74,.07,.74,ciemny,kx,yr+.83,zr-.4);z.geo(Wal,ciemny,kx,yr+.95,zr-.4,.1,.2,.1);
    var no=W>4.6?2:1;for(i=0;i<no;i++){var ox=(no===1?-.1:(i-.5)*Math.min(3,W*.42)),q=kl(.2,1);z.box(.84,.09,1.24,ciemny,ox,q[0],q[1],KAT).box(.7,.1,1.1,okD,ox,q[0]+.004,q[1],KAT)}
    /* betonowa opaska wokół wnęki */
    z.blok(xl,-W/2,-.16,H+B,-.2,.13,beton).blok(W/2,xr,-.16,H+B,-.2,.13,beton).blok(-W/2,W/2,H,H+B,-.2,.13,beton);
    /* próg i taras */
    var tx=xr+.55,tz=2.35;z.blok(-W/2-.01,W/2+.01,-.16,0,-.13,.16,plyty).blok(x0-.25,tx,-.16,-.012,.16,tz,plyty).blok(x0-.27,tx+.02,-.17,-.05,.16,tz+.02,kamien);
    pokoj(z,W,H);
    /* prawa ściana: lamele z oknem */
    var ax=xr+.3,bx=x1-.3,lw=.085,n=Math.floor((bx-ax)/.112),lg=HT-.06,oh=Math.min(1.35,H-.7),ow=bx-ax-.62,mx=(ax+bx)/2,oy=.78+oh/2;
    z.blok(ax-.03,bx+.03,.1,lg,MZ,MZ+.02,kora);
    for(i=0;i<n;i++){var lx=ax+(i+.5)*(bx-ax)/n,m=drewno[(i*7+(i%3))%3];if(Math.abs(lx-mx)<ow/2+.1){z.blok(lx-lw/2,lx+lw/2,.1,oy-oh/2-.09,MZ,MZ+.05,m);if(oy+oh/2+.08<lg)z.blok(lx-lw/2,lx+lw/2,oy+oh/2+.08,lg,MZ,MZ+.05,m)}else z.blok(lx-lw/2,lx+lw/2,.1,lg,MZ,MZ+.05,m)}
    okienko(z,mx,oy,ow,oh,MZ+.04,2);z.box(ow+.24,.04,.22,ciemny,mx,oy-oh/2-.08,MZ+.12);
    /* okno w ścianie szczytowej */
    z.box(.09,1.34,1.32,ciemny,x0-.005,1.5,-2.6);z.geo(PLA,okno,x0-.055,1.5,-2.6,1.2,1.22,1,0,-Math.PI/2);z.box(.05,1.22,.06,ciemny,x0-.05,1.5,-2.6).box(.22,.04,1.46,ciemny,x0-.08,.8,-2.6);
    /* kinkiet, latarnie, wycieraczka */
    var yk=Math.min(1.75,H-.2);z.box(.1,.26,.12,ciemny,xl-.42,yk,MZ+.06).box(.06,.02,.08,lampa,xl-.42,yk-.135,MZ+.06).box(.06,.02,.08,lampa,xl-.42,yk+.135,MZ+.06);
    [[xr+.2,.42,.42],[xr+.02,.66,.28]].forEach(function(k){z.box(.2,.03,.2,ciemny,k[0],0,k[1]).box(.2,.03,.2,ciemny,k[0],k[2],k[1]).box(.09,k[2]*.55,.09,lampa,k[0],k[2]*.32,k[1]);[-1,1].forEach(function(a){[-1,1].forEach(function(b){z.box(.014,k[2],.014,ciemny,k[0]+a*.09,k[2]/2,k[1]+b*.09)})})});
    /* donica z drzewkiem oliwnym i kula przy wejściu */
    donicz(z,donica,x0+.3,-.01,.62,.27,.52);z.geo(Wal,kora,x0+.3,.95,.62,.03,.95,.03);ros(Go,mLis,x0+.3,1.62,.62,.46,.44,.46);
    donicz(z,donicaB,x0+.86,-.01,.92,.19,.34);ros(Gh[0],mLis,x0+.86,.54,.92,.27);
    /* rabata pod oknem: hortensje, lawenda, trawy */
    var rb=x1+.35,ry=-.1;z.blok(tx+.06,rb,-.17,ry,.12,1.45,ziemia);z.blok(tx+.04,rb+.04,-.17,ry+.03,1.43,1.5,kamien);
    var RS=rb-tx-.06,X=function(k){return tx+.06+RS*k};
    ros(Gk[0],mLis,X(.12),ry+.26,.5,.36);ros(Gh[1],mLis,X(.4),ry+.3,.5,.38);ros(Gh[0],mLis,X(.68),ry+.28,.52,.36,.36,.36,2);ros(Gk[1],mLis,X(.93),ry+.32,.55,.4);
    for(i=0;i<5;i++)ros(Gl,mLis,X(.08+i*.21),ry,1.12+.06*(i%2),.24,.42,.24,i*1.3);
    ros(Gw[0],zielG,X(.26),ry,.82,.95);ros(Gw[1],zielG,X(.82),ry,.86,.95,1,1,2);
    /* lawenda wzdłuż lewej ściany i tarasu */
    for(i=0;i<4;i++)ros(Gl,mLis,x0-.5-.05*(i%2),-.16,-.5-i*.62,.3,.5,.3,i);
    ros(Gh[1],mLis,x0-.62,.2,.42,.42);ros(Gk[1],mLis,x0-.68,.14,1.3,.36);ros(Gl,mLis,x0-.52,-.16,1.95,.26,.44,.26,1);
    /* kamienie w trawie prowadzące na taras */
    [[0,.62],[.3,1.36],[.1,2.12],[.42,2.86]].forEach(function(k,i){z.geo(Wal,kamien,W*.12+k[0],-.148,tz+k[1],.36-.02*(i%2),.03,.29,0,i)});
    /* drzewa: jedno za domem, jedno przy nim, w tle zagajnik we mgle */
    var dr=function(x,zz,s,g,m){z.geo(Wal,kora,x,s*.55,zz,s*.05,s*1.4,s*.05);ros(g,m||mLis,x,s*1.75,zz,s,s*.92,s,x)};
    dr(x1+1.9,-2.9,1.45,Gd[0]);dr(x0-2.3,-6.4,1.75,Gd[1]);
    [[x0-1.35,-4.9,1.15],[x1+.95,-5.4,1.3],[x1+3.3,-4.3,1.2]].forEach(function(k,i){ros(Gt,mLis,k[0],k[2]-.2,k[1],.5,k[2],.5,i*1.7)});
    ros(Gk[0],mLis,x1+1.35,.2,-.6,.5);ros(Gh[0],mLis,x1+2.2,.22,-.1,.46);ros(Gk[1],mLis,x1+3.1,.28,-.9,.62);
    var nt=11,sz=Lx+34;for(i=0;i<nt;i++){var bx2=xc+(i/(nt-1)-.5)*sz,s=1.9+.7*((i*37%10)/10);ros(Gd[i%2],mTlo,bx2,s*.95,-15-(i%3)*2.2,s*1.35,s,s,i*2.1)}
    for(i=0;i<16;i++)ros(Gk[1],mTlo,xc+(i/15-.5)*sz,.55,-12.4,1.45,.95,.8,i);
    z.do(G);for(i=nr;i<Ro.children.length;i++)Ro.children[i].visible=false;nr=0;
    box={x0:x0-.4,x1:x1+.4,y0:-.16,y1:yr+.25,z0:-DD,z1:1.5,W:W,H:H,C:C};
    var sk=sun.shadow.camera,R=Lx/2+3.6;sun.target.position.set(xc,0,-1.5);sun.position.set(xc-8,10,9.5);sk.left=-R;sk.right=R;sk.top=7.5;sk.bottom=-7;sk.near=1;sk.far=34;sk.updateProjectionMatrix();sun.target.updateMatrixWorld()}
  var okD=M({color:0x6f8ea3,roughness:.08,metalness:.2,envMapIntensity:1.3});
  function zestaw(w,h,kier){                    // układ: x od lewej krawędzi wnęki, y od posadzki
    var s=window.dobierz(w*1000,kier),n=s.tory,gr=.058+(n-3)*.02,g=new T.Group(),R={g:g,gora:new T.Group(),dol:new T.Group(),bok:new T.Group(),sk:[]},z;
    g.add(R.bok,R.gora,R.dol);
    z=new Zbior().box(w,.03,gr+.012,mG,w/2,h-.015,0);for(var i=0;i<=n;i++)z.box(w,.062,.006,mG,w/2,h-.031,(i-n/2)*.02);z.box(w,.062,.01,mG,w/2,h-.031,gr/2+.002).do(R.gora);
    z=new Zbior().box(w,.014,gr+.012,mB,w/2,.007,0);for(i=0;i<n;i++)z.box(w,.012,.005,mB,w/2,.016,(i-(n-1)/2)*.02);z.do(R.dol);
    new Zbior().box(.026,h,gr+.014,mS,.013,h/2,0).box(.026,h,gr+.014,mS,w-.013,h/2,0).do(R.bok);
    var pol=s.srodek?w/2:w,sw=(pol-.028)/n+.026,hh=h-.075;
    function strona(lewa){for(var k=0;k<n;k++){var o=lewa?1:-1,q=new T.Group(),z=new Zbior();
      z.box(sw,hh-.05,.008,gl,0,.075+(hh-.05)/2,0).box(sw,.066,.018,mD,0,.052,0).box(.012,hh-.05,.0095,kr,-sw/2,.075+(hh-.05)/2,0).box(.012,hh-.05,.0095,kr,sw/2,.075+(hh-.05)/2,0).geo(PLA,blik,0,.075+(hh-.05)/2,.006,sw-.02,hh-.05,1);
      if(k===n-1){z.box(.03,hh-.05,.038,mD,o*(sw/2-.015),.075+(hh-.05)/2,0);z.geo(Wal,inox,o*(sw/2-.13),Math.min(1.02,h*.48),.012,.034,.022,.034,Math.PI/2)}else z.box(.012,.066,.024,gum,o*(sw/2-.008),.052,0);
      z.do(q);var a=.014+sw/2+k*(pol-.028-sw)/(n-1),b=.014+sw/2+k*.022;R.sk.push({q:q,a:lewa?a:w-a,b:lewa?b:w-b,z:(k-(n-1)/2)*.02,o:o});g.add(q)}}
    if(s.srodek){strona(true);strona(false)}else strona(kier!=='R');
    g.position.set(-w/2,0,0);K.add(g);return R}
  /* stan: {w:mm, h:mm, kier:'L'|'R'|'S', ral:'#', szklo:''}; przebudowa najwyżej raz na klatkę */
  var nowy=null,klucz='';me.ustaw=function(s){nowy=s;me.brud=true};
  function buduj(){var s=nowy;nowy=null;P=s;var k=s.w+'x'+s.h;if(k!==klucz){klucz=k;me.geo=true;sprz(G);dom(s.w/1000,s.h/1000)}
    sprz(K);Z=zestaw(s.w/1000,s.h/1000,s.kier);
    [mG,mB,mS,mD].forEach(function(m){m.color.copy(LIN(s.ral||'#383e42'));m.metalness=s.ral==='#a5a8a6'?.75:.35});
    var g=s.szklo;gl.color.copy(LIN(g==='grafitowe'?0x2f3a40:g==='mleczne'?0xf4f8f9:g==='brązowe'?0x3a2213:0xcfe6ee));me.gO=g==='grafitowe'?.6:g==='mleczne'?.82:g==='brązowe'?.58:.14;gl.roughness=g==='mleczne'?.6:.02;K.traverse(function(o){if(o.material===gl)o.layers.set(g==='mleczne'?0:1)});poloz()}
  /* montaż w sekundach: 1. profile ramowe na boki, 2. tor górny, 3. tor dolny, 4. szyby jedna po drugiej */
  me.KON=4.3;me.etap=0;me.otw=0;
  function poloz(){if(!Z)return;var e=me.etap,b=ss(.1,.95,e),g=ss(1,1.65,e),d=ss(1.35,2,e),n=Z.sk.length,kr1=Math.min(.24,1.5/n);
    mS.opacity=ss(.1,.4,e);mG.opacity=ss(1,1.2,e);mB.opacity=ss(1.35,1.55,e);
    Z.bok.visible=e>.1;Z.bok.position.z=(1-b)*1.1;Z.gora.visible=e>1;Z.gora.position.set(0,-(1-g)*.12,(1-g)*1);Z.dol.visible=e>1.35;Z.dol.position.set(0,(1-d)*.1,(1-d)*1.2);
    Z.sk.forEach(function(s,i){var st=2+i*kr1,t=ss(st,st+.8,e);s.q.visible=e>st;s.q.position.set(s.a+(s.b-s.a)*me.otw+(1-t)*s.o*.25,(1-t)*.06,s.z+(1-t)*1.5);s.q.rotation.x=-(1-t)*.09});
    var o=ss(2,2.35,e);mD.opacity=gum.opacity=inox.opacity=o;gl.opacity=me.gO*o;kr.opacity=.9*o;blik.opacity=.42*o;me.cien=true}
  me.ruch=function(e,o){if(e===me.etap&&o===me.otw)return;me.etap=e;me.otw=o;poloz();me.brud=true};
  me.az=opt.az;me.el=opt.el;var v=new T.Vector3(),cel=new T.Vector3(),dir=new T.Vector3(),PRZ=-.05;
  function kadr(){var d0=3,d1=75;dir.set(Math.sin(me.az)*Math.cos(me.el),Math.sin(me.el),Math.cos(me.az)*Math.cos(me.el));cel.set((box.x0+box.x1)/2,(box.y1+box.y0)/2,(box.z0+box.z1)/2);
    for(var i=0;i<16;i++){var d=(d0+d1)/2,ok=true;cam.position.copy(cel).addScaledVector(dir,d);cam.lookAt(cel);cam.updateMatrixWorld();
      for(var k=0;k<8&&ok;k++){var y=k&2?box.y1:box.y0,z=k&4?box.z1:box.z0;if(k&2)z=(k&4)?.5:-DD;v.set(k&1?box.x1:box.x0,k&2&&k&4?box.H+.5:y,z).project(cam);if(Math.abs(v.x)>opt.mx||v.y>opt.mg||v.y<-opt.md||v.z>1)ok=false}
      if(ok)d1=d;else d0=d}
    cam.position.copy(cel).addScaledVector(dir,d1);cam.lookAt(cel);cam.updateMatrixWorld();sc.fog.near=d1+7;sc.fog.far=d1+34}
  /* miękkie cienie w zakamarkach (AO): głębia sceny -> zaciemnienie -> domnożenie do obrazu */
  var ao=(function(){if(!r.capabilities.isWebGL2)return null;
    var V='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',o=new T.OrthographicCamera(-1,1,1,-1,0,1),s1=new T.Scene(),s2=new T.Scene(),A=new T.WebGLRenderTarget(4,4,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}),Bf=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),pus=new T.MeshBasicMaterial({side:T.DoubleSide,fog:false});
    A.depthTexture=new T.DepthTexture(4,4);A.depthTexture.type=T.UnsignedIntType;
    var U={d:{value:A.depthTexture},inv:{value:new T.Matrix4()},sk:{value:1},px:{value:new T.Vector2()},R:{value:.34}},poz='uniform highp sampler2D d;uniform mat4 inv;vec3 P(vec2 c){vec4 q=inv*vec4(vec3(c,texture2D(d,c).r)*2.-1.,1.);return q.xyz/q.w;}';
    var m1=new T.ShaderMaterial({uniforms:U,vertexShader:V,depthTest:false,fragmentShader:'precision highp float;varying vec2 u;uniform float sk,R;uniform vec2 px;'+poz+
      'void main(){vec3 p=P(u);if(texture2D(d,u).r>.9999){gl_FragColor=vec4(1.);return;}vec3 a=P(u+vec2(px.x,0.))-p,a2=p-P(u-vec2(px.x,0.)),b=P(u+vec2(0.,px.y))-p,b2=p-P(u-vec2(0.,px.y));if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n=normalize(cross(a,b));'+
      'float f=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.,rr=R*sk/-p.z;for(int i=0;i<14;i++){float t=(float(i)+.5)/14.,g=f+t*6.2832*5.;vec2 c=u+vec2(cos(g)*px.x/px.y,sin(g))*rr*t;vec3 v=P(c)-p;float vv=dot(v,v),vn=dot(v,n)-.012,w=max(R*R-vv,0.);s+=w*w*w*max(vn/(vv+.01),0.);}'+
      'gl_FragColor=vec4(vec3(max(0.,1.-s*5.*.5/(pow(R,6.)*14.)*R)),1.);}'}),
      m2=new T.ShaderMaterial({uniforms:{a:{value:Bf.texture},d:U.d,inv:U.inv,px:U.px},vertexShader:V,depthTest:false,depthWrite:false,transparent:true,toneMapped:false,blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
        fragmentShader:'precision highp float;varying vec2 u;uniform sampler2D a;uniform vec2 px;'+poz+'void main(){float z=P(u).z,s=0.,w=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){vec2 c=u+vec2(i,j)*px;float k=max(.001,1.-abs(P(c).z-z)*5.);s+=texture2D(a,c).r*k;w+=k;}float v=s/w;gl_FragColor=vec4(mix(vec3(.2,.17,.2),vec3(1.),v),1.);}'});
    var q=new T.PlaneGeometry(2,2),a1=new T.Mesh(q,m1),a2=new T.Mesh(q,m2);a1.frustumCulled=a2.frustumCulled=false;s1.add(a1);s2.add(a2);
    return {rozm:function(w,h){w=Math.max(2,Math.round(w*.6));h=Math.max(2,Math.round(h*.6));A.setSize(w,h);Bf.setSize(w,h);U.px.value.set(1/w,1/h)},
      rys:function(pelne){if(!pelne){r.setRenderTarget(null);r.render(s2,o);return}U.inv.value.copy(cam.projectionMatrixInverse);U.sk.value=cam.projectionMatrix.elements[5]/2;var f=sc.fog,e=sc.environment;sc.overrideMaterial=pus;sc.environment=null;cam.layers.disable(1);r.setRenderTarget(A);r.clear();r.render(sc,cam);sc.overrideMaterial=null;sc.environment=e;cam.layers.enable(1);
        r.setRenderTarget(Bf);r.render(s1,o);r.setRenderTarget(null);r.render(s2,o)}}})();
  var pr=Math.min(devicePixelRatio||1,dotyk?1.75:2);
  me.rozmiar=function(){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min(pr,Math.max(1,Math.sqrt(1.7e6/(w*h)))));r.setSize(w,h,false);me.geo=true;if(ao)ao.rozm(cv.width,cv.height);cam.aspect=w/h;cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=PRZ;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();me.brud=true};
  me.rzut=function(x,y,z){v.set(x,y,z).project(cam);return [(v.x+1)/2*cv.clientWidth,(1-v.y)/2*cv.clientHeight]};
  me.dane=function(){return box};me.info=function(){return {pr:pr,rys:r.info.render.calls,troj:r.info.render.triangles}};
  /* rośliny i dom stoją, więc przy samym ruchu szyb cienie i zaciemnienia liczą się dopiero po zatrzymaniu (spokoj) */
  var lk=0;me.rysuj=function(spokoj){if(nowy)buduj();if(!box)return;kadr();var g=me.geo;me.geo=false;if(me.cien&&(spokoj||g&&lk++%3===0)){r.shadowMap.needsUpdate=true;me.cien=false}r.setRenderTarget(null);r.clear();r.render(sc,cam);if(ao)ao.rys(spokoj||g);me.brud=false;if(me.po)me.po()};
  var wid=true;if(window.IntersectionObserver)new IntersectionObserver(function(e){wid=e[0].isIntersecting;if(wid)me.brud=true},{rootMargin:'5%'}).observe(cv);
  new ResizeObserver(me.rozmiar).observe(cv);
  /* gdy sprzęt nie nadąża, obraz schodzi z rozdzielczości zamiast zacinać */
  var pop=0,wol=0;(function petla(t){requestAnimationFrame(petla);if(!wid){pop=0;return}if(me.tik)me.tik(t||0);if(!me.brud){pop=0;if(me.cien)me.rysuj(true);return}
    if(me.geo||nowy)pop=0;   // przebudowa domu to praca procesora, nie karty: nie obniża jakości obrazu
    if(pop&&t-pop<200){wol=wol*.88+(t-pop)*.12;if(wol>25&&ao&&dotyk){ao=null;wol=14}else if(wol>25&&pr>1){pr=Math.max(1,pr-.35);wol=14;me.rozmiar()}}pop=t;me.rysuj()})();
  me.rozmiar();
};
})();
