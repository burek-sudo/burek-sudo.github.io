// linki, obrazy, id
const fs=require('fs'),P='aluart/';let bad=0;const H=fs.readdirSync(P).filter(f=>f.endsWith('.html')),T={};H.forEach(f=>T[f]=fs.readFileSync(P+f,'utf8'));
for(const f of H){const t=T[f],ids=[...t.matchAll(/ id="([^"]+)"/g)].map(x=>x[1]);const d=ids.filter((x,i)=>ids.indexOf(x)!==i);if(d.length){bad++;console.log(f,'podwojne id',d)}
 for(const m of t.matchAll(/(?:href|src|poster|data-duze)="([^"]+)"/g)){const u=m[1];if(/^(https?:|mailto:|tel:)/.test(u))continue;const [a,h]=u.split('#');const c=a||f;if(!fs.existsSync(P+c)){bad++;console.log(f,'brak',u)}else if(h&&T[c]&&!T[c].includes(` id="${h}"`)&&!(c==='realizacje.html'&&T[c].includes(`data-k="${h}"`))){bad++;console.log(f,'brak kotwicy',u)}}
 if(/\{[A-Za-z]+[^}]*\}/.test(t.replace(/<script[\s\S]*?<\/script>/g,'')))console.log(f,'klamry?');if((t.match(/<h1/g)||[]).length!==1)console.log(f,'h1')}
console.log('bledy',bad)
