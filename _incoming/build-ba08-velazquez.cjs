const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'ba30-mockup.html','utf8');
const pairs=[
['30 &nbsp; A Mystery in Arcadia','08 &nbsp; A Story Beyond the Kitchen'],
['Et in Arcadia Ego (The Arcadian Shepherds); about 1638 C.E.; Musée du Louvre, Paris; Nicolas Poussin','Christ in the House of Martha and Mary; probably 1618 C.E.; National Gallery, London; Diego Velázquez'],
['<strong>Linear</strong><br>An approach to art that emphasizes clear outlines and defined forms.','<strong>Bodegón</strong> <em>(boh-deh-GOHN)</em><br>A Spanish painting of a kitchen, tavern, or other everyday setting.'],
['<strong>Painterly</strong><br>An approach to painting that emphasizes the effects of brushwork, color, and changing edges.','<strong>Anachronism</strong> <em>(uh-NAK-ruh-niz-um)</em><br>Something shown in a time period where it does not historically belong.'],
['<strong>Arcadian landscape</strong><br>An idealized scene of peaceful country life, inspired by the ancient literary idea of Arcadia.','<strong>Narrative painting</strong><br>A painting that represents a story or an event.'],
['A &nbsp; The inscription on the tomb','A &nbsp; The two women'],
['B &nbsp; The shepherds’ gestures','B &nbsp; The scene in the background'],
['C &nbsp; The standing woman','C &nbsp; The fish on the table'],
['A LANDSCAPE AND A RIDDLE','A KITCHEN AND A BIBLICAL STORY'],
['Even in Arcadia','Two Scenes, One Painting'],
['Oil on canvas. Musée du Louvre, Paris.','Oil on canvas. National Gallery, London.'],
['<a href="#index">Back to card list</a>','<a href="#next">Next card →</a>']
];
for(const [a,b] of pairs){if(!s.includes(a))throw Error('Missing: '+a);s=s.replace(a,b)}
const story=/<p>Poussin shows shepherds gathered around a tomb.*?<\/p><p>The incomplete phrase invites interpretation.*?<\/p>/s;
if(!story.test(s))throw Error('Story missing');
s=s.replace(story,'<p>Velázquez painted this kitchen scene early in his career in Seville. The women and the carefully observed food and utensils belong to a type of Spanish painting called a bodegón.</p><p>In the smaller scene at the back, Jesus visits the sisters Martha and Mary. Velázquez brings the ancient biblical story together with a kitchen familiar to people of his own time. This mixing of different times can be called anachronism. The background scene has been interpreted as a view through an opening, a mirror, or a painting on the wall. How it relates to the women in the kitchen remains open to interpretation.</p>');
const b64=i=>fs.readFileSync('C:/GitHub Active Projects/art-history-game/_incoming/ba08-velazquez-small-'+i+'.jpg').toString('base64');
const mr=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!mr.test(s))throw Error('Main missing');
s=s.replace(mr,()=>`<img class="main" src="data:image/jpeg;base64,${b64(0)}" alt="Two women work in a kitchen beside fish and utensils, with a smaller biblical scene behind them.">`);
const dr=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!dr.test(s))throw Error('Details missing');
s=s.replace(dr,()=>`<div class="details"><figure><img src="data:image/jpeg;base64,${b64(1)}" alt="A closer view of the two women’s faces."><figcaption>Detail: the two women in the kitchen.</figcaption></figure><figure><img src="data:image/jpeg;base64,${b64(2)}" alt="A close view of silvery fish on a dark dish."><figcaption>Detail: fish on the kitchen table.</figcaption></figure></div></div><div class="workspace">`);
fs.writeFileSync(dir+'ba08-velazquez-mockup.html',s);
