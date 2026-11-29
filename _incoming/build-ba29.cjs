const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba28-mockup.html','utf8');
const pairs=[
['28 &nbsp; A Vision in Marble','29 &nbsp; A Church That Curves'],
['SCULPTURE','ARCHITECTURE'],
['Ecstasy of Saint Teresa; 1647–1652 C.E.; Cornaro Chapel, Santa Maria della Vittoria, Rome; Gian Lorenzo Bernini','San Carlo alle Quattro Fontane; begun 1638 C.E.; Rome, Italy; Francesco Borromini'],
['<strong>Sculpture in the round</strong><br>A three-dimensional sculpture that is freestanding rather than attached to a flat background.','<strong>Concave</strong><br>Curving inward, like the inside of a bowl.'],
['<strong>Undercutting</strong><br>A carving technique that removes material beneath projecting forms, creating depth and shadow.','<strong>Convex</strong><br>Curving outward, like the outside of a bowl.'],
['<strong>Theatricality</strong><br>The use of dramatic effects, like those of a stage, to engage a viewer.','<strong>Cloister</strong><br>A covered walkway around a courtyard, often part of a monastery or convent.'],
['A &nbsp; Teresa’s expression','A &nbsp; The inward-curving sections'],
['B &nbsp; The carved drapery','B &nbsp; The outward-curving center'],
['C &nbsp; The angel','C &nbsp; The central statue'],
['A VISION STAGED IN STONE','ARCHITECTURE IN MOTION'],
['A Spiritual Experience in Marble','Curves in Stone'],
['Marble sculpture in the Cornaro Chapel, Rome.','Church and cloister. Rome, Italy.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>Bernini created this sculpture.*?<\/p><p>Teresa’s expression.*?<\/p>/s;
if(!story.test(s))throw Error('Missing story');
s=s.replace(story,'<p>Francesco Borromini designed this small church and adjoining convent for the Trinitarian religious order in Rome. Work on the church began in 1638, and it was consecrated in 1646. The front was built later and remained unfinished when Borromini died in 1667.</p><p>Its front moves inward and outward in a sequence of concave and convex curves, creating a sense of motion in stone. The detail of the cloister shows another part of the complex: a small courtyard surrounded by covered walkways.</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba29-small-'+i+'.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Missing main');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="The undulating front of San Carlo alle Quattro Fontane, with columns and statues.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Missing details');
s=s.replace(dr,()=>`<div class="details"><figure><img src="data:image/jpeg;base64,${b64(1)}" alt="A closer view of the church front with statues between columns."><figcaption>Detail: statues and columns on the church front.</figcaption></figure><figure><img src="data:image/jpeg;base64,${b64(2)}" alt="A black-and-white view through an arch into the cloister courtyard."><figcaption>Detail: the cloister courtyard and covered walkways.</figcaption></figure></div></div><div class="workspace">`);
fs.writeFileSync(dir+'ba29-mockup.html',s);
