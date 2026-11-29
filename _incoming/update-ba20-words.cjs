const fs=require('fs');
const path='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/ba20-mockup.html';
let s=fs.readFileSync(path,'utf8');
const pairs=[
['<strong>Civic guard</strong><br>A group of citizens organized to help protect their city.','<strong>Composition</strong><br>The arrangement of elements in a work of art.'],
['<strong>Chiaroscuro</strong> <em>(kee-ar-uh-SKYOOR-oh)</em><br>The use of light and shadow to create a sense of form and depth.','<strong>Impasto</strong> <em>(im-PAH-stoh)</em><br>Paint applied thickly enough to create a textured surface.'],
['The girl served as the company’s symbolic mascot; the chicken’s claws at her waist refer to the guardsmen’s emblem.','The girl served as the company’s symbolic mascot; the chicken’s claws at her waist refer to the guardsmen’s emblem. Rembrandt also used impasto, building up paint to create texture and catch light.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing text: '+a);s=s.replace(a,b)}
fs.writeFileSync(path,s);
