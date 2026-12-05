// Place of Origin map maker for Case Files cards.
// One-time setup in an empty folder OUTSIDE the repo: npm install world-atlas@2 d3-geo@3 topojson-client@3
// then copy this file there and run: node make_origin_map.mjs config.json
// config.json: {"out":"RE-16.svg","points":[{"label":"Florence","sub":"Convent of San Marco","lat":43.7785,"lon":11.2591}],"region":false}
// Optional per point: "side":"left"|"right" for the label. "region":true draws a shaded circle for a region-only origin.
// Optional "inset":[lonW,latS,lonE,latN] sets the locator inset's area (default Europe [-11,20,46,64]); "seas":[[name,lat,lon],...] adds sea names.
// Copy the output SVG to public/maps/<card id>.svg.
import fs from 'fs';
import {geoMercator, geoPath, geoContains} from './d3-geo.mjs';
import {feature, mesh} from './topojson-client.mjs';
const cfg=JSON.parse(fs.readFileSync(process.argv[2]));
const land=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-50m.json'));
const ctry=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const land110=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'));
const L=feature(land,land.objects.land), B=mesh(ctry,ctry.objects.countries,(a,b)=>a!==b), L110=feature(land110,land110.objects.land);
const W=640,H=440, pts=cfg.points;
let lo0=Math.min(...pts.map(p=>p.lon)),lo1=Math.max(...pts.map(p=>p.lon)),la0=Math.min(...pts.map(p=>p.lat)),la1=Math.max(...pts.map(p=>p.lat));
const cLon=(lo0+lo1)/2,cLat=(la0+la1)/2,dLon=Math.max(7,(lo1-lo0)/2+3.5),dLat=Math.max(5,(la1-la0)/2+2.5);
const ring=(x0,y0,x1,y1)=>[[x0,y0],[x0,y1],[x1,y1],[x1,y0],[x0,y0]];
const box={type:'Feature',geometry:{type:'Polygon',coordinates:[ring(cLon-dLon,cLat-dLat,cLon+dLon,cLat+dLat)]}};
const proj=geoMercator().fitExtent([[0,0],[W,H]],box); proj.clipExtent([[-5,-5],[W+5,H+5]]); const path=geoPath(proj).digits(1);
// inset
const IW=150,IH=112,IX=W-IW-12,IY=H-IH-12;
const ibox={type:'Feature',geometry:{type:'Polygon',coordinates:[ring(...(cfg.inset||[-11,20,46,64]))]}};
const ip=geoMercator().fitExtent([[IX,IY],[IX+IW,IY+IH]],ibox); ip.clipExtent([[IX,IY],[IX+IW,IY+IH]]); const ipath=geoPath(ip).digits(1);
const [a0,b0]=ip([cLon-dLon,cLat+dLat]),[a1,b1]=ip([cLon+dLon,cLat-dLat]);
// labels for the places
const boxes=[[IX-6,IY-6,W,H]]; let marks='',labels='';
for(const p of pts){const [x,y]=proj([p.lon,p.lat]);const right=p.side?p.side!=='left':x<W-230;const tx=right?x+16:x-16,anc=right?'start':'end';
 if(cfg.region){marks+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="46" fill="#c9962e" fill-opacity=".18" stroke="#c9962e" stroke-width="2" stroke-dasharray="5 4"/>`}
 marks+=`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" fill="#c9962e" stroke="#fff" stroke-width="2.5"/></g>`;
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 labels+=`<text x="${tx.toFixed(1)}" y="${(y-5).toFixed(1)}" text-anchor="${anc}" font-size="23" font-weight="700" fill="#183348" paint-order="stroke" stroke="#f4eee1" stroke-width="4">${esc(p.label)}</text>`;
 if(p.sub)labels+=`<text x="${tx.toFixed(1)}" y="${(y+18).toFixed(1)}" text-anchor="${anc}" font-size="16.5" fill="#4b5560" paint-order="stroke" stroke="#f4eee1" stroke-width="4">${esc(p.sub)}</text>`;
 const w=Math.max(p.label.length*13,(p.sub||'').length*8.6)+20; boxes.push(right?[x-60,y-55,x+w,y+60]:[x-w,y-55,x+60,y+60]);}
// sea names, placed only when in open water inside the frame and clear of other labels
const SEAS=[["Mediterranean Sea",34.6,18.5],["Tyrrhenian Sea",40.3,11.6],["Adriatic Sea",42.6,15.6],["Ligurian Sea",43.85,8.4],["Ionian Sea",37.8,18.4],["Aegean Sea",38.6,25.0],["Black Sea",43.2,34.5],["North Sea",56.0,3.2],["English Channel",50.15,-1.6],["Irish Sea",53.9,-5.1],["Bay of Biscay",45.6,-4.6],["Baltic Sea",56.2,18.6],["Atlantic Ocean",48.5,-10.5],["Norwegian Sea",64.5,4.0],["Red Sea",25.0,36.2],["Balearic Sea",40.2,2.2],["Gulf of Bothnia",62.5,20.0],["Celtic Sea",50.8,-7.6]];
let seas='';
for(const [n,la,lo] of [...SEAS,...(cfg.seas||[])]){const [x,y]=proj([lo,la]);const w=n.length*8.2;const bb=[x-w/2-6,y-18,x+w/2+6,y+8];
 if(bb[0]<14||bb[2]>W-14||bb[1]<14||bb[3]>H-14)continue;
 const wet=[[bb[0],bb[1]],[bb[2],bb[1]],[bb[0],bb[3]],[bb[2],bb[3]],[x,y-6],[(bb[0]+x)/2,y-6],[(bb[2]+x)/2,y-6]].every(q=>{const g=proj.invert(q);return g&&!geoContains(L,g)}); if(!wet)continue; if(boxes.some(b=>!(bb[2]<b[0]||bb[0]>b[2]||bb[3]<b[1]||bb[1]>b[3])))continue;
 boxes.push(bb); seas+=`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="17" font-style="italic" fill="#6f8792" letter-spacing=".04em">${n}</text>`;}
const alt=pts.map(p=>p.label).join(' and ');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map showing ${alt}" style="font-family:Inter,Arial,Helvetica,sans-serif">
<rect width="${W}" height="${H}" fill="#dce8ec"/>
<path d="${path(L)}" fill="#f4eee1" stroke="#b9ac8f" stroke-width=".8"/>
<path d="${path(B)}" fill="none" stroke="#c9bb9c" stroke-width=".8" stroke-dasharray="3 3"/>
${seas}
<g><rect x="${IX}" y="${IY}" width="${IW}" height="${IH}" fill="#dce8ec" stroke="#b9ac8f" stroke-width="1"/><path d="${ipath(L110)}" fill="#f4eee1" stroke="#b9ac8f" stroke-width=".5"/><rect x="${a0.toFixed(1)}" y="${b0.toFixed(1)}" width="${(a1-a0).toFixed(1)}" height="${(b1-b0).toFixed(1)}" fill="none" stroke="#c9962e" stroke-width="2"/></g>
${marks}
${labels}
</svg>`;
fs.writeFileSync(cfg.out,svg); console.log(cfg.out.split('/').pop(), svg.length);
