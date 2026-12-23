/* Konfigurator na stronie głównej: wnęka w betonowej opasce + zestaw szyb przesuwnych do samodzielnego montażu */
/* dobór systemu: w jedną stronę poniżej 6 m, od 6 m na boki od środka, do 12 m */
window.dobierz=function(w,kier){var srodek=kier==='S'||w>=6000,pol=srodek?w/2:w,n=pol<=3200?3:pol<=4250?4:5;return {srodek:srodek,tory:n,skrzydla:srodek?2*n:n,kier:srodek?'S':(kier==='S'?'L':kier)}};
(function(){
var U=USTAWIENIA,q=function(s){return document.querySelector(s)},qa=function(s){return [].slice.call(document.querySelectorAll(s))};
var S={w:3600,h:2300,kier:'L',ral:'#383e42',ralN:'RAL 7016 antracyt',szklo:'bezbarwne',otw:false},LIM={w:[1200,12000],h:[1000,2400]};
var li=function(x,n){return x.toLocaleString('pl-PL',{minimumFractionDigits:n||0,maximumFractionDigits:n===undefined?2:n})},zl=function(x){return li(x,2)+' zł'};
var M=null,ot=0,RED=matchMedia('(prefers-reduced-motion:reduce)').matches;
function licz(){var s=dobierz(S.w,S.kier),m2=S.w*S.h/1e6,zest=Math.round(S.w*S.h*(U.cenaM2+(U.doplataSzklo[S.szklo]||0))/1e4)/100+(S.ralN==='inny kolor RAL'?U.doplataInnyRal:0),net=zest+(U.transport||0);
  return {s:s,m2:m2,zest:zest,net:net,bru:Math.round(net*(100+U.vat))/100,naj:Math.ceil((S.w/s.skrzydla+30)*(S.h-85)/1e6*20)}}
var KN={L:'w lewo',R:'w prawo',S:'od środka na dwie strony'},skrz=function(n){return n+(n<5?' skrzydła':' skrzydeł')};
function opis(){var c=licz();return 'ZESTAW SZYB PRZESUWNYCH DO WŁASNEGO MONTAŻU\n\nWnęka: '+li(S.w/10)+' × '+li(S.h/10)+' cm ('+li(c.m2,2)+' m²)\nUkład: '+skrz(c.s.skrzydla)+', system '+c.s.tory+'-torowy\nOtwieranie (patrząc z zewnątrz): '+KN[c.s.kier]+'\nKolor profili: '+S.ralN+'\nSzkło: hartowane 8 mm, '+S.szklo+(U.doplataSzklo[S.szklo]?' (dopłata '+li(U.doplataSzklo[S.szklo])+' zł netto/m², wliczona)':'')+'\n\nCena: '+zl(c.net)+' netto / '+zl(c.bru)+' brutto (VAT '+U.vat+'%)\nTransport: '+(U.transport===null?'ustalany indywidualnie':'w cenie powyżej, '+zl(U.transport)+' netto')}
function odswiez(){var c=licz(),s=c.s;if(gra)koniec();
  qa('#zestaw [data-kier]').forEach(function(b){var k=b.dataset.kier;b.disabled=(S.w>=6000&&k!=='S')||(S.w<3000&&k==='S');b.setAttribute('aria-pressed',s.kier===k)});
  qa('[data-ral]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.n===S.ralN)});qa('[data-szklo]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.szklo===S.szklo)});
  q('#uklad').textContent=skrz(s.skrzydla)+', system '+s.tory+'-torowy.'+(S.w>=6000?' Od 600 cm szyby rozsuwają się na boki, od środka.':'');
  q('#c-m2').textContent=li(c.m2,2)+' m²';var ds=U.doplataSzklo[S.szklo]||0;q('#c-sz').textContent=ds?' + '+li(ds)+' zł/m² za szkło '+S.szklo:'';qa('[data-dop]').forEach(function(e){var d=U.doplataSzklo[e.dataset.dop]||0;e.textContent=d?' +'+li(d)+' zł/m²':''});q('#c-net').textContent=q('#m-net').textContent=zl(c.net);q('#c-bru').textContent=zl(c.bru);q('#c-tr').textContent=U.transport===null?'transport ustalamy indywidualnie':'w tym transport '+zl(U.transport);
  q('#zam-opis').textContent=li(S.w/10)+' × '+li(S.h/10)+' cm, otwieranie '+KN[s.kier]+', '+S.ralN+', szkło '+S.szklo+': '+zl(c.net)+' netto'+(U.transport===null?' + transport':'');
  q('#sklad').innerHTML=[['Szyby hartowane 8 mm, '+S.szklo,s.skrzydla+' szt.'],['Tor górny i dolny, docięte na wymiar',li(S.w/1000,2)+' + '+li(S.w/1000,2)+' m'],['Profile ramowe na boki wnęki','2 szt.'],['Profile dolne skrzydeł i wózki jezdne',s.skrzydla+' + '+2*s.skrzydla+' szt.'],['Zabieraki, które łączą skrzydła',(s.skrzydla-(s.srodek?2:1))+' kpl.'],['Pochwyty, profile boczne, uszczelki szczotkowe, wkręty','komplet']].map(function(x){return '<tr><th scope="row">'+x[0]+'</th><td>'+x[1]+'</td></tr>'}).join('');
  q('#waga').textContent='Szkło waży łącznie ok. '+Math.round(c.m2*20)+' kg, a jedna szyba ok. '+c.naj+' kg. Do montażu potrzebne są co najmniej dwie osoby.';
  przyc();
  if(M)M.ustaw({w:S.w,h:S.h,kier:s.kier,ral:S.ral,szklo:S.szklo})}
/* wymiary na modelu */
var et=qa('.wm');function wym(){var b=M.dane();if(!b)return;var x=-b.W/2-b.C/2;
  [[[-b.W/2,0,.5],[b.W/2,0,.5],S.w],[[x,0,.16],[x,b.H,.16],S.h]].forEach(function(g,i){var A=M.rzut.apply(null,g[0]),B=M.rzut.apply(null,g[1]);q('#wl'+i).setAttribute('d','M'+A+'L'+B);et[i].textContent=li(g[2]/10)+' cm';et[i].style.transform='translate(-50%,-50%) translate('+(A[0]+B[0])/2+'px,'+(A[1]+B[1])/2+'px)'})}
/* model ładuje się w tle, po wczytaniu strony; montaż rusza, gdy konfigurator jest na ekranie */
var mt=0,t0=0,gra=false,widac=false,opisM=q('#m-etap'),kr=qa('#m-etap li');
function etap(){var i=mt>=2?2:mt>=1?1:0;opisM.classList.toggle('on',gra);q('.m3').classList.toggle('gra',gra);kr.forEach(function(x,k){x.classList.toggle('on',k===i);x.classList.toggle('juz',k<i)})}
function montaz(){if(!M)return;S.otw=false;ot=0;mt=0;t0=0;gra=true;M.ruch(0,0);przyc();etap()}
function koniec(){if(!M)return;gra=false;mt=M.KON;M.ruch(mt,ot);etap()}
function przyc(){q('#otworz').textContent=S.otw?'Zamknij szyby':'Otwórz szyby';q('#otworz').setAttribute('aria-pressed',S.otw)}
function start(){try{M=new ModelWienca(q('#m3d'),{az:-.4,el:.1,mx:.95,mg:.72,md:.76})}catch(e){q('#m-brak').hidden=false;return}
  window.MODEL=M;M.po=wym;odswiez();M.ruch(M.KON,0);M.rysuj();M.ruch(0,0);M.rysuj();q('.m3').classList.add('jest');   // pierwszy obraz z kompletem szyb rozgrzewa kartę graficzną, żeby montaż nie przyciął
  M.tik=function(t){if(gra){if(t0)mt=Math.min(M.KON,mt+Math.min(.05,(t-t0)/1000));t0=t;M.ruch(mt,0);if(mt>=M.KON)gra=false;etap();return}
    var c=S.otw?.96:0;if(Math.abs(c-ot)<.001)return;var dt=t0?Math.min(.05,(t-t0)/1000):.016;t0=t;ot+=(c-ot)*(1-Math.exp(-3.8*dt));if(Math.abs(c-ot)<.001){ot=c;t0=0}M.ruch(M.etap,ot)};
  if(RED)koniec();else if(widac)montaz();
  var cv=q('#m3d'),st=null;cv.style.touchAction='pan-y';cv.addEventListener('pointerdown',function(e){st=[e.clientX,e.clientY,M.az,M.el];cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',function(e){if(!st)return;M.az=Math.max(-1,Math.min(.9,st[2]-(e.clientX-st[0])*.005));if(e.pointerType==='mouse')M.el=Math.max(.05,Math.min(.55,st[3]+(e.clientY-st[1])*.003));M.brud=true});
  ['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){st=null})});
  cv.addEventListener('keydown',function(e){var k={ArrowLeft:-.12,ArrowRight:.12}[e.key];if(k){e.preventDefault();M.az=Math.max(-1,Math.min(.9,M.az+k));M.brud=true}})}
function skrypt(u,f){var s=document.createElement('script');s.src=u;s.onload=f;s.onerror=function(){q('#m-brak').hidden=false};document.body.append(s)}
var lad=false;function laduj(){if(lad)return;lad=true;skrypt('js/three.js',function(){skrypt('js/model.js',start)})}
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();laduj()}},{rootMargin:'60% 0px'}).observe(q('.m3'));
addEventListener('load',function(){setTimeout(laduj,document.documentElement.classList.contains('intro')?4800:1200)});
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){widac=true;o.disconnect();if(M&&!RED)montaz()}},{threshold:.45}).observe(q('.m3'));
q('#sklada').addEventListener('click',montaz);
['w','h'].forEach(function(k){var r=q('#r-'+k),n=q('#n-'+k),b=q('#b-'+k),wpis=function(){n.value=li(S[k]/10).replace(/\s/g,'')};
  r.min=LIM[k][0];r.max=LIM[k][1];r.value=S[k];wpis();
  r.addEventListener('input',function(){S[k]=+r.value;b.hidden=true;wpis();odswiez()});
  n.addEventListener('input',function(){var v=Math.round(parseFloat(n.value.replace(',','.'))*10),o=v>=LIM[k][0]&&v<=LIM[k][1];b.hidden=o;if(o){S[k]=v;r.value=v;odswiez()}});
  n.addEventListener('blur',function(){b.hidden=true;wpis()})});
q('.kf').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var x=b.dataset;
  if(x.kier){if(S.kier!==x.kier){ot=0;if(M)M.ruch(M.KON,0)}S.kier=x.kier;S.otw=true}   // wybór strony od razu pokazuje otwieranie
  else if(x.ral){S.ral=x.ral;S.ralN=x.n}else if(x.szklo)S.szklo=x.szklo;else return;odswiez()});
q('#otworz').addEventListener('click',function(){if(gra)koniec();S.otw=!S.otw;przyc()});
q('#zamow').addEventListener('click',function(){q('#zam-box').hidden=false;this.setAttribute('aria-expanded',true);var h=q('#zam h3');h.focus({preventScroll:true});q('#zam-box').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
q('#zam').addEventListener('submit',function(e){e.preventDefault();var f=e.target,kod=f.elements.kod.value.trim(),s=f.querySelector('.stan');
  if(!/^\d{2}-?\d{3}$/.test(kod)){s.textContent='Wpisz kod pocztowy dostawy, np. 43-190. Na jego podstawie ustalimy transport.';s.classList.add('zle');s.hidden=false;f.elements.kod.focus();return}
  wyslijForm(f,'Zestaw do montażu, '+li(licz().m2,2)+' m², '+kod,opis()+'\nKod pocztowy dostawy: '+kod+'\nUwagi: '+(f.elements.uwagi.value.trim()||'brak'))});
odswiez();
})();
