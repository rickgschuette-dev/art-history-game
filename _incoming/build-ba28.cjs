const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba27-mockup.html','utf8');
const pairs=[
['27 &nbsp; A Church Built from a Vow','28 &nbsp; A Vision in Marble'],
['ARCHITECTURE','SCULPTURE'],
['Karlskirche (Church of St. Charles Borromeo); 1716–1737 C.E.; Vienna, Austria; Johann Bernhard Fischer von Erlach and Joseph Emanuel Fischer von Erlach','Ecstasy of Saint Teresa; 1647–1652 C.E.; Cornaro Chapel, Santa Maria della Vittoria, Rome; Gian Lorenzo Bernini'],
['<strong>Votive</strong> <em>(VOH-tiv)</em><br>Made or offered in fulfillment of a religious vow.','<strong>Sculpture in the round</strong><br>A three-dimensional sculpture that is freestanding rather than attached to a flat background.'],
['<strong>Triumphal column</strong><br>A tall freestanding monument that commemorates a person, event, or achievement.','<strong>Drapery</strong><br>Cloth and the folds it forms as represented in art.'],
['<strong>Lantern</strong><br>A small structure at the top of a dome or tower, often with openings that admit light.','<strong>Theatricality</strong><br>The use of dramatic effects, like those of a stage, to engage a viewer.'],
['A &nbsp; The twin columns','A &nbsp; Teresa’s expression'],
['B &nbsp; The entrance porch','B &nbsp; The carved drapery'],
['C &nbsp; The dome and lantern','C &nbsp; The angel'],
['A VOW AFTER THE PLAGUE','A VISION STAGED IN STONE'],
['A Church for Saint Charles','A Spiritual Experience in Marble'],
['Architecture. Vienna, Austria.','Marble sculpture in the Cornaro Chapel, Rome.']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing '+a);s=s.replace(a,b)}
const story=/<p>During a plague in Vienna in 1713.*?<\/p><p>The entrance combines a classical.*?<\/p>/s;
if(!story.test(s))throw Error('Missing story');
s=s.replace(story,'<p>Bernini created this sculpture for the Cornaro Chapel in Rome. It represents a spiritual experience described by Saint Teresa of Ávila, in which an angel pierced her heart with a fiery arrow of divine love.</p><p>Teresa’s expression and the deeply carved folds of her robe convey the intensity of the moment. Behind the figures, golden rays and light from a concealed window help turn the chapel into a dramatic setting that brings sculpture and architecture together.</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba28-small-'+i+'.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Missing main');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="A marble angel stands beside Saint Teresa, who reclines in deeply folded robes before golden rays.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Missing details');
s=s.replace(dr,()=>`<div class="details"><figure><img class="teresa-detail" src="data:image/jpeg;base64,${b64(1)}" alt="Close view of Saint Teresa’s face and the folds of her carved robe."><figcaption>Detail: Teresa’s expression and carved drapery.</figcaption></figure><figure><img class="repeat-detail" alt="Close view of Saint Teresa’s face and the folds of her carved robe."><figcaption>Detail 2: the same supplied view of Teresa.</figcaption></figure></div></div><div class="workspace">`);
s=s.replace('root.querySelector(".repeat-detail").src=root.querySelector(".karl-detail").src;','root.querySelector(".repeat-detail").src=root.querySelector(".teresa-detail").src;');
fs.writeFileSync(dir+'ba28-mockup.html',s);
