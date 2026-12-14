(function () {
  'use strict';

  var main = document.querySelector('body > main');
  var image = document.getElementById('mainImage');
  if (!main || !image) return;

  var shell = document.createElement('header');
  shell.className = 'primer-site-banner';
  shell.setAttribute('aria-label', 'Case Files: Art History');
  shell.innerHTML =
    '<span class="primer-banner-photo" aria-hidden="true">' +
      '<img class="primer-gallery" src="../images/banner-gallery.jpg" alt="">' +
      '<img class="primer-card-art" src="' + image.src + '" alt="">' +
      '<span class="primer-banner-lens">' +
        '<span class="primer-banner-glass"></span>' +
        '<img src="../images/lens-ring.png" alt="">' +
      '</span>' +
    '</span>' +
    '<a class="primer-brand" href="../../index.html#/novice" aria-label="Case Files: Art History — Novice home">' +
      '<img src="../images/case-files-logo.png" alt="Case Files: Art History">' +
    '</a>' +
    '<nav class="primer-tools" aria-label="Classical Primer links">' +
      '<span>Classical Primer</span><a href="../../index.html#/classical-primer">Card index</a><a href="../../index.html#/novice">Novice</a>' +
      '<a class="primer-exit" href="../../index.html#/goodbye">Save and Exit</a><a href="../../index.html#/sources">Sources</a><a href="../../index.html#/help">Help</a>' +
    '</nav>';
  document.body.insertBefore(shell, main);

  var style = document.createElement('style');
  style.textContent =
    ':root{--primer-banner:#1b2f5e}' +
    '.primer-site-banner{position:relative;height:clamp(150px,19vw,243px);overflow:hidden;background:var(--primer-banner);font-family:Georgia,"Times New Roman",serif}' +
    '.primer-banner-photo{position:absolute;left:0;top:50%;width:100%;aspect-ratio:1932/410;transform:translateY(-50%);display:block}' +
    '.primer-gallery{display:block;width:100%;height:100%;object-fit:fill}' +
    '.primer-card-art{position:absolute;left:58%;top:0;width:42%;height:100%;object-fit:cover;object-position:50% 43%}' +
    '.primer-brand{position:absolute;left:5%;top:50%;transform:translateY(-50%);display:block}' +
    '.primer-brand img{display:block;height:clamp(67px,10.08vw,125px);width:auto}' +
    '.primer-tools{position:absolute;right:14px;top:12px;display:flex;align-items:center;gap:1rem;background:rgba(10,24,38,.62);padding:.3rem .85rem;border-radius:999px;font-size:.9rem}' +
    '.primer-tools span{color:#e3d4b9;font-weight:bold}.primer-tools a{color:#fff;text-decoration:none}.primer-tools a:hover{text-decoration:underline}.primer-tools a.primer-exit{border:2px solid #e3d4b9;border-radius:6px;padding:.3rem .9rem;color:#e3d4b9;font-weight:bold}.primer-tools a.primer-exit:hover,.primer-tools a.primer-exit:focus-visible{background:#e3d4b9;color:#1b2f5e}' +
    '.primer-banner-lens{position:absolute;left:56.8%;top:35.3%;width:4.95%;height:33.2%;z-index:1}' +
    '.primer-banner-glass{position:absolute;inset:13% 15% 12% 14%;border-radius:50%;background-image:var(--primer-card-art);background-size:260% auto;background-position:27% 47%;box-shadow:inset 0 0 5px #0008}' +
    '.primer-banner-lens img{position:absolute;inset:0;width:100%;height:100%}' +
    'body>main{max-width:none!important;margin:0!important;padding:2rem clamp(1.2rem,3vw,2.4rem) 3.25rem!important}' +
    'body>main{padding-top:.35rem!important}body>main header{padding:.35rem 0 .9rem!important}body>main header .period{color:#625e57!important;font:600 1.08rem/1.4 Inter,Arial,sans-serif!important;text-transform:none!important;letter-spacing:0!important}body>main header .foundation,body>main header .case-number{display:none!important}body>main header h1{margin:.8rem 0!important;color:#8c4a27!important;font:700 3rem/1.1 Georgia,serif!important}' +
    'body>main section{margin-top:1.75rem!important}body>main .image-head,body>main section>figure{max-width:min(100%,960px)!important}body>main .image-stage img{max-height:640px!important}' +
    '.primer-lead-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(20rem,.85fr);gap:clamp(1.25rem,2.5vw,2.5rem);align-items:start;margin-top:1.75rem}.primer-lead-grid>section{margin-top:0!important}.primer-lead-grid .image-head,.primer-lead-grid section>figure{max-width:none!important}.primer-lead-grid .image-stage img{max-height:min(68vh,760px)!important}.primer-lead-sidebar{display:grid;gap:1.25rem;align-content:start}.primer-lead-sidebar .copy,.primer-lead-sidebar section{margin:0!important}.primer-lead-sidebar .words{margin-top:0!important}' +
    '.primer-media-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(1.25rem,2.5vw,2.5rem);align-items:start;margin-top:1.75rem}.primer-media-grid>section,.primer-detail-stack>section{margin-top:0!important}.primer-media-grid .image-head,.primer-media-grid section>figure{max-width:none!important}.primer-media-grid .image-stage img{max-height:min(68vh,760px)!important}.primer-detail-stack{display:grid;gap:clamp(1.25rem,2.5vw,2.5rem)}.primer-full-copy{margin-top:1.75rem!important}.primer-full-copy .copy{margin-top:0!important}' +
    'body>main .magnifier{font-size:.95rem!important;white-space:nowrap}body>main .magnifier button{min-width:3rem!important;margin-left:.35rem!important;padding:.45rem .7rem!important;font-size:.9rem!important}' +
    'body>main figcaption,body>main .detail p{font-size:1rem!important;line-height:1.5!important}' +
    'body>main .copy{padding:1.75rem clamp(1.45rem,2.5vw,2.5rem)!important}body>main .copy p{font-size:1.3rem!important;line-height:1.62!important}' +
    'body>main .words,body>main .notice,body>main .later{padding:1.25rem clamp(1.1rem,2vw,2rem)!important}' +
    'body>main .label,body>main .notice .label,body>main .later h2{font-size:.95rem!important}body>main .word h3{font-size:1.25rem!important}body>main .word p,body>main .notice li,body>main .later p{font-size:1.2rem!important;line-height:1.62!important}' +
    'body>main .sources{font-size:.76rem!important}body>main .nav{justify-content:center!important;gap:1rem!important;max-width:960px!important;margin-left:auto!important;margin-right:auto!important;padding-top:1.25rem!important}body>main .nav span{font-size:.78rem!important}body>main .nav a{display:inline-flex!important;align-items:center!important;min-height:44px!important;padding:.7rem 1.15rem!important;font-size:.9rem!important}' +
    'body>main .nav a.primer-previous-case{background:#b3261e!important;border-color:#b3261e!important;color:#fff!important}body>main .nav a.primer-previous-case:hover,body>main .nav a.primer-previous-case:focus-visible{background:#8f1e17!important;border-color:#8f1e17!important}body>main .nav a.primer-next-case{background:#28643d!important;border-color:#28643d!important;color:#fff!important}body>main .nav a.primer-next-case:hover,body>main .nav a.primer-next-case:focus-visible{background:#1c4c2d!important;border-color:#1c4c2d!important}' +
    '@media(max-width:920px){.primer-lead-grid,.primer-media-grid{grid-template-columns:1fr}.primer-card-art,.primer-banner-lens{display:none!important}}' +
    '@media(max-width:620px){.primer-tools{gap:.6rem;right:8px;top:8px;font-size:.8rem;padding:.25rem .6rem}.primer-tools span{display:none}body>main{padding:1.25rem 1rem 2.5rem!important}}';
  document.head.appendChild(style);
  shell.style.setProperty('--primer-card-art', 'url("' + image.src.replace(/"/g, '\\"') + '")');

  // Story links carry the originating case so students can return to its unlocked Story.
  var fromCard = new URLSearchParams(location.search).get('fromCard');
  if (fromCard && /^[A-Z]{2}-\d{2}$/.test(fromCard)) {
    var backStyle = document.createElement('style');
    backStyle.textContent = 'body>main .primer-story-return{display:inline-flex;align-items:center;justify-content:center;background:#b3261e;border:1px solid #b3261e;border-radius:8px;color:#fff;font:600 1rem/1.2 Inter,Arial,sans-serif;padding:.7rem 1rem;text-decoration:none}body>main .primer-story-return:hover,body>main .primer-story-return:focus-visible{background:#8f1e17;border-color:#8f1e17;color:#fff}body>main .primer-story-bottom{margin-top:1.5rem}body>main .primer-story-bottom .primer-story-return{display:flex;width:100%}';
    document.head.appendChild(backStyle);
    function returnLink() {
      var a = document.createElement('a');
      a.className = 'primer-story-return';
      a.href = '../../index.html#/card/' + encodeURIComponent(fromCard) + '/story';
      a.textContent = '← Back to Card';
      return a;
    }
    var magnifier = image.closest('section').querySelector('.magnifier');
    if (magnifier) {
      var topReturn = returnLink();
      topReturn.style.marginRight = '.75rem';
      magnifier.insertBefore(topReturn, magnifier.firstChild);
    }
    var bottom = document.createElement('div');
    bottom.className = 'primer-story-bottom';
    bottom.appendChild(returnLink());
    var normalNav = main.querySelector('.nav');
    if (normalNav) normalNav.replaceWith(bottom);
    else main.appendChild(bottom);
  }

  var directSections = Array.prototype.slice.call(main.children).filter(function (child) {
    return child.tagName === 'SECTION';
  });
  var imageSection = image.closest('section');
  var copySection = directSections.filter(function (section) {
    return section.classList.contains('copy');
  })[0];
  var wordsSection = directSections.filter(function (section) {
    return section !== imageSection && section.querySelector('.words');
  })[0];
  var detailSections = directSections.filter(function (section) {
    return section !== imageSection && section.querySelector('img');
  });

  if (imageSection && detailSections.length) {
    var mediaGrid = document.createElement('div');
    var detailStack = document.createElement('div');
    mediaGrid.className = 'primer-media-grid';
    detailStack.className = 'primer-detail-stack';
    imageSection.parentNode.insertBefore(mediaGrid, imageSection);
    mediaGrid.appendChild(imageSection);
    detailSections.forEach(function (section) { detailStack.appendChild(section); });
    mediaGrid.appendChild(detailStack);

    if (copySection || wordsSection) {
      var fullCopy = document.createElement('div');
      fullCopy.className = 'primer-full-copy';
      mediaGrid.parentNode.insertBefore(fullCopy, mediaGrid.nextSibling);
      if (copySection) fullCopy.appendChild(copySection);
      if (wordsSection) fullCopy.appendChild(wordsSection);
    }
  } else if (imageSection && copySection) {
    var lead = document.createElement('div');
    var sidebar = document.createElement('aside');
    lead.className = 'primer-lead-grid';
    sidebar.className = 'primer-lead-sidebar';
    imageSection.parentNode.insertBefore(lead, imageSection);
    lead.appendChild(imageSection);
    sidebar.appendChild(copySection);
    if (wordsSection) sidebar.appendChild(wordsSection);
    lead.appendChild(sidebar);
  }

  var sequence = [
    'CL-01-kouros-revision.html',
    'CL-02-discobolus-revision.html',
    'CL-03-doryphoros-revision.html',
    'CL-04-parthenon-revision.html',
    'CL-05-hermes-and-infant-dionysus-revision.html',
    'CL-06-red-figure-krater-revision.html',
    'CL-07-winged-victory-of-samothrace-revision.html',
    'CL-08-patrician-ancestors-revision.html',
    'CL-09-augustus-of-primaporta-revision.html',
    'CL-10-ara-pacis-revision.html',
    'CL-11-villa-of-mysteries-revision.html',
    'CL-12-alexander-mosaic-revision.html',
    'CL-13-arch-of-titus.html',
    'CL-14-pantheon.html',
    'CL-15-column-of-trajan-revision-2.html',
    'CL-16-roman-basilica-codes-revision.html',
    'CL-17-portonaccio-sarcophagus.html',
    'CL-18-colossal-head-of-constantine.html',
    'CL-19-erechtheion-caryatid.html',
    'CL-20-livia-garden-fresco-revision.html',
    'CL-21-good-shepherd.html'
  ];
  function routeName(name) {
    return name.toLowerCase().replace(/\.html$/, '');
  }
  var current = routeName(decodeURIComponent(location.pathname).split('/').pop());
  var index = sequence.map(routeName).indexOf(current);
  var next = main.querySelector('.nav a');
  if (next && index !== -1) {
    var counter = main.querySelector('.nav span');
    if (counter) counter.textContent = 'Case ' + (index + 1) + ' · ' + sequence.length;
    next.removeAttribute('aria-disabled');
    if (index > 0) {
      var previous = document.createElement('a');
      previous.className = 'primer-previous-case';
      previous.href = sequence[index - 1];
      previous.textContent = 'Previous case';
      next.parentNode.insertBefore(previous, next.parentNode.querySelector('span'));
    }
    if (index < sequence.length - 1) {
      next.href = sequence[index + 1];
      next.textContent = 'Next case →';
      next.classList.add('primer-next-case');
    } else {
      next.href = 'classical-primer-complete.html';
      next.textContent = 'Complete Classical Primer';
    }
  }
}());
