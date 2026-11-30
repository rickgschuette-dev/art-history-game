const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let s=fs.readFileSync(dir+'nr04-westminster-mockup.html','utf8');
const swaps=[
 ['NR Card 04</span><strong>A Gothic Palace for Parliament','NR Card 05</span><strong>A Palace by the Sea'],
 ['The Palace of Westminster in the Neoclassical and Romantic period','The Royal Pavilion in the Neoclassical and Romantic period'],
 ['1840–1870','1815–1823'],
 ['Palace of Westminster; 1815–1823 C.E.; London, England; Charles Barry and Augustus Welby Northmore Pugin','Royal Pavilion (Nash’s remodeling); 1815–1823 C.E.; Brighton, England; John Nash'],
 ['<strong>Gothic Revival</strong><br>A movement in which artists and architects drew inspiration from medieval Gothic styles.','<strong>Minaret</strong> <em>(MIN-uh-ret)</em><br>A tall tower associated with a mosque, sometimes used for the call to prayer.'],
 ['<strong>Perpendicular Gothic</strong><br>A late medieval English Gothic style known for strong vertical lines and large windows divided by stone bars.','<strong>Onion dome</strong><br>A dome that curves outward and narrows to a point at the top.'],
 ['<strong>Pinnacle</strong><br>A small, pointed ornament that rises above a building.','<strong>Latticework</strong><br>An open pattern formed by crossing strips or bars.'],
 ['A &nbsp; The large pointed window','A &nbsp; The central onion dome'],
 ['B &nbsp; The pinnacles','B &nbsp; The slender towers'],
 ['C &nbsp; The rows of tall windows','C &nbsp; The scalloped arches'],
 ['A NEW PALACE IN AN OLD STYLE','A ROYAL RETREAT IN BRIGHTON'],
 ['A Medieval Style Reimagined','A Seaside Palace with Global Influences'],
 ['Stone architecture. The Palace of Westminster stands beside the River Thames in London, England.','Architecture. The Royal Pavilion stands in Brighton, England.'],
 ['The Palace of Westminster was rebuilt beside the River Thames in London, England.','The Royal Pavilion was remodeled in Brighton, on England’s south coast.'],
 ['Map showing London, England.','Map showing Brighton, England.'],
 ['left:88%','left:58%']
];
for(const [a,b] of swaps){if(!s.includes(a))throw Error('Missing: '+a);s=s.replaceAll(a,b)}
const story=/<p>The Palace of Westminster is home to the United Kingdom’s Parliament.*?<\/p><p>Barry planned the new palace as a whole.*?<\/p><p>The palace’s rebuilding was completed in 1870.*?<\/p><h3 class="closing-heading">Be An Art Historian<\/h3><p>.*?<\/p>/s;
if(!story.test(s))throw Error('Story missing');
const paragraphs=[
 'The Royal Pavilion began as a seaside retreat for the Prince of Wales, who later became King George IV. Architect John Nash transformed and enlarged the earlier building between 1815 and 1823.',
 'Nash drew on Indian architecture for the exterior, combining onion domes, slender towers, and patterned arches. Some of the towers resemble minarets, a form associated with mosques; at the Pavilion, some minaret-like features serve as chimneys.',
 'The royal residence was designed for entertaining and display. Its interiors also included designs inspired by Chinese art. The two detail photographs show the exterior’s patterned arches and towers from closer viewpoints.'
];
const closing='Review the Puerta de San Esteban at the Great Mosque of Córdoba, where arches shape an entrance. What impression might the Royal Pavilion’s domes, towers, and arches create for a visitor?';
s=s.replace(story,'<p>'+paragraphs.join('</p><p>')+'</p><h3 class="closing-heading">Be An Art Historian</h3><p>Review <a href="https://arthistorygame.netlify.app/#/card/EM-21" title="Open EM Card 21">the Puerta de San Esteban at the Great Mosque of Córdoba</a>, where arches shape an entrance. What impression might the Royal Pavilion’s domes, towers, and arches create for a visitor?</p>');
const b64=i=>fs.readFileSync('_incoming/nr05-user-'+i+'.jpg').toString('base64');
const main=/<img class="main" src="data:image\/jpeg;base64,[^"]+" alt="[^"]*">/;
if(!main.test(s))throw Error('Main missing');
s=s.replace(main,()=>'<img class="main" src="data:image/jpeg;base64,'+b64(0)+'" alt="The Royal Pavilion seen from the garden, with a large rounded dome, smaller domes, slender towers, and patterned arches.">');
const details=/<div class="details">.*?<\/div><\/div><div class="workspace">/s;
if(!details.test(s))throw Error('Details missing');
s=s.replace(details,()=>'<div class="details"><figure><img src="data:image/jpeg;base64,'+b64(1)+'" alt="A closer view of scalloped arches and lattice patterns outside the Royal Pavilion."><figcaption>Detail 1: arches and latticework.</figcaption></figure><figure><img src="data:image/jpeg;base64,'+b64(2)+'" alt="An upward view of two minaret-like towers on the Royal Pavilion."><figcaption>Detail 2: two minaret-like towers.</figcaption></figure></div></div><div class="workspace">');
const map=fs.readFileSync('_incoming/nr-map-build/NR-05.svg').toString('base64');
s=s.replace(/<img src="data:image\/svg\+xml;base64,[^"]+" alt="Map showing Brighton, England\.">/,()=>'<img src="data:image/svg+xml;base64,'+map+'" alt="Map showing Brighton, England.">');
s=s.replace('[[25,35,36,60],[7,95,12,42],[41,92,42,63]]','[[39,63,15,65],[35,40,20,63],[35,64,69,94]]');
s=s.replace('if(x<z[0]||x>z[1]||y<z[2]||y>z[3])return;','if(active===1? !((x>=35&&x<=40||x>=63&&x<=67)&&y>=20&&y<=63) : (x<z[0]||x>z[1]||y<z[2]||y>z[3]))return;');
s=s.replace('<span>Neoclassical/Romantic, circa 1750 C.E. – 1870 C.E. &nbsp; · &nbsp; Neoclassical/Romantic progress: 0 / 30 works examined</span>','<div class="period-progress"><span class="period-date">Neoclassical/Romantic, circa 1750 C.E. – 1870 C.E.</span><span>Progress: 0 / 30 works examined</span></div>');
s=s.replace('</style>','\n#ba-two .card-heading{display:flex;flex-direction:column;align-items:flex-start;gap:.2rem}#ba-two .period-progress{display:flex;flex-direction:column;align-items:flex-end;gap:.3rem;font-size:clamp(.85rem,1.1vw,1rem)}#ba-two .period-date{white-space:nowrap}@media(max-width:650px){#ba-two .period-progress{align-items:flex-start;margin-top:.5rem;font-size:clamp(.65rem,2.7vw,.85rem)}}\n</style>');
s=s.replace('</style>','\n#ba-two .tomb>strong{display:block;margin-top:1.1rem;font:500 1.15rem/1.45 Georgia,serif}\n</style>');
const out=dir+'nr05-royal-pavilion-mockup.html';fs.writeFileSync(out,s);fs.writeFileSync('_incoming/nr05-review-current.html',s);
const folder='NR Cards/NR-05';fs.mkdirSync(folder,{recursive:true});['main.jpg','detail-1.jpg','detail-2.jpg'].forEach((name,i)=>fs.copyFileSync('_incoming/nr05-user-'+i+'.jpg',folder+'/'+name));fs.copyFileSync('_incoming/nr-map-build/NR-05.svg',folder+'/map.svg');fs.writeFileSync(folder+'/draft-mockup.html',s);
const names=['Brighton royal pavilion Qmin.jpg','Brighton - Royal Pavilion 1823 John Nash - View SSW.jpg','Brighton - Royal Pavilion 1815-1832 John Nash - View WNW.jpg'];
const data={id:'NR-05',status:'draft',kind:'Architecture',title:'A Palace by the Sea',work:'Royal Pavilion (Nash’s remodeling)',date:'1815–1823 C.E.',location:'Brighton, England',artist:'John Nash',scene:'A seaside palace in Brighton has rounded domes, slender towers, and richly patterned arches.',context:[{term:'Minaret',pron:'MIN-uh-ret',def:'A tall tower associated with a mosque, sometimes used for the call to prayer.'},{term:'Onion dome',def:'A dome that curves outward and narrows to a point at the top.'},{term:'Latticework',def:'An open pattern formed by crossing strips or bars.'}],clues:[{id:'dome',label:'The central onion dome',zones:[{x0:39,x1:63,y0:15,y1:65}]},{id:'towers',label:'The slender towers',zones:[{x0:35,x1:40,y0:20,y1:63},{x0:63,x1:67,y0:20,y1:63}]},{id:'arches',label:'The scalloped arches',zones:[{x0:35,x1:64,y0:69,y1:94}]}],story:{subhead:'A royal retreat in Brighton',title:'A Seaside Palace with Global Influences',text:paragraphs,closing,closingRefs:[{link:'the Puerta de San Esteban at the Great Mosque of Córdoba',id:'EM-21'}]},images:names.map((name,i)=>({file:['main.jpg','detail-1.jpg','detail-2.jpg'][i],source:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name).replace(/%20/g,'_'),author:i?'Txllxt TxllxT':'Qmin',license:i?'CC BY-SA 4.0':'CC BY-SA 3.0',licenseUrl:i?'https://creativecommons.org/licenses/by-sa/4.0/':'https://creativecommons.org/licenses/by-sa/3.0/',changes:'Resized.'})),origin:{points:[{label:'Brighton',sub:'Royal Pavilion',lat:50.8220,lon:-0.1372}],map:'map.svg',text:'The Royal Pavilion was remodeled in Brighton, on England’s south coast.'},sources:['https://brightonmuseums.org.uk/visit/royal-pavilion-garden/our-history/','https://historicengland.org.uk/listing/the-list/list-entry/1380680?section=official-list-entry','https://www.metmuseum.org/fr/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-one/the-mosque']};data.images[1].caption='Detail 1: arches and latticework.';data.images[2].caption='Detail 2: two minaret-like towers.';delete data.scene;fs.writeFileSync(folder+'/card.json',JSON.stringify(data,null,2));
console.log('NR-05 draft saved:',Buffer.byteLength(s),'bytes');
