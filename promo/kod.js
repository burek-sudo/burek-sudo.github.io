(()=>{var N=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(a){throw i=[a],a}};var $=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};var A,S=N(()=>{A=`<main>
  <div class="pytanie">
    <h1>
      Jakiej strony potrzebuje
      Twoja firma?
    </h1>
    <p>
      Napisz, czym si\u0119 zajmujesz,
      co na obecnej stronie dzia\u0142a,
      a co nie, i co chcesz zmieni\u0107.
      Ode\u015Bl\u0119 wycen\u0119.
    </p>
  </div>

  <form id="f" novalidate>
    <label for="opis">
      Opisz to w 3\u20134 zdaniach
    </label>
    <textarea id="opis" name="opis"
      rows="4" maxlength="1500"></textarea>

    <label for="link">
      Obecna strona, Facebook, Instagram
    </label>
    <div class="rzad">
      <input id="link" name="link"
        type="text" inputmode="url"
        maxlength="400"
        placeholder="Wklej link">
      <label class="brak">
        <input id="brak" type="checkbox">
        Nie mam
      </label>
    </div>

    <div class="rzad">
      <div class="pole">
        <label for="tel">Numer telefonu</label>
        <input id="tel" name="tel" type="tel"
          maxlength="30" autocomplete="tel">
      </div>
      <div class="pole">
        <label for="email">albo e-mail</label>
        <input id="email" name="email"
          type="email" maxlength="120"
          autocomplete="email">
      </div>
    </div>
    <div class="rzad koniec">
      <button type="submit">
        Zapytaj o wycen\u0119
      </button>
      <p id="info" role="status"></p>
    </div>
    <input class="pulapka" name="_honey"
      tabindex="-1" autocomplete="off"
      aria-hidden="true">
  </form>

  <div class="po" id="po" tabindex="-1" hidden>
    <h2 id="poT"></h2>
    <p id="poO"></p>
    <button type="button" id="znowu">
      Napisz jeszcze raz
    </button>
  </div>
</main>\f:root {
  --tlo: #000;
  --tekst: #fff;
  --pole: #202020;
  --guzik: #fff;
  --guzik-t: #000;
}

:root.negatyw,
:root.poszlo {
  --tlo: #fff;
  --tekst: #000;
  --guzik: #000;
  --guzik-t: #fff;
}

body {
  background: var(--tlo);
  color: var(--tekst);
  font: 500 18px/1.4 Gabarito, sans-serif;
  overflow-x: hidden;
  transition: background .3s, color .3s;
}

form {
  display: grid;
  gap: 8px;
  align-content: start;
}

.rzad {
  display: flex;
  gap: 8px;
}

button {
  flex: none;
  border: 0;
  border-radius: 2px;
  background: var(--guzik);
  color: var(--guzik-t);
  font: 700 18px/1 Gabarito, sans-serif;
  padding: 17px 28px;
  cursor: pointer;
  transition: transform .15s;
}\f// Formularz: sprawdzenie i wysy\u0142ka
import { MAIL, WYSYLKA } from './adres.js';

const EMAIL = /^\\S+@\\S+\\.\\S+$/;

export function sprawdz({ opis, tel, email }) {
  if (!opis) {
    return [
      'opis',
      'Napisz, czego potrzebujesz.',
    ];
  }
  if (!tel && !email) {
    return ['tel', 'Podaj telefon albo e-mail.'];
  }
  if (tel && tel.replace(/\\D/g, '').length < 9) {
    return ['tel', 'Sprawd\u017A numer telefonu.'];
  }
  if (email && !EMAIL.test(email)) {
    return ['email', 'Sprawd\u017A adres e-mail.'];
  }
  return null;
}

export function tresc(dane) {
  return [
    dane.opis,
    \`Obecna strona: \${dane.link || 'brak'}\`,
    \`Telefon: \${dane.tel || 'nie podano'}\`,
    \`E-mail: \${dane.email || 'nie podano'}\`,
  ].join('\\n\\n');
}

export function mailto(dane) {
  const temat = 'Zapytanie o stron\u0119';
  const body = encodeURIComponent(tresc(dane));
  const subject = encodeURIComponent(temat);
  return \`mailto:\${MAIL}?subject=\${subject}\`
    + \`&body=\${body}\`;
}

export async function wyslij(dane) {
  const odp = await fetch(WYSYLKA, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      _subject: 'Zapytanie o stron\u0119',
      _template: 'table',
      Opis: dane.opis,
      'Obecna strona': dane.link || 'brak',
      Telefon: dane.tel || 'nie podano',
      ...(dane.email && { email: dane.email }),
    }),
    signal: AbortSignal.timeout(15000),
  });
  const wynik = await odp.json();
  const ok = String(wynik.success) !== 'false';
  if (!odp.ok || !ok) {
    throw new Error('Nie wys\u0142ano');
  }
}`});var C=$(()=>{S();var W=document.documentElement,b=document.getElementById("kod"),r=b.getContext("2d"),Z=2300,y={zwykly:"#ffffff",slowo:"#8f8f8f",tekst:"#c4c4c4"},d=[],c=16,p=1,L=0,w,T=!1,n=window.wejscie={pominiete:matchMedia("(prefers-reduced-motion: reduce)").matches};n.napisane=new Promise(e=>{w=e});n.dane=()=>({Z:d,S:c});n.zdejmij=()=>{T=!0,b.remove()};n.formularz=()=>{W.classList.remove("wejscie"),removeEventListener("pointerdown",n.pomin),removeEventListener("keydown",n.pomin)};n.pomin=()=>{n.pominiete=!0,w(),n.zdejmij(),n.formularz()};function E(){let e=innerWidth,t=innerHeight,i=e<761;p=Math.min(2,devicePixelRatio||1),b.width=e*p,b.height=t*p;let a=i?12:Math.max(24,e*.022),m=A.split("\f").map(s=>s.split(`
`)),o=51;r.font='500 100px "Martian Mono", monospace';let z=r.measureText("m").width/100,g=i?1:e<1100?2:3,x=(e-2*a)/g;c=Math.min(i?13:17,x/(o*z));let v=z*c,j=c*1.6;r.font=`500 ${c}px "Martian Mono", monospace`,r.textBaseline="top";for(let s=0;s<g;s++){let k=d.length;m[s].slice(0,Math.floor((t-2*a)/j)).forEach((l,I)=>{let M=Array(l.length).fill(y.zwykly);for(let[f,u]of[[/\b(import|export|async|await|from|const|let|function|return|throw|new|if)\b|<\/?[a-z0-9]+|\/?>|^\s*[a-z-]+(?=:)/g,y.slowo],[/'[^']*'|"[^"]*"|`[^`]*`|\/\/.*/g,y.tekst]])for(let h of l.matchAll(f))M.fill(u,h.index,h.index+h[0].length);[...l].forEach((f,u)=>{f!==" "&&d.push({ch:f,x:a+s*x+u*v,y:a+I*j,k:M[u],cw:v,n:s})})});for(let l=k;l<d.length;l++)d[l].r=(l-k)/(d.length-k)}L=performance.now(),requestAnimationFrame(O)}function O(e){if(T)return;let t=Math.min(1,Math.max(0,e-L)/Z),i=t*.45+.55*t*t,a=[],m="";r.setTransform(p,0,0,p,0,0),r.clearRect(0,0,innerWidth,innerHeight);for(let o of d)o.r<=i&&(o.k!==m&&(r.fillStyle=m=o.k),r.fillText(o.ch,o.x,o.y),a[o.n]=o);if(t<1){r.fillStyle="#fff";for(let o of a)o&&r.fillRect(o.x+o.cw*1.15,o.y-c*.1,o.cw*.8,c*1.2)}else setTimeout(w,250);t<1&&requestAnimationFrame(O)}n.pominiete?n.pomin():(addEventListener("pointerdown",n.pomin),addEventListener("keydown",n.pomin),document.getElementById("pomin").onclick=n.pomin,Promise.race([document.fonts.load('500 16px "Martian Mono"',"a\u0119\u0142\u2013"),new Promise(e=>setTimeout(e,800))]).then(E,E))});C();})();
