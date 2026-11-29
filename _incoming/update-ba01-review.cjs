const fs=require('fs');
const dir='C:/Users/Owner/.codex/visualizations/2026/11/28/01a22302-2914-7392-891c-29e7527cdf34/';
let one=fs.readFileSync(dir+'ba01-mockup.html','utf8');const two=fs.readFileSync(dir+'ba02-mockup.html','utf8');
const header=two.match(/<div class="banner">.*?<\/span><\/div>/s)[0];
const css=two.match(/#ba-two \.banner\{.*?(?=#ba-two \.bar\{)/s)[0].replaceAll('#ba-two','#ba-mock');
one=one.replace('<div id="ba-mock">','<div id="ba-mock">'+header).replace('#ba-mock .bar{',css+'#ba-mock .bar{');
one+='<script>{const root=document.getElementById("ba-mock"); const src=root.querySelector(".main").src; root.querySelector(".banner-art").src=src; root.querySelector(".banner-glass").style.backgroundImage=`url("${src}")`;}</script>';
fs.writeFileSync(dir+'ba01-mockup.html',one);fs.writeFileSync('C:/GitHub Active Projects/art-history-game/Baroque Cards/BA-01-The-Milkmaid-review.html',one);
