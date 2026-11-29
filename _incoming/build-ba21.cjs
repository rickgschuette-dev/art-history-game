const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba20-mockup.html','utf8');
const pairs=[
['20 &nbsp; A Company on the Move','21 &nbsp; A Baroque Abbey'],
['OIL PAINTING','ARCHITECTURE'],
['The Night Watch; 1642 C.E.; Rijksmuseum, Amsterdam; Rembrandt van Rijn','Melk Abbey; begun 1702 C.E.; Melk, Austria; Jakob Prandtauer and collaborators'],
['<strong>Group portrait</strong><br>A work of art showing several people together.','<strong>Façade</strong> <em>(fuh-SAHD)</em><br>The exterior face of a building, especially its principal front.'],
['<strong>Composition</strong><br>The arrangement of elements in a work of art.','<strong>Pilaster</strong> <em>(pih-LAS-ter)</em><br>A shallow, column-like feature projecting from a wall.'],
['<strong>Impasto</strong> <em>(im-PAH-stoh)</em><br>Paint applied thickly enough to create a textured surface.','<strong>Balustrade</strong> <em>(BAL-uh-strayd)</em><br>A railing made of a row of small supports topped by a horizontal rail.'],
['A &nbsp; The captain’s outstretched hand','A &nbsp; The central entrance'],
['B &nbsp; The lieutenant in pale clothing','B &nbsp; The pilasters'],
['C &nbsp; The illuminated girl','C &nbsp; The rooftop balustrade'],
['A CIVIC GUARD IN ACTION','A MONASTERY REBUILT'],
['A Group Portrait in Motion','A Grand Baroque Abbey'],
['Oil on canvas. Rijksmuseum, Amsterdam.','Architecture. Melk, Austria.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>Rembrandt painted this group portrait.*?<\/p><p>Rather than arranging the guardsmen.*?<\/p>/s;
if(!story.test(s))throw Error('Missing story');
s=s.replace(story,'<p>Melk Abbey is a Benedictine monastery overlooking the Danube in Austria. In 1702 Abbot Berthold Dietmayr began a major rebuilding of the abbey and its church to plans by architect Jakob Prandtauer. Other artists and builders contributed to the grand Baroque complex.</p><p>In this courtyard façade, the central entrance is framed by tall pilasters and crowned by a triangular pediment. Repeated windows and a balustrade organize the long exterior, while sculpture and decorative details enrich its appearance.</p>');
const main=fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba21-main.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Missing main image');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${main}" alt="A yellow and white courtyard façade at Melk Abbey, with a central entrance, pilasters and rooftop balustrades.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Missing detail region');
s=s.replace(dr,'<div class="details"><figure><img class="repeat-main" alt="The Melk Abbey courtyard façade."><figcaption>Detail 1: the supplied photograph of the abbey façade.</figcaption></figure><figure><img class="repeat-main" alt="The Melk Abbey courtyard façade."><figcaption>Detail 2: the supplied photograph of the abbey façade.</figcaption></figure></div></div><div class="workspace">');
s=s.replace('root.querySelector(".banner-art").src=src;', 'root.querySelector(".banner-art").src=src; root.querySelectorAll(".repeat-main").forEach(img=>img.src=src);');
fs.writeFileSync(dir+'ba21-mockup.html',s);
