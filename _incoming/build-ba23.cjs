const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba22-mockup.html','utf8');
const pairs=[
['22 &nbsp; A Ceiling Opens to the Heavens','23 &nbsp; A Hall of Reflections'],
['CEILING FRESCO','ARCHITECTURE'],
['The Triumph of Divine Providence; 1632–1639 C.E.; Palazzo Barberini, Rome; Pietro da Cortona','Hall of Mirrors; 1678–1684 C.E.; Palace of Versailles, France; Jules Hardouin-Mansart, architect; Charles Le Brun, ceiling decoration'],
['<strong>Illusionism</strong><br>The use of artistic techniques to create the appearance of real space, depth, or objects.','<strong>Gallery</strong><br>A long room or passage, often used for display or ceremonial gatherings.'],
['<strong>Foreshortening</strong><br>A way of depicting a figure or object at an angle so it appears to extend toward or away from the viewer.','<strong>Barrel vault</strong><br>A ceiling or roof formed by a continuous curved arch.'],
['<strong>Di sotto in sù</strong> <em>(dee SOHT-toh in soo)</em><br>A way of painting figures and objects as if seen from below, often making a ceiling appear to open into the sky.','<strong>Arcade</strong><br>A series of arches supported by columns or piers.'],
['A &nbsp; The three bees','A &nbsp; The arched mirrors'],
['B &nbsp; The painted architectural frame','B &nbsp; The painted ceiling'],
['C &nbsp; The figures among the clouds','C &nbsp; The chandeliers'],
['POWER ON THE CEILING','A ROYAL GALLERY'],
['An Open Sky Above the Palace','Reflections of Royal Power'],
['Ceiling fresco. Palazzo Barberini, Rome.','Hall of Mirrors. Palace of Versailles, France.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>Pietro da Cortona painted this vast ceiling.*?<\/p><p>The three bees are the Barberini family emblem.*?<\/p>/s;
if(!story.test(s))throw Error('Missing story');
s=s.replace(story,'<p>Built for Louis XIV between 1678 and 1684, the Hall of Mirrors was designed by architect Jules Hardouin-Mansart. Charles Le Brun’s ceiling paintings celebrate the king and his reign.</p><p>Seventeen mirrored arches face the windows overlooking the gardens. Their 357 mirror panels reflected light and displayed the achievements of French mirror makers. The detail is from William Orpen’s later painting of the 1919 signing of the Treaty of Versailles, which took place in this hall.</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba23-small-'+i+'.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Missing main');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="The Hall of Mirrors, with arched mirrors, chandeliers and a painted vaulted ceiling.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Missing details');
s=s.replace(dr,()=>`<div class="details"><figure><img class="orpen-detail" src="data:image/jpeg;base64,${b64(1)}" alt="Painted view of three mirrored arches in the Hall of Mirrors."><figcaption>Detail of William Orpen’s painting of the 1919 peace signing, showing the hall’s mirrored arches.</figcaption></figure><figure><img class="repeat-detail" alt="Painted view of three mirrored arches in the Hall of Mirrors."><figcaption>Detail 2: the same supplied view from Orpen’s painting.</figcaption></figure></div></div><div class="workspace">`);
s=s.replace('root.querySelector(".repeat-detail").src=root.querySelector(".cortona-detail").src;','root.querySelector(".repeat-detail").src=root.querySelector(".orpen-detail").src;');
fs.writeFileSync(dir+'ba23-mockup.html',s);
