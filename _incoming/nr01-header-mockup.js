(function(){
  function makeHeader(){
    var bar=document.querySelector('.be-coursebar');
    if(!bar||bar.dataset.headerMockup==='true')return;
    var number=bar.querySelector('.card-sequence');
    var title=bar.querySelector('.be-card-title');
    var period=bar.querySelector('.nr-period')||bar.querySelector('div > span:not(.card-sequence)');
    if(!number||!title||!period)return;
    period.textContent='Neoclassical/Romantic, circa 1750–1870 C.E.';
    var row=document.createElement('div');row.className='preview-meta-row';
    var left=document.createElement('div');left.className='preview-meta-left';
    var progress=document.createElement('span');progress.className='preview-progress';progress.textContent='2 / 30';
    left.appendChild(period);row.appendChild(left);row.appendChild(progress);
    bar.replaceChildren(row,title);bar.classList.add('preview-header');bar.dataset.headerMockup='true';
  }
  var app=document.getElementById('app');
  new MutationObserver(makeHeader).observe(app,{childList:true,subtree:true});
  makeHeader();
}());
