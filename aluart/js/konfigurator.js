/* Konfigurator na stronie głównej: wnęka w betonowej opasce + zestaw szyb przesuwnych do samodzielnego montażu */
/* dobór systemu: w jedną stronę poniżej 6 m, od 6 m na boki od środka, do 12 m */
window.dobierz=function(w,kier){var srodek=kier==='S'||w>=6000,pol=srodek?w/2:w,n=pol<=3200?3:pol<=4250?4:5;return {srodek:srodek,tory:n,skrzydla:srodek?2*n:n,kier:srodek?'S':(kier==='S'?'L':kier)}};
(function(){
var U=USTAWIENIA,q=function(s){return document.querySelector(s)},qa=function(s){return [].slice.call(document.querySelectorAll(s))};
var S={w:3600,h:2300,kier:'L',ral:'#383e42',ralN:'RAL 7016 antracyt',szklo:'bezbarwne',otw:false},LIM={w:[1200,12000],h:[1000,2400]};
var li=function(x,n){return x.toLocaleString('pl-PL',{minimumFractionDigits:n||0,maximumFractionDigits:n===undefined?2:n})},zl=function(x){return li(x,x%1?2:0)+' zł'};
/* „Inny RAL”: profile na modelu zmieniają kolor co chwilę; numer z tej listy zatrzymuje pokaz na swoim kolorze (kolory przybliżone) */
var POKAZ=[['5010','#0f4c7a'],['3005','#5e2028'],['6005','#114232'],['1015','#e6d2b5'],['8003','#7e4b26'],['5014','#637d96'],['6021','#89ac76'],['7035','#c5c7c4'],['8017','#442f29'],['9005','#0e0e10']],
  ZNANE=POKAZ.concat([['7016','#383e42'],['9003','#f1f0ea'],['8016','#4a2e2a'],['9006','#a5a8a6']]),INNY='inny kolor RAL',nrRal='',pi=0,pt=0;
function kolor(){return S.ralN!==INNY?S.ralN:nrRal.length===4?'RAL '+nrRal:'inny kolor RAL (numer do ustalenia)'}
function pokaz(){clearInterval(pt);pt=0;var on=S.ralN===INNY;q('#nral').hidden=!on;if(!on)return;
  var z=ZNANE.filter(function(x){return x[0]===nrRal})[0],daj=function(){S.ral=z?z[1]:POKAZ[pi][1];if(!z)q('#n-ral').placeholder='np. '+POKAZ[pi][0];if(M)maluj()};
  daj();if(!z&&!RED)pt=setInterval(function(){if(document.hidden)return;pi=(pi+1)%POKAZ.length;daj()},1300)}
function maluj(){M.ustaw({w:S.w,h:S.h,kier:licz().s.kier,ral:S.ral,szklo:S.szklo})}
var M=null,ot=0,RED=matchMedia('(prefers-reduced-motion:reduce)').matches;
function licz(){var s=dobierz(S.w,S.kier),m2=S.w*S.h/1e6,zest=Math.round(S.w*S.h*(U.cenaM2+(U.doplataSzklo[S.szklo]||0))/1e4)/100+(S.ralN===INNY?U.doplataInnyRal:0),Z=U.zaokraglenie||.01,net=Math.round(zest/Z)*Z+(U.transport||0);
  return {s:s,m2:m2,zest:zest,net:net,bru:Math.round(net*(100+U.vat))/100,naj:Math.ceil((S.w/s.skrzydla+30)*(S.h-85)/1e6*21)}}
var KN={L:'w lewo',R:'w prawo',S:'od środka na dwie strony'},skrz=function(n){return n+(n<5?' skrzydła':' skrzydeł')};
function opis(){var c=licz();return 'ZESTAW SZYB PRZESUWNYCH DO WŁASNEGO MONTAŻU\n\nWnęka: '+li(S.w/10)+' × '+li(S.h/10)+' cm ('+li(c.m2,2)+' m²)\nUkład: '+skrz(c.s.skrzydla)+', system '+c.s.tory+'-torowy\nOtwieranie (patrząc z zewnątrz): '+KN[c.s.kier]+'\nKolor profili: '+kolor()+'\nSzkło: VSG 44.2, '+S.szklo+'\n\nCena: '+zl(c.net)+' netto / '+zl(c.bru)+' brutto (VAT '+U.vat+'%)\nTransport: '+(U.transport===null?'ustalany indywidualnie':'w cenie powyżej, '+zl(U.transport)+' netto')}
function odswiez(){var c=licz(),s=c.s;if(gra)koniec();
  qa('#zestaw [data-kier]').forEach(function(b){var k=b.dataset.kier;b.disabled=(S.w>=6000&&k!=='S')||(S.w<3000&&k==='S');b.setAttribute('aria-pressed',s.kier===k)});
  qa('[data-ral]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.n===S.ralN)});qa('[data-szklo]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.szklo===S.szklo)});
  q('#uklad').textContent=skrz(s.skrzydla)+', system '+s.tory+'-torowy.'+(S.w>=6000?' Od 600 cm tylko od środka.':'');
  q('#c-net').textContent=q('#m-net').textContent=zl(c.net);q('#c-bru').textContent=zl(c.bru);q('#c-tr').textContent=U.transport===null?'Transport ustalamy indywidualnie.':'W tym transport '+zl(U.transport)+'.';
  q('#zam-opis').textContent=li(S.w/10)+' × '+li(S.h/10)+' cm, otwieranie '+KN[s.kier]+', '+kolor()+', szkło '+S.szklo+': '+zl(c.net)+' netto'+(U.transport===null?' + transport':'');
  q('#sklad').innerHTML=[['Szyby VSG 44.2, '+S.szklo,s.skrzydla+' szt.'],['Tor górny i dolny, docięte na wymiar',li(S.w/1000,2)+' + '+li(S.w/1000,2)+' m'],['Profile ramowe na boki wnęki','2 szt.'],['Profile dolne skrzydeł i wózki jezdne',s.skrzydla+' + '+2*s.skrzydla+' szt.'],['Zabieraki, które łączą skrzydła',(s.skrzydla-(s.srodek?2:1))+' kpl.'],['Pochwyty, profile boczne, uszczelki szczotkowe, wkręty','komplet']].map(function(x){return '<tr><th scope="row">'+x[0]+'</th><td>'+x[1]+'</td></tr>'}).join('');
  q('#waga').textContent='Szkło waży łącznie ok. '+Math.round(c.m2*21)+' kg, a jedna szyba ok. '+c.naj+' kg. Do montażu potrzebne są co najmniej dwie osoby.';
  przyc();
  if(M)maluj()}
/* wymiary na modelu */
var et=qa('.wm');function wym(){var b=M.dane();if(!b)return;var x=b.W/2+b.C/2;
  [[[-b.W/2,0,.85],[b.W/2,0,.85],S.w],[[x,0,.16],[x,b.H,.16],S.h]].forEach(function(g,i){var A=M.rzut.apply(null,g[0]),B=M.rzut.apply(null,g[1]);q('#wl'+i).setAttribute('d','M'+A+'L'+B);et[i].textContent=li(g[2]/10)+' cm';et[i].style.transform='translate(-50%,-50%) translate('+(A[0]+B[0])/2+'px,'+(A[1]+B[1])/2+'px)'})}
/* model ładuje się w tle, po wczytaniu strony; montaż rusza, gdy konfigurator jest na ekranie */
var mt=0,t0=0,gra=false,widac=false,opisM=q('#m-etap'),kr=qa('#m-etap li');
function etap(){var i=mt>=2?2:mt>=1?1:0;opisM.classList.toggle('on',gra);q('.m3').classList.toggle('gra',gra);kr.forEach(function(x,k){x.classList.toggle('on',k===i);x.classList.toggle('juz',k<i)})}
function montaz(){if(!M)return;S.otw=false;ot=0;mt=0;t0=0;gra=true;M.ruch(0,0);przyc();etap()}
function koniec(){if(!M)return;gra=false;mt=M.KON;M.ruch(mt,ot);etap()}
function przyc(){qa('.otw').forEach(function(b){b.textContent=S.otw?'Zamknij szyby':'Otwórz szyby'});qa('[data-otw]').forEach(function(b){b.setAttribute('aria-pressed',(b.dataset.otw==='1')===S.otw)})}
var uzyty=false;['pointerdown','keydown','input','click'].forEach(function(n){q('.konf').addEventListener(n,function(){uzyty=true},true)});   // klient już coś wybiera: montaż nie rusza sam
function szyby(o){if(gra||mt<4)koniec();S.otw=o;przyc()}
function przelacz(){szyby(!S.otw)}
function start(){try{M=new ModelWienca(q('#m3d'),{az:-.27,el:.095,mx:1,mg:innerWidth>960?.93:.8,md:.8})}catch(e){q('#m-brak').hidden=false;return}
  window.MODEL=M;M.po=wym;odswiez();M.ruch(M.KON,0);M.rysuj();M.ruch(0,0);M.rysuj();q('.m3').classList.add('jest');   // pierwszy obraz z kompletem szyb rozgrzewa kartę graficzną, żeby montaż nie przyciął
  M.tik=function(t){if(gra){if(t0)mt=Math.min(M.KON,mt+Math.min(.05,(t-t0)/1000));t0=t;M.ruch(mt,0);if(mt>=M.KON)gra=false;etap();return}
    var c=S.otw?.96:0;if(Math.abs(c-ot)<.001)return;var dt=t0?Math.min(.25,(t-t0)/1000):.016;t0=t;ot+=(c-ot)*(1-Math.exp(-3.8*dt));if(Math.abs(c-ot)<.001){ot=c;t0=0}M.ruch(M.etap,ot)};
  if(RED||uzyty)koniec();else if(widac)montaz();
  var cv=q('#m3d'),wSzybie=function(e){var b=M.dane();if(!b)return false;   // kliknięcie w szyby otwiera je i zamyka
    var r=cv.getBoundingClientRect(),A=M.rzut(-b.W/2,0,0),B=M.rzut(b.W/2,b.H,0),x=e.clientX-r.left,y=e.clientY-r.top;return x>A[0]&&x<B[0]&&y>B[1]&&y<A[1]};
  cv.addEventListener('click',function(e){if(wSzybie(e))przelacz()});cv.addEventListener('mousemove',function(e){cv.style.cursor=wSzybie(e)?'pointer':'default'})}
function skrypt(u,f){var s=document.createElement('script');s.src=u;s.onload=f;s.onerror=function(){q('#m-brak').hidden=false};document.body.append(s)}
var lad=false;function laduj(){if(lad)return;lad=true;skrypt('js/three.js',function(){skrypt('js/model.js',start)})}
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();laduj()}},{rootMargin:'60% 0px'}).observe(q('.m3'));
addEventListener('load',function(){setTimeout(laduj,document.documentElement.classList.contains('intro')?4800:1200)});
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){widac=true;o.disconnect();if(M&&!RED){if(uzyty)koniec();else montaz()}}},{threshold:.45}).observe(q('.m3'));
q('#sklada').addEventListener('click',montaz);
q('#n-ral').addEventListener('input',function(){nrRal=this.value=this.value.replace(/\D/g,'').slice(0,4);pokaz();odswiez()});
['w','h'].forEach(function(k){var r=q('#r-'+k),n=q('#n-'+k),b=q('#b-'+k),wpis=function(){n.value=li(S[k]/10).replace(/\s/g,'')};
  r.min=LIM[k][0];r.max=LIM[k][1];r.value=S[k];wpis();
  r.addEventListener('input',function(){S[k]=+r.value;b.hidden=true;wpis();odswiez()});
  n.addEventListener('input',function(){var v=Math.round(parseFloat(n.value.replace(',','.'))*10),o=v>=LIM[k][0]&&v<=LIM[k][1];b.hidden=o;if(o){S[k]=v;r.value=v;odswiez()}});
  n.addEventListener('blur',function(){b.hidden=true;wpis()})});
q('.kf').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var x=b.dataset;
  if(x.kier){if(licz().s.kier===x.kier){S.kier=x.kier;przelacz();return}if(S.kier!==x.kier){ot=0;koniec()}S.kier=x.kier;S.otw=true}   // wybór strony od razu pokazuje otwieranie
  else if(x.ral){S.ral=x.ral;S.ralN=x.n;pokaz()}else if(x.szklo)S.szklo=x.szklo;else return;odswiez()});
qa('.otw').forEach(function(b){b.addEventListener('click',przelacz)});qa('[data-otw]').forEach(function(b){b.addEventListener('click',function(){szyby(b.dataset.otw==='1')})});
q('#zamow').addEventListener('click',function(){q('#zam-box').hidden=false;this.setAttribute('aria-expanded',true);var h=q('#zam h3');h.focus({preventScroll:true});q('#zam-box').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
q('#zam').addEventListener('submit',function(e){e.preventDefault();var f=e.target,kod=f.elements.kod.value.trim();
  wyslijForm(f,'Zestaw do montażu, '+li(licz().m2,2)+' m², '+kod,opis()+'\nKod pocztowy dostawy: '+kod+'\nUwagi: '+(f.elements.uwagi.value.trim()||'brak'))});
odswiez();
})();
