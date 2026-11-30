const fs=require('fs');
const names=[
 'London - Old Palace Yard - Palace of Westminster 1840-70 by Gothic Revival Architects Sir Charles Barry & Augustus Welby Northmore Pugin - Equestrian Statue of King Richard I of England 1856 by Baron Carlo Marochetti.jpg',
 'London - Old Palace Yard - Abingdon Street - Fisheye panorama of Palace of Westminster 1840-70 & Victoria Tower 1860 by Gothic Revival Architects Sir Charles Barry & Augustus Welby Northmore Pugin 07.jpg'
];
(async()=>{for(let i=0;i<names.length;i++){
 const api='https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=1600&titles='+encodeURIComponent('File:'+names[i]);
 const headers={'User-Agent':'ArtHistoryGame/1.0 educational card drafting'};
 const data=await (await fetch(api,{headers})).json();
 const info=Object.values(data.query.pages)[0].imageinfo[0];
 fs.writeFileSync('_incoming/nr04-meta-'+i+'.json',JSON.stringify(info,null,2));
 const response=await fetch(info.thumburl||info.url,{headers});if(!response.ok)throw Error(response.status);
 fs.writeFileSync('_incoming/nr04-user-'+i+'.jpg',Buffer.from(await response.arrayBuffer()));
 console.log(i,info.extmetadata.Artist.value,info.extmetadata.LicenseShortName.value);
}})().catch(e=>{console.error(e);process.exit(1)});
