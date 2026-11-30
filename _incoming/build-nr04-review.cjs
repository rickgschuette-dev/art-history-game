const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'nr03-altes-museum-mockup.html','utf8');
const swaps=[
 ['NR Card 03 &nbsp; A Museum for the Public','NR Card 04 &nbsp; A Gothic Palace for Parliament'],
 ['The Altes Museum in the Neoclassical and Romantic period','The Palace of Westminster in the Neoclassical and Romantic period'],
 ['1825–1830','1840–1870'],
 ['Altes Museum; 1840–1870 C.E.; Berlin, Germany; Karl Friedrich Schinkel','Palace of Westminster; 1840–1870 C.E.; London, England; Charles Barry and Augustus Welby Northmore Pugin'],
 ['<strong>Coffered ceiling</strong><br>A ceiling divided into a pattern of recessed panels.','<strong>Gothic Revival</strong><br>A movement in which artists and architects drew inspiration from medieval Gothic styles.'],
 ['<strong>Rotunda</strong><br>A circular room or building, often covered by a dome.','<strong>Perpendicular Gothic</strong><br>A late medieval English Gothic style known for strong vertical lines and large windows divided by stone bars.'],
 ['<strong>Ionic order</strong><br>A classical architectural style whose columns have capitals with spiral-shaped ornaments.','<strong>Pinnacle</strong><br>A small, pointed ornament that rises above a building.'],
 ['A &nbsp; The colonnade','A &nbsp; The large pointed window'],
 ['B &nbsp; The broad staircase','B &nbsp; The pinnacles'],
 ['C &nbsp; The sculptures beside the staircase','C &nbsp; The rows of tall windows'],
 ['A HOME FOR ANCIENT ART','A NEW PALACE IN AN OLD STYLE'],
 ['An Ancient Design for a New Museum','A Medieval Style Reimagined'],
 ['Architecture. The Altes Museum stands in Berlin, Germany.','Stone architecture. The Palace of Westminster stands beside the River Thames in London, England.'],
 ['The Altes Museum was built in Berlin, Germany, where it still stands.','The Palace of Westminster was rebuilt beside the River Thames in London, England.'],
 ['Map showing Berlin, Germany.','Map showing London, England.'],
 ['left:65%','left:88%']
];
for(const [a,b] of swaps){if(!s.includes(a))throw Error('Missing: '+a);s=s.replaceAll(a,b)}
const story=/<p>King Frederick William III of Prussia commissioned a museum.*?<\/p><p>Schinkel looked to ancient Greek and Roman architecture.*?<\/p><p>Inside, a circular room called a rotunda.*?<\/p><h3 class="closing-heading">Be An Art Historian<\/h3><p>.*?<\/p>/s;
if(!story.test(s))throw Error('Story missing');
const paragraphs=[
 'The Palace of Westminster is home to the United Kingdom’s Parliament. After fire destroyed much of the old palace in 1834, a competition called for a new building in a Gothic or Elizabethan style. Charles Barry won the competition, and construction began in 1840.',
 'Barry planned the new palace as a whole. Augustus Welby Northmore Pugin contributed designs for its Gothic architectural details and interiors. They drew on medieval English architecture, including the style called Perpendicular Gothic.',
 'The palace’s rebuilding was completed in 1870. The wide-angle detail photograph shows Victoria Tower and a closer view of the stonework. In front of the palace stands a bronze statue of King Richard I on horseback, made by Carlo Marochetti.'
];
const closing='Review Notre-Dame de Paris, a medieval Gothic cathedral. Why might Parliament have chosen a medieval-inspired style for its new building?';
s=s.replace(story,'<p>'+paragraphs.join('</p><p>')+'</p><h3 class="closing-heading">Be An Art Historian</h3><p>Review <a href="https://arthistorygame.netlify.app/#/card/LM-08" title="Open LM Card 08">Notre-Dame de Paris</a>, a medieval Gothic cathedral. Why might Parliament have chosen a medieval-inspired style for its new building?</p>');
const b64=i=>fs.readFileSync('_incoming/nr04-user-'+i+'.jpg').toString('base64');
const main=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!main.test(s))throw Error('Main missing');
s=s.replace(main,()=>'<img class="main" src="data:image/jpeg;base64,'+b64(0)+'" alt="The Palace of Westminster seen across a street, with towers, a large pointed window, and a statue of a rider in front.">');
const details=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!details.test(s))throw Error('Details missing');
s=s.replace(details,()=>'<div class="details"><figure><img src="data:image/jpeg;base64,'+b64(1)+'" alt="A wide-angle upward view of Victoria Tower and nearby windows at the Palace of Westminster."><figcaption>Detail: Victoria Tower and the palace stonework, photographed with a wide-angle lens.</figcaption></figure></div></div><div class="workspace">');
const map=fs.readFileSync('_incoming/nr-map-build/NR-04.svg').toString('base64');
s=s.replace(/<img src="data:image\/svg\+xml;base64,[^"]+" alt="Map showing London, England\.\">/,()=>'<img src="data:image/svg+xml;base64,'+map+'" alt="Map showing London, England.">');
s=s.replace('[[12,86,41,69],[33,69,67,80],[33,39,51,68]]','[[25,35,36,60],[7,95,12,42],[41,92,42,63]]');
s=s.replace('if(active===2? !((x>=33&&x<=39||x>=62&&x<=69)&&y>=51&&y<=68) : (x<z[0]||x>z[1]||y<z[2]||y>z[3]))return;','if(x<z[0]||x>z[1]||y<z[2]||y>z[3])return;');
s=s.replace('<strong>NR Card 04 &nbsp; A Gothic Palace for Parliament</strong>','<div class="card-heading"><span class="card-sequence">NR Card 04</span><strong>A Gothic Palace for Parliament</strong></div>');
s=s.replace('</style>','\n#ba-two .card-heading{display:flex;flex:1 1 60%;flex-wrap:wrap;align-items:baseline;gap:.6rem}#ba-two .bar>span{flex:1 1 40%;text-align:right}#ba-two .card-sequence{font:700 .9rem Arial,sans-serif;color:#625e57;white-space:nowrap}#ba-two .details figure:only-child{grid-column:1 / -1;width:65%} @media(max-width:650px){#ba-two .bar>span{text-align:left}#ba-two .details figure:only-child{width:100%}}\n</style>');
const out=dir+'nr04-westminster-mockup.html';fs.writeFileSync(out,s);fs.writeFileSync('_incoming/nr04-review-current.html',s);
const folder='NR Cards/NR-04';fs.mkdirSync(folder,{recursive:true});fs.copyFileSync('_incoming/nr04-user-0.jpg',folder+'/main.jpg');fs.copyFileSync('_incoming/nr04-user-1.jpg',folder+'/detail-1.jpg');fs.copyFileSync('_incoming/nr-map-build/NR-04.svg',folder+'/map.svg');fs.writeFileSync(folder+'/draft-mockup.html',s);
const names=['London - Old Palace Yard - Palace of Westminster 1840-70 by Gothic Revival Architects Sir Charles Barry & Augustus Welby Northmore Pugin - Equestrian Statue of King Richard I of England 1856 by Baron Carlo Marochetti.jpg','London - Old Palace Yard - Abingdon Street - Fisheye panorama of Palace of Westminster 1840-70 & Victoria Tower 1860 by Gothic Revival Architects Sir Charles Barry & Augustus Welby Northmore Pugin 07.jpg'];
const data={id:'NR-04',status:'approved',kind:'Architecture',title:'A Gothic Palace for Parliament',work:'Palace of Westminster',date:'1840–1870 C.E.',location:'London, England',artist:'Charles Barry and Augustus Welby Northmore Pugin',scene:'A long building in London has tall windows, towers, and pointed stone details.',context:[{term:'Gothic Revival',def:'A movement in which artists and architects drew inspiration from medieval Gothic styles.'},{term:'Perpendicular Gothic',def:'A late medieval English Gothic style known for strong vertical lines and large windows divided by stone bars.'},{term:'Pinnacle',def:'A small, pointed ornament that rises above a building.'}],clues:[{id:'window',label:'The large pointed window',zones:[{x0:25,x1:35,y0:36,y1:60}]},{id:'pinnacles',label:'The pinnacles',zones:[{x0:7,x1:95,y0:12,y1:42}]},{id:'windows',label:'The rows of tall windows',zones:[{x0:41,x1:92,y0:42,y1:63}]}],story:{subhead:'A new palace in an old style',title:'A Medieval Style Reimagined',text:paragraphs,closing,closingRefs:[{link:'Notre-Dame de Paris',id:'LM-08'}]},images:names.map((name,i)=>({file:i?'detail-1.jpg':'main.jpg',source:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name).replace(/%20/g,'_'),author:'Txllxt TxllxT',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized.'})),origin:{points:[{label:'London',sub:'Palace of Westminster',lat:51.4995,lon:-0.1248}],map:'map.svg',text:'The Palace of Westminster was rebuilt beside the River Thames in London, England.'},sources:['https://www.parliament.uk/about/living-heritage/building/palace/architecture/palacestructure/the-architects/','https://www.parliament.uk/about/living-heritage/building/palace/architecture/key-dates-fire1834-to-present/','https://www.parliament.uk/about/living-heritage/building/palace/architecture/palacestructure/rebuilding-palace/']};delete data.scene;fs.writeFileSync(folder+'/card.json',JSON.stringify(data,null,2));
console.log('NR-04 draft saved:',Buffer.byteLength(s),'bytes');
