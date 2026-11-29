const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'nr01-pantheon-mockup.html','utf8');
const swaps=[
 ['NR Card 01 &nbsp; A Temple Front in Paris','NR Card 02 &nbsp; A Gateway to Berlin'],
 ['A large stone building in Paris has a columned entrance and a dome.','A monumental stone gateway in Berlin has columns, open passages, and a sculpture on top.'],
 ['The Panthéon (Church of Sainte-Geneviève); 1757–1790 C.E.; Paris, France; Jacques-Germain Soufflot','Brandenburg Gate; 1788–1791 C.E.; Berlin, Germany; Carl Gotthard Langhans'],
 ['The Panthéon in the Neoclassical and Romantic period','The Brandenburg Gate in the Neoclassical and Romantic period'],
 ['1757–1790','1788–1791'],
 ['<strong>Neoclassicism</strong><br>An artistic movement inspired by the art and ideas of ancient Greece and Rome.','<strong>Quadriga</strong> <em>(KWOD-rih-guh)</em><br>A chariot drawn by four horses side by side.'],
 ['<strong>Corinthian order</strong><br>A classical style of architecture whose columns have capitals decorated with acanthus leaves.','<strong>Doric order</strong><br>A classical architectural style known for columns with simple capitals.'],
 ['<strong>Greek cross plan</strong><br>A building plan shaped like a cross with four arms of equal length.','<strong>Triglyph</strong> <em>(TRY-glif)</em><br>A decorative block with vertical grooves in a Doric frieze.'],
 ['A &nbsp; What do you notice about the entrance columns?','A &nbsp; What do you notice about the columns?'],
 ['B &nbsp; How do the columns around the dome relate to those at the entrance?','B &nbsp; How are the passages arranged across the gate?'],
 ['C &nbsp; How do the stone walls compare with the entrance?','C &nbsp; What do you notice about the sculpture above the gate?'],
 ['A CHURCH THAT BECAME A MONUMENT','A GATEWAY THROUGH HISTORY'],
 ['A Temple for Paris','An Ancient Idea, a New Gateway'],
 ['Stone architecture. The Panthéon stands in Paris, France.','Sandstone architecture. The Brandenburg Gate stands in Berlin, Germany.'],
 ['The Panthéon was built on the Montagne Sainte-Geneviève in Paris, where it still stands.','The Brandenburg Gate was built in Berlin, Germany, where it still stands.'],
 ['← Back to Index','← Previous card'],
 ['left:20%','left:33%']
];
for(const [a,b] of swaps){if(!s.includes(a))throw Error('Missing: '+a);s=s.replaceAll(a,b)}
const story=/<p>In 1744, King Louis XV fell seriously ill.*?<\/p><p>Soufflot drew on ancient Greek and Roman architecture.*?<\/p><p>In 1791, during the French Revolution.*?<\/p><h3 class="closing-heading">Be An Art Historian<\/h3><p>.*?<\/p>/s;
if(!story.test(s))throw Error('Story not found');
s=s.replace(story,'<p>King Frederick William II of Prussia commissioned the Brandenburg Gate as a monumental entrance to Berlin. Carl Gotthard Langhans designed it, drawing inspiration from the gateway to the Acropolis in Athens. Construction took place from 1788 to 1791.</p><p>In 1793, a chariot sculpture designed by Johann Gottfried Schadow was placed above the gate. Napoleon’s forces took it to Paris in 1806; it returned to Berlin in 1814. The detail photograph shows the chariot from another side of the monument.</p><p>The gate has taken on new meanings over time. During the division of Berlin, it stood beside the Berlin Wall. After the wall opened in 1989, it became a symbol of German reunification.</p><h3 class="closing-heading">Be An Art Historian</h3><p>Review <a href="https://arthistorygame.netlify.app/#/card/NR-01" title="Open NR Card 01">Soufflot’s Panthéon</a>, a Paris monument begun before the Brandenburg Gate. How do the architects use columns, and what differences do you notice in the purposes of the two structures?</p>');
const b64=i=>fs.readFileSync('_incoming/nr02-preview-'+i+'.jpg').toString('base64');
const main=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!main.test(s))throw Error('Main missing');
s=s.replace(main,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="The Brandenburg Gate viewed from the west, with columns, open passages, and a chariot above.">`);
const details=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!details.test(s))throw Error('Details missing');
s=s.replace(details,()=>`<div class="details"><figure><img src="data:image/jpeg;base64,${b64(1)}" alt="A closer view of the four-horse chariot from the other side of the gate."><figcaption>Detail: another view of the chariot sculpture.</figcaption></figure><figure><img src="data:image/jpeg;base64,${b64(2)}" alt="A close, upward view through the gate and between its columns."><figcaption>Detail: the columns and passages, viewed from below.</figcaption></figure></div></div><div class="workspace">`);
const map=fs.readFileSync('_incoming/nr-map-build/NR-02.svg').toString('base64');
s=s.replace(/<img src="data:image\/svg\+xml;base64,[^"]+" alt="Map showing Paris, France\.\">/,()=>`<img src="data:image/svg+xml;base64,${map}" alt="Map showing Berlin, Germany.">`);
s=s.replace('[[7,46,31,86],[45,67,26,52],[46,86,52,86]]','[[15,85,50,85],[20,82,50,85],[40,60,10,33]]');
const out=dir+'nr02-brandenburg-mockup.html';fs.writeFileSync(out,s);console.log('NR-02 preview:',Buffer.byteLength(s),'bytes');
