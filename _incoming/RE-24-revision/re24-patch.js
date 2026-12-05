/* RE-24 revision (2026-12-05, pending Rick's approval): adds detail 3 and swaps the third Words to Know entry.
   Applied after content/cards.js; folded into the RE24 block in cards.js when approved. */
(function(){var c=window.DECKS[2].cards.filter(function(x){return x&&x.id==='RE-24'})[0];if(!c)return;
c.detailStack=true;
c.context[2]={term:"Cartoon",pron:"",def:"A full-size drawing on heavy paper, used to transfer a design onto a wall, panel or tapestry. The word comes from the Italian cartone, “heavy paper.”"};
c.detail3={image:"_incoming/RE-24-revision/detail-3.jpg",
 alt:"A red chalk drawing on worn paper of a muscular nude man reclining on his side, his left knee raised and his arm reaching forward, with two small separate studies of a hand. The figure matches Adam on the Sistine Chapel ceiling.",
 caption:"Detail: Michelangelo’s red chalk study for Adam, drawn from a live model, about 1511 (British Museum).",
 credit:{word:"Drawing",url:"https://commons.wikimedia.org/wiki/File:Michelangelo_-_Studies_of_a_reclining_male_nude,_1926,1009.1.jpg",author:"Michelangelo (British Museum)",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped to remove the color bar and scale."}};
if(c.backward){c.backward.detail3Caption=c.detail3.caption;if(c.backward.synthesis&&c.backward.synthesis.text)c.backward.synthesis.text.push('Michelangelo worked out each figure on paper before painting it. His red chalk study for Adam, drawn from a live model in about 1511, survives in the British Museum. From studies like this he made full-size cartoons to transfer each design onto the fresh plaster; almost none of the ceiling cartoons survive.');}
if(c.sourceNums&&c.sourceNums.indexOf(473)<0)c.sourceNums.push(473);
var add={n:473,type:"Museum collection",cite:"Michelangelo, “Studies of a reclining male nude: Adam in the fresco ‘The Creation of Man’ on the vault of the Sistine Chapel,” c. 1511 (1926,1009.1). The British Museum, London.",url:"https://www.britishmuseum.org/collection/object/P_1926-1009-1"};
window.SOURCES=window.SOURCES||[];if(!window.SOURCES.some(function(x){return x&&x.n===473}))window.SOURCES.push(add);
})();
