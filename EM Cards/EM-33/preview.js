(function(){
 function update(){
  var visual=document.querySelector('.be-visual');
  if(visual){
   var figures=visual.querySelectorAll('figure.be-column-detail');
   if(figures.length===2){
    var row=visual.querySelector('.em33-detail-row');
    if(!row){row=document.createElement('div');row.className='be-detail-pair em33-detail-row';figures[0].before(row);}
    var house=visual.querySelector('img[src="EM Cards/EM-33/Abbott-house.jpg"]').closest('figure');
    var diagram=visual.querySelector('img[src="EM Cards/EM-33/Diagram.png"]').closest('figure');
    if(house.parentNode!==row||diagram.parentNode!==row||row.firstElementChild!==house){row.appendChild(house);row.appendChild(diagram);}
   }
  }
  var locked=document.querySelector('.be-final-locked');
  if(locked&&!document.getElementById('em33-preview-story')){
   var s=document.createElement('section');s.id='em33-preview-story';s.className='be-synthesis';
   s.innerHTML='<p class="be-eyebrow">Story shown for review • students unlock it after recording three observations</p><h2>A Plan for a Community</h2>'+EM33.backward.synthesis.text.map(function(t){return '<p>'+t+'</p>';}).join('')+'<div class="be-closing"><h3>Be An Art Historian</h3><p>'+EM33.closing+'</p></div>';
   locked.after(s);
  }
 }
 new MutationObserver(update).observe(document.getElementById('app'),{childList:true,subtree:true});update();
})();
