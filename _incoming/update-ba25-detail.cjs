const fs=require('fs');
const p='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/ba25-mockup.html';
let s=fs.readFileSync(p,'utf8');
const b64=fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba25-detail-small.jpg').toString('base64');
const old='<figure><img class="repeat-main" alt="The same cropped view of the breakfast scene."><figcaption>Detail: the same supplied view of the breakfast scene.</figcaption></figure>';
if(!s.includes(old))throw Error('Old detail missing');
s=s.replace(old,()=>`<figure><img src="data:image/jpeg;base64,${b64}" alt="A close view of figures gathered around the breakfast table and coffee pot."><figcaption>Detail: the breakfast table and figures.</figcaption></figure>`);
const script='root.querySelector(".repeat-main").src=src;';if(!s.includes(script))throw Error('Old script missing');s=s.replace(script,'');fs.writeFileSync(p,s);
