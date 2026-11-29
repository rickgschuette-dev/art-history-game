const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba26-mockup.html','utf8');
const pairs=[
['26 &nbsp; A Room of Silver and Light','27 &nbsp; A Church Built from a Vow'],
['ARCHITECTURE AND INTERIOR DECORATION','ARCHITECTURE'],
['Hall of Mirrors, Amalienburg; 1734–1739 C.E.; Nymphenburg Park, Munich, Germany; François de Cuvilliés the Elder and collaborators','Karlskirche (Church of St. Charles Borromeo); 1716–1737 C.E.; Vienna, Austria; Johann Bernhard Fischer von Erlach and Joseph Emanuel Fischer von Erlach'],
['<strong>Rocaille</strong> <em>(roh-KYE)</em><br>Curving, often asymmetrical ornament inspired by shells and other natural forms.','<strong>Votive</strong> <em>(VOH-tiv)</em><br>Made or offered in fulfillment of a religious vow.'],
['<strong>Stucco</strong><br>A plaster-like material that can be shaped into architectural decoration.','<strong>Triumphal column</strong><br>A tall freestanding monument that commemorates a person, event, or achievement.'],
['<strong>Window reveal</strong><br>The visible side of a wall between its surface and a recessed window frame.','<strong>Lantern</strong><br>A small structure at the top of a dome or tower, often with openings that admit light.'],
['A &nbsp; The tall mirrors','A &nbsp; The twin columns'],
['B &nbsp; The silvered decoration','B &nbsp; The entrance porch'],
['C &nbsp; The chandelier','C &nbsp; The dome and lantern'],
['A ROCOCO PAVILION','A VOW AFTER THE PLAGUE'],
['A Room That Reflects the Garden','A Church for Saint Charles'],
['Architecture and decoration. Nymphenburg Park, Munich.','Architecture. Vienna, Austria.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>Amalienburg was built as a hunting lodge.*?<\/p><p>In the circular Hall of Mirrors.*?<\/p>/s;
if(!story.test(s))throw Error('Missing story');
s=s.replace(story,'<p>During a plague in Vienna in 1713, Emperor Charles VI vowed to build a church dedicated to Saint Charles Borromeo if the epidemic ended. Johann Bernhard Fischer von Erlach designed Karlskirche; after his death, his son Joseph Emanuel continued the work. The church was consecrated in 1737.</p><p>The entrance combines a classical temple-like porch with a dome and two monumental columns. Spiraling bands of carved scenes on the columns tell stories from the life of Saint Charles Borromeo. The columns recall ancient Roman monuments such as Trajan’s Column.</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba27-small-'+i+'.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Missing main');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="Karlskirche in Vienna, with a green dome, a columned porch, and two tall freestanding columns.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Missing details');
s=s.replace(dr,()=>`<div class="details"><figure><img class="karl-detail" src="data:image/jpeg;base64,${b64(1)}" alt="One column of Karlskirche with a spiraling band of carved figures and a small structure at its top."><figcaption>Detail: a column with carved scenes and its lantern.</figcaption></figure><figure><img class="repeat-detail" alt="One column of Karlskirche with a spiraling band of carved figures and a small structure at its top."><figcaption>Detail 2: the same supplied view of the column.</figcaption></figure></div></div><div class="workspace">`);
s=s.replace('root.querySelector(".banner-art").src=src;', 'root.querySelector(".banner-art").src=src; root.querySelector(".repeat-detail").src=root.querySelector(".karl-detail").src;');
fs.writeFileSync(dir+'ba27-mockup.html',s);
