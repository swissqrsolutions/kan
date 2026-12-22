// Plain German reading story: content/deutsch/p*.md -> site/deutsch/index.html (run before tools/build.mjs)
import fs from 'node:fs';
import { marked } from 'marked';
const dir = 'content/deutsch/';
const src = fs.readdirSync(dir).filter(f => /^p\d+\.md$/.test(f)).sort().map(f => fs.readFileSync(dir + f, 'utf8')).join('\n');
const ch = src.split(/^## /m).slice(1).map(c => { const i = c.indexOf('\n'); return { t: c.slice(0, i).trim(), b: marked.parse(c.slice(i)) }; });
const T = 'Das Haus, das wieder sprach';
fs.mkdirSync('site/deutsch', { recursive: true });
fs.writeFileSync('site/deutsch/index.html', `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${T}</title>
<style>
:root{--bg:#f7f2ea;--ink:#231f1a;--mut:#6d645a;--line:#e3d9ca;--acc:#a8431f;--accink:#fff;color-scheme:light}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#15120e;--ink:#ece4d8;--mut:#a89d8f;--line:#332d25;--acc:#e08a5b;--accink:#1a120c;color-scheme:dark}}
:root[data-theme=dark]{--bg:#15120e;--ink:#ece4d8;--mut:#a89d8f;--line:#332d25;--acc:#e08a5b;--accink:#1a120c;color-scheme:dark}
body{margin:0;background:var(--bg);color:var(--ink);font:var(--fs,20px)/1.7 Georgia,'Noto Serif',serif}
main{max-width:34em;margin:0 auto;padding:20px 20px 60px}
.bar{display:flex;gap:8px;align-items:center;font:600 15px system-ui,sans-serif}
.bar a{color:var(--acc);margin-right:auto;padding:10px 0;text-decoration:none}
button,select{font:600 16px system-ui,sans-serif;min-height:46px;padding:8px 14px;border-radius:12px;border:1px solid var(--line);background:transparent;color:var(--acc);cursor:pointer}
select{width:100%;margin:14px 0 0;color:var(--ink);background:var(--bg)}
h1{font-size:1.5em;line-height:1.25;margin:22px 0 0}h2{font-size:1.25em;line-height:1.3;margin:26px 0 12px}
p{margin:0 0 .85em;hyphens:auto;overflow-wrap:break-word}
.nav{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:30px}
.nav .n{background:var(--acc);color:var(--accink);border-color:var(--acc)}button:disabled{opacity:.35}
</style></head><body><main>
<div class="bar"><a href="../kannada/index.html">◀ Lessons</a><button id="m" aria-label="Schrift kleiner">A−</button><button id="p" aria-label="Schrift grösser">A+</button></div>
<h1>${T}</h1>
<select id="s" aria-label="Kapitel">${ch.map((c, i) => `<option value="${i}">${i + 1}. ${c.t}</option>`).join('')}</select>
${ch.map((c, i) => `<article id="c${i}"${i ? ' hidden' : ''}><h2>${i + 1}. ${c.t}</h2>${c.b}</article>`).join('\n')}
<div class="nav"><button id="b">◀ Zurück</button><button id="n" class="n">Weiter ▶</button></div>
</main><script>
(()=>{const $=i=>document.getElementById(i),N=${ch.length},g=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch{return d}},w=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const t=g('theme',null);if(t)document.documentElement.dataset.theme=t;
let fs=g('de:fs',20),c=Math.min(g('de:ch',0),N-1);const f=()=>{document.body.style.setProperty('--fs',fs+'px');w('de:fs',fs)};
const show=(i,top)=>{c=Math.max(0,Math.min(N-1,i));for(let k=0;k<N;k++)$('c'+k).hidden=k!==c;$('s').value=c;$('b').disabled=!c;$('n').disabled=c===N-1;w('de:ch',c);if(top)scrollTo(0,0)};
$('m').onclick=()=>{fs=Math.max(15,fs-1);f()};$('p').onclick=()=>{fs=Math.min(30,fs+1);f()};
$('b').onclick=()=>show(c-1,1);$('n').onclick=()=>show(c+1,1);$('s').onchange=e=>show(+e.target.value,1);f();show(c)})();
</script></body></html>`);
console.log(ch.length, 'chapters');
