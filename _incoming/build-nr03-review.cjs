const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'nr02-brandenburg-mockup.html','utf8');
const swaps=[
 ['NR Card 02 &nbsp; A Gateway to Berlin','NR Card 03 &nbsp; A Museum for the Public'],
 ['A monumental stone gateway in Berlin has columns, open passages, and a sculpture on top.','A long, columned building in Berlin welcomes visitors up a broad flight of steps.'],
 ['The Brandenburg Gate in the Neoclassical and Romantic period','The Altes Museum in the Neoclassical and Romantic period'],
 ['1788–1791','1825–1830'],
 ['Brandenburg Gate; 1825–1830 C.E.; Berlin, Germany; Carl Gotthard Langhans','Altes Museum; 1825–1830 C.E.; Berlin, Germany; Karl Friedrich Schinkel'],
 ['<strong>Quadriga</strong> <em>(KWOD-rih-guh)</em><br>A chariot drawn by four horses side by side.','<strong>Coffered ceiling</strong><br>A ceiling divided into a pattern of recessed panels.'],
 ['<strong>Doric order</strong><br>A classical architectural style known for columns with simple capitals.','<strong>Rotunda</strong><br>A circular room or building, often covered by a dome.'],
 ['<strong>Triglyph</strong> <em>(TRY-glif)</em><br>A decorative block with vertical grooves in a Doric frieze.','<strong>Ionic order</strong><br>A classical architectural style whose columns have capitals with spiral-shaped ornaments.'],
 ['A &nbsp; What do you notice about the columns?','A &nbsp; How are the columns arranged across the building?'],
 ['B &nbsp; How are the passages arranged across the gate?','B &nbsp; How do the steps lead visitors toward the building?'],
 ['C &nbsp; What do you notice about the sculpture above the gate?','C &nbsp; What do you notice about the shape of the building behind the columns?'],
 ['A GATEWAY THROUGH HISTORY','A HOME FOR ANCIENT ART'],
 ['An Ancient Idea, a New Gateway','An Ancient Design for a New Museum'],
 ['Sandstone architecture. The Brandenburg Gate stands in Berlin, Germany.','Architecture. The Altes Museum stands in Berlin, Germany.'],
 ['The Brandenburg Gate was built in Berlin, Germany, where it still stands.','The Altes Museum was built in Berlin, Germany, where it still stands.'],
 ['left:33%','left:65%']
];
for(const [a,b] of swaps){if(!s.includes(a))throw Error('Missing: '+a);s=s.replaceAll(a,b)}
const story=/<p>King Frederick William II of Prussia commissioned the Brandenburg Gate.*?<\/p><p>In 1793, a chariot sculpture.*?<\/p><p>The gate has taken on new meanings.*?<\/p><h3 class="closing-heading">Be An Art Historian<\/h3><p>.*?<\/p>/s;
if(!story.test(s))throw Error('Story missing');
s=s.replace(story,'<p>King Frederick William III of Prussia commissioned a museum in Berlin to display art and antiquities. Designed by Karl Friedrich Schinkel, the building opened in 1830. It is now known as the Altes Museum, or Old Museum.</p><p>Schinkel looked to ancient Greek and Roman architecture for inspiration. A row of eighteen Ionic columns stretches across the front. Behind them, the first detail shows the recessed panels of a coffered ceiling above the portico.</p><p>Inside, a circular room called a rotunda rises beneath a dome. Inspired by the Pantheon in Rome, it was designed as a place to encounter ancient sculpture. The second detail shows part of this room and its coffered dome.</p><h3 class="closing-heading">Be An Art Historian</h3><p>Review <a href="https://arthistorygame.netlify.app/public/classical/CL-14-pantheon.html" title="Open Classical Primer Card 14" target="_blank" rel="noopener">the Pantheon in Rome</a>, built more than 1,600 years before the Altes Museum. What similarities do you notice between the two interior spaces, and how does each one make you feel?</p>');
const b64=i=>fs.readFileSync('_incoming/nr03-user-'+i+'.jpg').toString('base64');
const main=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!main.test(s))throw Error('Main missing');
s=s.replace(main,()=>'<img class="main" src="data:image/jpeg;base64,'+b64(0)+'" alt="Front view of the Altes Museum, with a long row of columns and a central staircase.">');
const details=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!details.test(s))throw Error('Details missing');
s=s.replace(details,()=>'<div class="details"><figure><img src="data:image/jpeg;base64,'+b64(1)+'" alt="The coffered ceiling of the museum portico, seen between the wall and columns."><figcaption>Detail 1: the ceiling above the portico.</figcaption></figure><figure><img src="data:image/jpeg;base64,'+b64(2)+'" alt="The circular rotunda with sculptures and part of its coffered dome."><figcaption>Detail 2: the museum’s rotunda.</figcaption></figure></div></div><div class="workspace">');
s=s.replace('[[15,85,50,85],[20,82,50,85],[40,60,10,33]]','[[12,86,41,69],[33,69,67,80],[20,80,33,69]]');
s=s.replace('</style>','\n#ba-two .closing-heading{font:700 1rem/1.4 Arial,sans-serif;color:#1c1e21;margin:1.1rem 0 .3rem}\n</style>');
const out=dir+'nr03-altes-museum-mockup.html';fs.writeFileSync(out,s);fs.writeFileSync('_incoming/nr03-review-current.html',s);console.log('NR-03 preview bytes:',Buffer.byteLength(s));
