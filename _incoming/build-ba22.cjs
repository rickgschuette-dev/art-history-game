const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba21-mockup.html','utf8');
const pairs=[
['21 &nbsp; A Baroque Abbey','22 &nbsp; A Ceiling Opens to the Heavens'],
['ARCHITECTURE','CEILING FRESCO'],
['Melk Abbey; begun 1702 C.E.; Melk, Austria; Jakob Prandtauer and collaborators','The Triumph of Divine Providence; 1632–1639 C.E.; Palazzo Barberini, Rome; Pietro da Cortona'],
['<strong>Façade</strong> <em>(fuh-SAHD)</em><br>The exterior face of a building, especially its principal front.','<strong>Fresco</strong> <em>(FRES-koh)</em><br>A painting technique in which pigments are applied to wet plaster.'],
['<strong>Pilaster</strong> <em>(pih-LAS-ter)</em><br>A shallow, column-like feature projecting from a wall.','<strong>Foreshortening</strong><br>A way of depicting a figure or object at an angle so it appears to extend toward or away from the viewer.'],
['<strong>Balustrade</strong> <em>(BAL-uh-strayd)</em><br>A railing made of a row of small supports topped by a horizontal rail.','<strong>Illusionism</strong><br>The use of artistic techniques to create the appearance of real space, depth, or objects.'],
['A &nbsp; The central entrance','A &nbsp; The three bees'],
['B &nbsp; The pilasters','B &nbsp; The painted architectural frame'],
['C &nbsp; The rooftop balustrade','C &nbsp; The figures among the clouds'],
['A MONASTERY REBUILT','POWER ON THE CEILING'],
['A Grand Baroque Abbey','An Open Sky Above the Palace'],
['Architecture. Melk, Austria.','Ceiling fresco. Palazzo Barberini, Rome.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>Melk Abbey is a Benedictine monastery.*?<\/p><p>In this courtyard façade.*?<\/p>/s;
if(!story.test(s))throw Error('Story missing');
s=s.replace(story,'<p>Pietro da Cortona painted this vast ceiling for the great hall of Palazzo Barberini in Rome. Completed in 1639, it celebrates Divine Providence and the power of the Barberini family, whose members included Pope Urban VIII.</p><p>The three bees are the Barberini family emblem. Figures, clouds and painted architecture appear to extend beyond the ceiling, creating an illusion of open space. The detail brings the central figure of Divine Providence and the surrounding figures closer to view.</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba22-'+i+'.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Main missing');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="The Palazzo Barberini ceiling with figures and clouds, three bees, and a painted architectural frame.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Details missing');
s=s.replace(dr,()=>`<div class="details"><figure><img class="cortona-detail" src="data:image/jpeg;base64,${b64(1)}" alt="Divine Providence surrounded by figures and clouds."><figcaption>Detail: Divine Providence and surrounding figures.</figcaption></figure><figure><img class="repeat-detail" alt="Divine Providence surrounded by figures and clouds."><figcaption>Detail 2: the same supplied view of Divine Providence.</figcaption></figure></div></div><div class="workspace">`);
s=s.replace('root.querySelectorAll(".repeat-main").forEach(img=>img.src=src);','root.querySelector(".repeat-detail").src=root.querySelector(".cortona-detail").src;');
fs.writeFileSync(dir+'ba22-mockup.html',s);
