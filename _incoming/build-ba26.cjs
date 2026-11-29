const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba25-mockup.html','utf8');
const pairs=[
['25 &nbsp; A Moment at Breakfast','26 &nbsp; A Room of Silver and Light'],
['OIL PAINTING','ARCHITECTURE AND INTERIOR DECORATION'],
['The Breakfast (Le Déjeuner); 1739 C.E.; Musée du Louvre, Paris; François Boucher','Hall of Mirrors, Amalienburg; 1734–1739 C.E.; Nymphenburg Park, Munich, Germany; François de Cuvilliés the Elder and collaborators'],
['<strong>Genre painting</strong><br>A painting that depicts scenes from everyday life.','<strong>Pavilion</strong><br>A relatively small building or structure, often built for leisure or a special purpose.'],
['<strong>Rocaille</strong> <em>(roh-KYE)</em><br>Curving, often asymmetrical ornament inspired by shells and other natural forms.','<strong>Stucco</strong><br>A plaster-like material that can be shaped into architectural decoration.'],
['<strong>Chinoiserie</strong> <em>(sheen-wah-zuh-REE)</em><br>A European decorative style inspired by interpretations of Chinese art and design.','<strong>Relief</strong><br>Sculpted decoration that projects from a background surface.'],
['A &nbsp; The coffee pot','A &nbsp; The tall mirrors'],
['B &nbsp; The child and doll','B &nbsp; The silvered decoration'],
['C &nbsp; The curved furniture','C &nbsp; The chandelier'],
['A PRIVATE MOMENT','A ROCOCO PAVILION'],
['Breakfast in a Rococo Interior','A Room That Reflects the Garden'],
['Oil on canvas. Musée du Louvre, Paris.','Architecture and decoration. Nymphenburg Park, Munich.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>François Boucher painted this scene.*?<\/p><p>The curved furniture and delicate details.*?<\/p>/s;
if(!story.test(s))throw Error('Missing story');
s=s.replace(story,'<p>Amalienburg was built as a hunting lodge in Nymphenburg Park for Maria Amalia and Charles Albert of Bavaria. François de Cuvilliés designed its architecture and decoration, working with craftspeople including stucco artist Johann Baptist Zimmermann.</p><p>In the circular Hall of Mirrors, tall mirrors reflect the windows, garden, and delicate silver-colored ornament. Branches, figures, and curling forms spread across pale blue walls and the ceiling. Together they create the light, playful effect associated with Rococo interiors. The second detail shows another interior in the pavilion.</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba26-small-'+i+'.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Missing main');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="Amalienburg’s Hall of Mirrors, with tall mirrors, pale blue walls, silver-colored ornament, and a chandelier.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Missing details');
s=s.replace(dr,()=>`<div class="details"><figure><img src="data:image/jpeg;base64,${b64(1)}" alt="Silver-colored figures, foliage and fish decorating the ceiling edge."><figcaption>Detail: figures and natural forms in the ceiling decoration.</figcaption></figure><figure><img src="data:image/jpeg;base64,${b64(2)}" alt="A glass chandelier and ornamental ceiling in another room at Amalienburg."><figcaption>Another interior at Amalienburg: chandelier and ceiling ornament.</figcaption></figure></div></div><div class="workspace">`);
fs.writeFileSync(dir+'ba26-mockup.html',s);
