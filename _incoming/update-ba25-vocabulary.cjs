const fs=require('fs');
const root='C:/GitHub Active Projects/art-history-game/';
const preview='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/ba25-mockup.html';
const old='<strong>Rocaille</strong> <em>(roh-KYE)</em><br>Curving, often asymmetrical ornament inspired by shells and other natural forms.';
const replacement='<strong>Decorative arts</strong><br>Objects designed for use and beauty, such as furniture, ceramics, and textiles.';
for(const p of [preview,root+'Baroque Cards/BA-25-Boucher-Breakfast-review.html']){let s=fs.readFileSync(p,'utf8');if(!s.includes(old))throw Error('Missing term in '+p);fs.writeFileSync(p,s.replace(old,replacement))}
const p=root+'content/cards.js';let s=fs.readFileSync(p,'utf8');
const a="{term:'Rocaille',pron:'roh-KYE',def:'Curving, often asymmetrical ornament inspired by shells and other natural forms.'}";
const b="{term:'Decorative arts',def:'Objects designed for use and beauty, such as furniture, ceramics, and textiles.'}";
if(!s.includes(a))throw Error('Missing card term');fs.writeFileSync(p,s.replace(a,b));
