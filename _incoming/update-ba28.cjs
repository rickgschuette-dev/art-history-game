const fs=require('fs');
const root='C:/GitHub Active Projects/art-history-game/';
const p='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/ba28-mockup.html';
let s=fs.readFileSync(p,'utf8');
const pairs=[
['<strong>Drapery</strong><br>Cloth and the folds it forms as represented in art.','<strong>Undercutting</strong><br>A carving technique that removes material beneath projecting forms, creating depth and shadow.'],
['Teresa’s expression and the deeply carved folds of her robe convey the intensity of the moment.','Teresa’s expression and the deeply carved folds of her robe convey the intensity of the moment. Bernini used undercutting to make the folds project and cast deep shadows.'],
['<img class="repeat-detail" alt="Close view of Saint Teresa’s face and the folds of her carved robe."><figcaption>Detail 2: the same supplied view of Teresa.</figcaption>',`<img src="data:image/jpeg;base64,${fs.readFileSync(root+'_incoming/ba28-detail2.jpg').toString('base64')}" alt="The angel’s hand holding an arrow."><figcaption>Detail: the angel’s hand and arrow.</figcaption>`],
['root.querySelector(".repeat-detail").src=root.querySelector(".teresa-detail").src;','']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a.slice(0,70));s=s.replace(a,()=>b)}fs.writeFileSync(p,s);
const notes=root+'VOCABULARY-FOR-LATER-DECKS.md';let n=fs.readFileSync(notes,'utf8');const line='- **Drapery:** Do not use again in Words to Know; it has been covered across the decks.\n- **Fresco:** Do not use again in Words to Know; it has been covered across the decks.\n';if(!n.includes('**Drapery:** Do not use')){n=n.replace('The ongoing vocabulary review',line+'\nThe ongoing vocabulary review');fs.writeFileSync(notes,n)}
