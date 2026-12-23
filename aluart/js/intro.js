/* Wejście (raz na wizytę; podgląd zawsze: index.html?wejscie): logo rysuje się kreską, leci do nagłówka, odsłania się zdjęcie, wchodzi tekst.
   Przewinięcie, kliknięcie albo klawisz pomija animację. */
(function(){var h=document.documentElement,i=document.getElementById('intro'),q=function(s){return document.querySelector(s)};
if(!h.classList.contains('intro')){i.remove();return}
var an=[],ze=[],kon=false,E='cubic-bezier(.65,0,.15,1)',W='cubic-bezier(.2,.7,.2,1)',Z=['wheel','touchstart','pointerdown','keydown'];
function a(e,k,o){o.fill='both';an.push(e.animate(k,o))}
function koniec(){if(kon)return;kon=true;ze.forEach(clearTimeout);Z.forEach(function(e){removeEventListener(e,koniec)});h.classList.remove('intro','lad','tekst');an.forEach(function(x){x.cancel()});i.remove()}
function lec(){if(kon)return;var img=q('.hero .foto img');
  ['.dom','.nap'].forEach(function(s,n){var z=q('#intro '+s),p=z.getBoundingClientRect(),b=q('.hd .logo '+s).getBoundingClientRect();
    a(z,[{transform:'none'},{transform:'translate('+(b.left-p.left)+'px,'+(b.top-p.top)+'px) scale('+b.width/p.width+')'}],{duration:850,delay:n*50,easing:E})});
  a(q('#intro .bg'),[{opacity:1},{opacity:0}],{duration:900,delay:260,easing:'linear'});
  a(img,[{transform:'scale(1.14)'},{transform:'scale(1)'}],{duration:1900,delay:200,easing:W});
  ze.push(setTimeout(function(){h.classList.add('lad');q('#intro .lg').style.visibility='hidden'},910),
    setTimeout(function(){h.classList.add('tekst');
      [].forEach.call(document.querySelectorAll('.hero h1 span,.hero .pod,.hero .akcje,.zdol a'),function(e,n){a(e,[{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],{duration:750,delay:n*70,easing:W})})},800),
    setTimeout(koniec,2350))}
Z.forEach(function(e){addEventListener(e,koniec,{passive:true})});
var f=q('.hero .foto img'),t0=Date.now();
(function czek(){if(kon)return;var t=Date.now()-t0;if((t>2350&&f.complete)||t>4500)lec();else ze.push(setTimeout(czek,60))})();
})();
