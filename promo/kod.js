(()=>{var N=(t,e,i)=>()=>{if(i)throw i[0];try{return t&&(e=t(t=0)),e}catch(a){throw i=[a],a}};var P=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(i){throw e=0,i}};var A,E=N(()=>{A=`<main>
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

    <label for="kontakt">
      E-mail albo telefon
    </label>
    <div class="rzad">
      <input id="kontakt" name="kontakt"
        type="text" maxlength="120"
        autocomplete="email">
      <button type="submit">
        Zapytaj o wycen\u0119
      </button>
    </div>
    <input class="pulapka" name="_honey"
      tabindex="-1" autocomplete="off"
      aria-hidden="true">
    <p id="info" role="status"></p>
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
export const MAIL = 'burekb2b@gmail.com';

// puste = otwiera program pocztowy
export const WYSYLKA = '';

const EMAIL = /^\\S+@\\S+\\.\\S+$/;

export function sprawdz({ opis, kontakt }) {
  if (!opis) {
    return [
      'opis',
      'Napisz, czego potrzebujesz.',
    ];
  }
  const cyfry = kontakt.replace(/\\D/g, '');
  if (!EMAIL.test(kontakt) && cyfry.length < 9) {
    return [
      'kontakt',
      'Podaj e-mail albo telefon.',
    ];
  }
  return null;
}

export function tresc(dane) {
  return [
    dane.opis,
    \`Obecna strona: \${dane.link || 'brak'}\`,
    \`Kontakt: \${dane.kontakt}\`,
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
      ...dane,
    }),
  });
  const wynik = await odp.json();
  const ok = String(wynik.success) !== 'false';
  if (!odp.ok || !ok) {
    throw new Error('Nie wys\u0142ano');
  }
}`});var C=P(()=>{E();var W=document.documentElement,k=document.getElementById("kod"),r=k.getContext("2d"),Z=4200,h={zwykly:"#ffffff",slowo:"#8f8f8f",tekst:"#c4c4c4"},c=[],p=16,d=1,S=0,w,I=!1,n=window.wejscie={pominiete:matchMedia("(prefers-reduced-motion: reduce)").matches};n.napisane=new Promise(t=>{w=t});n.dane=()=>({Z:c,S:p});n.zdejmij=()=>{I=!0,k.remove()};n.formularz=()=>{W.classList.remove("wejscie"),removeEventListener("pointerdown",n.pomin),removeEventListener("keydown",n.pomin)};n.pomin=()=>{n.pominiete=!0,w(),n.zdejmij(),n.formularz()};function L(){let t=innerWidth,e=innerHeight,i=t<761;d=Math.min(2,devicePixelRatio||1),k.width=t*d,k.height=e*d;let a=i?12:Math.max(24,t*.022),f=A.split("\f").map(l=>l.split(`
`)),o=51;r.font='500 100px "Martian Mono", monospace';let z=r.measureText("m").width/100,x=i?1:t<1100?2:3,g=(t-2*a)/x;p=Math.min(i?13:17,g/(o*z));let j=z*p,v=p*1.6;r.font=`500 ${p}px "Martian Mono", monospace`,r.textBaseline="top";for(let l=0;l<x;l++){let y=c.length;f[l].slice(0,Math.floor((e-2*a)/v)).forEach((s,O)=>{let M=Array(s.length).fill(h.zwykly);for(let[m,u]of[[/\b(import|export|async|await|from|const|let|function|return|throw|new|if)\b|<\/?[a-z0-9]+|\/?>|^\s*[a-z-]+(?=:)/g,h.slowo],[/'[^']*'|"[^"]*"|`[^`]*`|\/\/.*/g,h.tekst]])for(let b of s.matchAll(m))M.fill(u,b.index,b.index+b[0].length);[...s].forEach((m,u)=>{m!==" "&&c.push({ch:m,x:a+l*g+u*j,y:a+O*v,k:M[u],cw:j,n:l})})});for(let s=y;s<c.length;s++)c[s].r=(s-y)/(c.length-y)}S=performance.now(),requestAnimationFrame(T)}function T(t){if(I)return;let e=Math.min(1,Math.max(0,t-S)/Z),i=e*.45+.55*e*e,a=[],f="";r.setTransform(d,0,0,d,0,0),r.clearRect(0,0,innerWidth,innerHeight);for(let o of c)o.r<=i&&(o.k!==f&&(r.fillStyle=f=o.k),r.fillText(o.ch,o.x,o.y),a[o.n]=o);if(e<1){r.fillStyle="#fff";for(let o of a)o&&r.fillRect(o.x+o.cw*1.15,o.y-p*.1,o.cw*.8,p*1.2)}else setTimeout(w,250);e<1&&requestAnimationFrame(T)}n.pominiete?n.pomin():(addEventListener("pointerdown",n.pomin),addEventListener("keydown",n.pomin),document.getElementById("pomin").onclick=n.pomin,Promise.race([document.fonts.load('500 16px "Martian Mono"',"a\u0119\u0142\u2013"),new Promise(t=>setTimeout(t,800))]).then(L,L))});C();})();
