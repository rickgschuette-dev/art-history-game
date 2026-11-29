const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba24-mockup.html','utf8');
const pairs=[
['24 &nbsp; A Journey to the Island of Love','25 &nbsp; A Moment at Breakfast'],
['Pilgrimage to the Isle of Cythera; 1717 C.E.; Musée du Louvre, Paris; Jean-Antoine Watteau','The Breakfast (Le Déjeuner); 1739 C.E.; Musée du Louvre, Paris; François Boucher'],
['<strong>Fête galante</strong> <em>(fet gah-LAHNT)</em><br>A type of painting showing elegantly dressed people enjoying leisure in a park or garden.','<strong>Genre painting</strong><br>A painting that depicts scenes from everyday life.'],
['<strong>Pastoral</strong><br>In art, an idealized image of country life or a peaceful landscape.','<strong>Rocaille</strong> <em>(roh-KYE)</em><br>Curving, often asymmetrical ornament inspired by shells and other natural forms.'],
['<strong>Rococo</strong> <em>(roh-KOH-koh)</em><br>An eighteenth-century style often associated with light colors, graceful forms, and themes of pleasure.','<strong>Chinoiserie</strong> <em>(sheen-wah-zuh-REE)</em><br>A European decorative style inspired by interpretations of Chinese art and design.'],
['A &nbsp; The couples','A &nbsp; The coffee pot'],
['B &nbsp; The winged figures','B &nbsp; The child and doll'],
['C &nbsp; The statue at the right','C &nbsp; The curved furniture'],
['AN ISLAND OF LOVE','A PRIVATE MOMENT'],
['A Journey to Cythera','Breakfast in a Rococo Interior'],
['Oil on canvas. Musée du Louvre, Paris.','Oil on canvas. Musée du Louvre, Paris.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>Watteau presented this painting.*?<\/p><p>Cythera was associated with Venus.*?<\/p>/s;
if(!story.test(s))throw Error('Missing story');
s=s.replace(story,'<p>François Boucher painted this scene of a household taking breakfast in 1739. The people gather in a richly furnished room, while a child plays nearby. Art historians have interpreted the painting as a genre scene rather than a certain portrait of Boucher’s own family.</p><p>The curved furniture and delicate details evoke the fashionable Rococo interior. Small decorative objects also reflect the period’s interest in Asian art and design. Coffee, served from the pot, was a fashionable imported drink in eighteenth-century France.</p>');
const main=fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba25-small.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Missing main');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${main}" alt="A cropped view of a household at breakfast, with a coffee pot and a child holding a doll.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Missing details');
s=s.replace(dr,'<div class="details"><figure><img class="repeat-main" alt="The same cropped view of the breakfast scene."><figcaption>Detail: the same supplied view of the breakfast scene.</figcaption></figure></div></div><div class="workspace">');
s=s.replace('root.querySelector(".banner-art").src=src;', 'root.querySelector(".banner-art").src=src; root.querySelector(".repeat-main").src=src;');
fs.writeFileSync(dir+'ba25-mockup.html',s);
