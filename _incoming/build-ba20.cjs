const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba19-mockup.html','utf8');
const pairs=[
['19 &nbsp; A Canopy Above the Altar','20 &nbsp; A Company on the Move'],
['GILDED BRONZE','OIL PAINTING'],
['Baldacchino; 1624–1635 C.E.; St. Peter’s Basilica, Vatican City; Gian Lorenzo Bernini and collaborators','The Night Watch; 1642 C.E.; Rijksmuseum, Amsterdam; Rembrandt van Rijn'],
['<strong>Baldacchino</strong> <em>(bal-dah-KEE-noh)</em><br>A canopy placed over an altar or other important place.','<strong>Group portrait</strong><br>A work of art showing several people together.'],
['<strong>Solomonic column</strong><br>A column with a spiraling shaft.','<strong>Civic guard</strong><br>A group of citizens organized to help protect their city.'],
['<strong>Orb</strong><br>A sphere representing the world. In Christian art, an orb topped by a cross can symbolize the reach of Christianity throughout the world.','<strong>Chiaroscuro</strong> <em>(kee-ar-uh-SKYOOR-oh)</em><br>The use of light and shadow to create a sense of form and depth.'],
['A &nbsp; The twisted columns','A &nbsp; The captain’s outstretched hand'],
['B &nbsp; The canopy','B &nbsp; The lieutenant in pale clothing'],
['C &nbsp; The cross at the top','C &nbsp; The illuminated girl'],
['A MONUMENTAL CANOPY','A CIVIC GUARD IN ACTION'],
['A Canopy in Bronze','A Group Portrait in Motion'],
['Gilded bronze. St. Peter’s Basilica, Vatican City.','Oil on canvas. Rijksmuseum, Amsterdam.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing: '+a);s=s.replace(a,b)}
const story=/<p>Gian Lorenzo Bernini designed this monumental baldacchino.*?<\/p><p>Four spiraling bronze columns.*?<\/p>/s;
if(!story.test(s))throw Error('Story missing');
s=s.replace(story,'<p>Rembrandt painted this group portrait for an Amsterdam civic guard hall. Captain Frans Banninck Cocq, dressed in black with a red sash, gestures as he directs Lieutenant Willem van Ruytenburch to lead the company forward.</p><p>Rather than arranging the guardsmen in a still row, Rembrandt shows them gathering and moving. Light picks out the captain’s hand, the lieutenant’s pale costume, and a young girl in the background. The girl served as the company’s symbolic mascot; the chicken’s claws at her waist refer to the guardsmen’s emblem.</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba20-small-'+i+'.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('main missing');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="A company of civic guards gathers around two officers, with a young girl illuminated behind them.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('details missing');
s=s.replace(dr,()=>`<div class="details"><figure><img src="data:image/jpeg;base64,${b64(1)}" alt="The lieutenant’s pale costume and the captain’s outstretched hand."><figcaption>Detail: the lieutenant’s costume and the captain’s gesture.</figcaption></figure><figure><img src="data:image/jpeg;base64,${b64(2)}" alt="The illuminated young girl, with a chicken’s claws visible at her waist."><figcaption>Detail: the illuminated girl and the chicken at her waist.</figcaption></figure></div></div><div class="workspace">`);
fs.writeFileSync(dir+'ba20-mockup.html',s);
