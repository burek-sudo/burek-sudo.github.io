/* Wspólne zachowania strony AluArt */
(function(){
var d=document,h=d.documentElement,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return [].slice.call((e||d).querySelectorAll(s))};
var RED=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=function(x){return x<0?0:x>1?1:x};
/* nagłówek i menu */
var hd=q('.hd'),mb=q('.mb'),mm=q('.mm'),last=scrollY;
function menu(o){mm.classList.toggle('on',o);h.classList.toggle('menu-on',o);mb.setAttribute('aria-expanded',o);d.body.style.overflow=o?'hidden':''}
mb.addEventListener('click',function(){menu(!mm.classList.contains('on'))});
qa('a',mm).forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'){menu(false);qa('.nav details[open]').forEach(function(x){x.open=false})}});
d.addEventListener('click',function(e){qa('.nav details[open]').forEach(function(x){if(!x.contains(e.target))x.open=false})});
function pasek(){var y=scrollY;hd.classList.toggle('sol',y>60);if(Math.abs(y-last)>6){hd.classList.toggle('ukr',y>last&&y>300&&!h.classList.contains('menu-on'));last=y}}
addEventListener('scroll',pasek,{passive:true});pasek();
hd.addEventListener('focusin',function(){hd.classList.remove('ukr')});
/* pojawianie się przy przewijaniu */
if(!RED&&window.IntersectionObserver){
  var el=qa('.sekcja h2,.zal li,.etapy li,.faq details,.dwie>div,.kalk,.cta .wrap>*,.tab,.wj0');
  el.forEach(function(e){if(!e.matches('.etapy li')&&!e.closest('[hidden]')&&!e.closest('.droga,.sys'))e.classList.add('wj')});
  var ob=new IntersectionObserver(function(es){es.filter(function(e){return e.isIntersecting}).forEach(function(e,i){e.target.style.setProperty('--d',i*.08+'s');e.target.classList.add('on');ob.unobserve(e.target)})},{rootMargin:'0px 0px -7% 0px'});
  el.forEach(function(e){ob.observe(e)});
  qa('.odsl').forEach(function(e){new IntersectionObserver(function(x,o){if(x[0].isIntersecting){e.classList.add('on');o.disconnect()}},{threshold:.1}).observe(e.parentNode)});
  h.classList.add('js')}
else h.classList.add('bez-ruchu');
/* zakładki */
qa('[role=tablist]').forEach(function(t){var b=qa('[role=tab]',t);function w(i,f){b.forEach(function(x,k){x.setAttribute('aria-selected',k===i);x.tabIndex=k===i?0:-1;q('#'+x.getAttribute('aria-controls')).hidden=k!==i});if(f)b[i].focus()}
  b.forEach(function(x,i){x.addEventListener('click',function(){w(i)});x.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();w((i+k+b.length)%b.length,1)}})})});
/* powiększanie zdjęć */
var zd=qa('[data-duze]');
if(zd.length){var lb=d.createElement('dialog');lb.className='lbx';lb.setAttribute('aria-label','Zdjęcie');lb.innerHTML='<img alt=""><button class="x" aria-label="Zamknij">✕</button><button class="p" aria-label="Poprzednie">←</button><button class="n" aria-label="Następne">→</button><span class="nr"></span>';d.body.append(lb);
  var li=[],cur=0,im=q('img',lb),po=function(i){cur=(i+li.length)%li.length;im.src=li[cur].dataset.duze;im.alt=q('img',li[cur]).alt;q('.nr',lb).textContent=(cur+1)+' / '+li.length};
  zd.forEach(function(b){b.addEventListener('click',function(){li=zd.filter(function(x){return !x.hidden});po(li.indexOf(b));lb.showModal()})});
  lb.addEventListener('click',function(e){var c=e.target.className;if(c==='p')po(cur-1);else if(c==='n')po(cur+1);else if(e.target!==im)lb.close()});
  lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')po(cur-1);if(e.key==='ArrowRight')po(cur+1)});
  var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)po(cur+(dx<0?1:-1))})}
/* filtr realizacji */
var fl=qa('.filtry button');function filtr(k){fl.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});qa('.gal button').forEach(function(b){b.hidden=k!=='all'&&b.dataset.k!==k})}
fl.forEach(function(b){b.addEventListener('click',function(){filtr(b.dataset.k);history.replaceState(null,'',b.dataset.k==='all'?location.pathname:'#'+b.dataset.k)})});
if(fl.length&&fl.some(function(b){return '#'+b.dataset.k===location.hash}))filtr(location.hash.slice(1));
/* formularze: wysyłka przez wyslij.php; gdy serwer nie potwierdzi, mówimy to wprost i podajemy telefon oraz gotowy e-mail */
window.wyslijForm=function(f,temat,tresc){
  var U=window.USTAWIENIA,s=q('.stan',f),b=q('[type=submit]',f),v=function(n){return (f.elements[n]&&f.elements[n].value||'').trim()};
  function st(t,zle){s.innerHTML=t;s.classList.toggle('zle',!!zle);s.hidden=false}
  if(!v('imie')){st('Wpisz imię albo nazwę firmy.',1);f.elements.imie.focus();return}
  if(!v('telefon')&&!v('email')){st('Podaj telefon albo e-mail, żebyśmy mogli odpowiedzieć.',1);f.elements.telefon.focus();return}
  if(v('email')&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email'))){st('Sprawdź adres e-mail. Brakuje znaku @ albo końcówki, np. „.pl”.',1);f.elements.email.focus();return}
  var fd=new FormData();fd.append('temat',temat);fd.append('tresc',tresc);['imie','telefon','email','strona_www'].forEach(function(n){fd.append(n,v(n))});
  b.disabled=true;st('Wysyłam…');
  fetch(U.formularz,{method:'POST',body:fd}).then(function(r){return r.json()}).then(function(j){if(!j.ok)throw 0;st('<b>Wiadomość wysłana.</b> Odezwiemy się, żeby ustalić szczegóły.');f.dataset.ok=1})
  .catch(function(){b.disabled=false;var m='mailto:'+U.email+'?subject='+encodeURIComponent(temat)+'&body='+encodeURIComponent('Imię / firma: '+v('imie')+'\nTelefon: '+v('telefon')+'\nE-mail: '+v('email')+'\n\n'+tresc);
    st('Nie udało się wysłać wiadomości ze strony. <a href="'+m.replace(/"/g,'%22')+'">Wyślij ją ze swojej poczty</a> (treść jest już wpisana) albo zadzwoń: <a href="tel:+48'+U.telefon.replace(/\s/g,'')+'">'+U.telefon+'</a>.',1)})};
var kf=q('#kontakt-form');if(kf)kf.addEventListener('submit',function(e){e.preventDefault();wyslijForm(kf,'Zapytanie ze strony AluArt',kf.elements.wiadomosc.value)});
qa('[data-cena]').forEach(function(e){e.textContent=USTAWIENIA.cenaM2});
/* przypięte sceny */
var sy=q('.sys');
function postep(e){var r=e.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))}
if(sy){var fo=qa('.zdj img',sy),tt=qa('.t',sy),dd=qa('.d',sy),ak=-1,kl=function(){var p=postep(sy)*3,i=p<.86?0:p<1.86?1:2;
  fo.forEach(function(f,k){if(!k)return;var t=cl((p-(k-.4))/.75);t=t*t*(3-2*t);f.style.clipPath='inset('+(100-100*t)+'% 0 0 0)';f.style.transform='scale('+(1.08-.08*t)+')'});
  if(i!==ak){ak=i;[tt,dd].forEach(function(z){z.forEach(function(x,k){x.classList.toggle('on',k%3===i)})})}};addEventListener('scroll',kl,{passive:true});addEventListener('resize',kl);kl()}
var hf=q('.hero .foto img');if(hf&&!RED&&innerWidth>860)addEventListener('scroll',function(){if(scrollY<innerHeight)hf.style.transform='translateY('+scrollY*.1+'px) scale(1.04)'},{passive:true});
/* płynne przewijanie kółkiem (rozwiązanie z naszych wcześniejszych stron); telefon przewija natywnie */
if(!RED&&!matchMedia('(hover:none)').matches){
  var cel=scrollY,poz=scrollY,leci=false,t0=0,mx=function(){return h.scrollHeight-innerHeight};
  var kr=function(t){var dt=t0?Math.min((t-t0)/1000,.05):1/60;t0=t;poz+=(cel-poz)*(1-Math.exp(-6.4*dt));if(Math.abs(cel-poz)<.4){poz=cel;leci=false;t0=0}scrollTo(0,poz);if(leci)requestAnimationFrame(kr)};
  addEventListener('wheel',function(e){if(e.defaultPrevented||e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||h.classList.contains('intro')||h.classList.contains('menu-on')||q('dialog[open]'))return;
    for(var n=e.target;n&&n!==d.body&&n.nodeType===1;n=n.parentElement){if(n.tagName==='TEXTAREA'||n.tagName==='SELECT')return;if(/(auto|scroll)/.test(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1)return}
    e.preventDefault();if(!leci)cel=poz=scrollY;cel=Math.max(0,Math.min(mx(),cel+(e.deltaMode===1?e.deltaY*40:e.deltaY)));if(!leci){leci=true;t0=0;requestAnimationFrame(kr)}},{passive:false});
  ['mousedown','keydown'].forEach(function(n){addEventListener(n,function(){leci=false},{passive:true})})}
})();
