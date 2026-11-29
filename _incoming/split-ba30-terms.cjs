const fs=require('fs');
const p='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/ba30-mockup.html';
let s=fs.readFileSync(p,'utf8');
const pairs=[
['<strong>Linear and painterly</strong><br>A linear approach emphasizes clear outlines and defined forms. A painterly approach emphasizes the effects of brushwork, color, and changing edges.','<strong>Linear</strong><br>An approach to art that emphasizes clear outlines and defined forms.'],
['<strong>Memento mori</strong> <em>(muh-MEN-toh MOR-ee)</em><br>An image or object that reminds viewers of death and the passing of life.','<strong>Painterly</strong><br>An approach to painting that emphasizes the effects of brushwork, color, and changing edges.'],
['His linear approach can be compared with the more visibly painterly brushwork in Hals’s The Laughing Cavalier.','Poussin’s linear approach gives the figures clear outlines and defined forms. Compare it with the more painterly brushwork in Hals’s The Laughing Cavalier, where visible strokes help suggest fabric and texture.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing text: '+a.slice(0,60));s=s.replace(a,b)}fs.writeFileSync(p,s);
