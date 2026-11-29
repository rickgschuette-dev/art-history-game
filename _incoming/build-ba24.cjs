const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba23-mockup.html','utf8');
const pairs=[
['23 &nbsp; A Hall of Reflections','24 &nbsp; A Journey to the Island of Love'],
['ARCHITECTURE','OIL PAINTING'],
['Hall of Mirrors; 1678–1684 C.E.; Palace of Versailles, France; Jules Hardouin-Mansart, architect; Charles Le Brun, ceiling decoration','Pilgrimage to the Isle of Cythera; 1717 C.E.; Musée du Louvre, Paris; Jean-Antoine Watteau'],
['<strong>Gallery</strong><br>A long room or passage, often used for display or ceremonial gatherings.','<strong>Fête galante</strong> <em>(fet gah-LAHNT)</em><br>A type of painting showing elegantly dressed people enjoying leisure in a park or garden.'],
['<strong>Barrel vault</strong><br>A ceiling or roof formed by a continuous curved arch.','<strong>Pastoral</strong><br>In art, an idealized image of country life or a peaceful landscape.'],
['<strong>Arcade</strong><br>A series of arches supported by columns or piers.','<strong>Rococo</strong> <em>(roh-KOH-koh)</em><br>An eighteenth-century style often associated with light colors, graceful forms, and themes of pleasure.'],
['A &nbsp; The arched mirrors','A &nbsp; The couples'],
['B &nbsp; The painted ceiling','B &nbsp; The winged figures'],
['C &nbsp; The chandeliers','C &nbsp; The statue at the right'],
['A ROYAL GALLERY','AN ISLAND OF LOVE'],
['Reflections of Royal Power','A Journey to Cythera'],
['Hall of Mirrors. Palace of Versailles, France.','Oil on canvas. Musée du Louvre, Paris.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>Built for Louis XIV between 1678 and 1684.*?<\/p><p>Seventeen mirrored arches.*?<\/p>/s;
if(!story.test(s))throw Error('Missing story');
s=s.replace(story,'<p>Watteau presented this painting to the French Royal Academy in 1717. The Academy recognized the subject with a new category, fête galante, for scenes of elegantly dressed people at leisure. Watteau became an important early artist of the Rococo style.</p><p>Cythera was associated with Venus, the goddess of love, whose flower-covered statue appears at the right. Winged figures accompany the couples in the landscape. The painting leaves room for interpretation: are the travelers arriving on the island or preparing to leave?</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba24-small-'+i+'.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Missing main');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="Elegantly dressed couples gather on a wooded hillside beside water, with winged figures and a statue among the trees.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Missing details');
s=s.replace(dr,()=>`<div class="details"><figure><img src="data:image/jpeg;base64,${b64(1)}" alt="Two couples on a hillside; one man helps a seated woman rise."><figcaption>Detail: couples on the hillside.</figcaption></figure><figure><img src="data:image/jpeg;base64,${b64(2)}" alt="A couple with walking staffs and small winged figures."><figcaption>Detail: a couple and winged figures.</figcaption></figure></div></div><div class="workspace">`);
fs.writeFileSync(dir+'ba24-mockup.html',s);
