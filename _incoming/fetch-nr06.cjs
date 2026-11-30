const fs=require('fs');
const names=['Jean-Antoine Houdon, voltaire, 1781.JPG','Seated Voltaire LACMA M.2004.5 (6 of 6).jpg','Seated Voltaire LACMA M.2004.5 (5 of 6).jpg'];
(async()=>{for(let i=0;i<names.length;i++){
 const api='https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=1600&titles='+encodeURIComponent('File:'+names[i]);
 const headers={'User-Agent':'ArtHistoryGame/1.0 educational card drafting'};
 const data=await(await fetch(api,{headers})).json();const page=Object.values(data.query.pages)[0];if(!page.imageinfo)throw Error('File missing: '+names[i]);const info=page.imageinfo[0];
 fs.writeFileSync('_incoming/nr06-meta-'+i+'.json',JSON.stringify(info,null,2));
 const response=await fetch(info.thumburl||info.url,{headers});if(!response.ok)throw Error(response.status);
 fs.writeFileSync('_incoming/nr06-user-'+i+'.jpg',Buffer.from(await response.arrayBuffer()));
 console.log(i,info.extmetadata.Artist.value,info.extmetadata.LicenseShortName.value);
}})().catch(e=>{console.error(e);process.exit(1)});
