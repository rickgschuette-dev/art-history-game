const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba29-mockup.html','utf8');
const pairs=[
['29 &nbsp; A Church That Curves','30 &nbsp; A Mystery in Arcadia'],
['ARCHITECTURE','OIL PAINTING'],
['San Carlo alle Quattro Fontane; begun 1638 C.E.; Rome, Italy; Francesco Borromini','Et in Arcadia Ego (The Arcadian Shepherds); about 1638 C.E.; Musée du Louvre, Paris; Nicolas Poussin'],
['<strong>Concave</strong><br>Curving inward, like the inside of a bowl.','<strong>Classicism</strong><br>An approach to art inspired by the art and ideals of ancient Greece and Rome.'],
['<strong>Convex</strong><br>Curving outward, like the outside of a bowl.','<strong>Memento mori</strong> <em>(muh-MEN-toh MOR-ee)</em><br>An image or object that reminds viewers of death and the passing of life.'],
['<strong>Cloister</strong><br>A covered walkway around a courtyard, often part of a monastery or convent.','<strong>Arcadian landscape</strong><br>An idealized scene of peaceful country life, inspired by the ancient literary idea of Arcadia.'],
['A &nbsp; The inward-curving sections','A &nbsp; The inscription on the tomb'],
['B &nbsp; The outward-curving center','B &nbsp; The shepherds’ gestures'],
['C &nbsp; The central statue','C &nbsp; The standing woman'],
['ARCHITECTURE IN MOTION','A LANDSCAPE AND A RIDDLE'],
['Curves in Stone','Even in Arcadia'],
['Church and cloister. Rome, Italy.','Oil on canvas. Musée du Louvre, Paris.'],
['<a href="#next">Next card →</a>','<a href="#index">Back to card list</a>']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>Francesco Borromini designed this small church.*?<\/p><p>Its front moves inward.*?<\/p>/s;
if(!story.test(s))throw Error('Missing story');
s=s.replace(story,'<p>Poussin shows shepherds gathered around a tomb in Arcadia, an imagined land of peaceful country life. Their gestures draw attention to the Latin inscription: “Et in Arcadia ego,” literally “And in Arcadia I.”</p><p>The incomplete phrase invites interpretation. One common reading imagines Death speaking: even in an idyllic place, life ends. The balanced arrangement of the figures and their classical clothing reflect Poussin’s interest in the art of ancient Greece and Rome.</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba30-small-'+i+(i===2?'.png':'.jpg')).toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Missing main');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="Three shepherds and a woman gather around an inscribed tomb in an idealized landscape.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Missing details');
s=s.replace(dr,()=>`<div class="details"><figure><img src="data:image/jpeg;base64,${b64(1)}" alt="Shepherds point toward the inscription on the tomb."><figcaption>Detail: the shepherds and the inscription.</figcaption></figure><figure><img src="data:image/png;base64,${b64(2)}" alt="Circular crop of the standing woman’s face."><figcaption>Detail: the standing woman’s face.</figcaption></figure></div></div><div class="workspace">`);
fs.writeFileSync(dir+'ba30-mockup.html',s);
