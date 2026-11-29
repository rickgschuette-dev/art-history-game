const fs=require('fs');
const p='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/ba30-mockup.html';
let s=fs.readFileSync(p,'utf8');
const pairs=[
['<strong>Classicism</strong><br>An approach to art inspired by the art and ideals of ancient Greece and Rome.','<strong>Linear and painterly</strong><br>A linear approach emphasizes clear outlines and defined forms. A painterly approach emphasizes the effects of brushwork, color, and changing edges.'],
['The balanced arrangement of the figures and their classical clothing reflect Poussin’s interest in the art of ancient Greece and Rome.','The balanced arrangement and clearly defined figures reflect Poussin’s interest in the art of ancient Greece and Rome. His linear approach can be compared with the more visibly painterly brushwork in Hals’s The Laughing Cavalier.']
];for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing text');s=s.replace(a,b)}fs.writeFileSync(p,s);
