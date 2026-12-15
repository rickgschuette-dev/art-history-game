/* Classical Primer — claim-level footnotes.
   Shared by every primer page. A page supplies its own notes before loading this file:

     <script>
       window.PRIMER_FOOTNOTE_NOTE = 'Optional header line.';
       window.PRIMER_FOOTNOTES = [
         { anchor: 'exact text from the page', note: 'Authored HTML. Source links: <a href="../../index.html#/sources/123">123</a>.' },
         { note: 'A note with no anchor is a scope note and carries no marker.' }
       ];
     </script>
     <script src="primer-footnotes.js"></script>

   With no notes defined the file does nothing, so the tag is safe on every page.
   Anchors are matched against the page text after load: choose text without
   apostrophes or typographic quotes. The notes block is inserted above the
   image-credit section; markers open it and jump to the note.

   Notes are numbered in reading order: each anchored note takes its number from where
   its anchor first appears on the page, whatever its place in the list. Notes whose
   anchor is not found, then notes with no anchor, follow in list order.

   Anchors must sit in the body text. Figure captions, the image-head, the nav and
   the credit section are skipped, so an anchor placed there is never found; the
   console warns, but the order check will not catch it. If a claim lives only in a
   caption and needs a note, move the claim into the text.

   An anchor must also be plain text from a single text node: it cannot contain or span
   a tag such as <em>, because the marker is placed by matching inside text nodes. */
(function () {
  'use strict';

  var fns = window.PRIMER_FOOTNOTES;
  if (!fns || !fns.length) return;
  var main = document.querySelector('body > main');
  if (!main) return;

  var style = document.createElement('style');
  style.textContent =
    'sup.pf-mark{font-size:.62em;line-height:0}' +
    'sup.pf-mark a{text-decoration:none;color:#a7743c;font-weight:700;padding:0 .09em}' +
    'sup.pf-mark a:hover,sup.pf-mark a:focus-visible{text-decoration:underline}' +
    '.pf-wrap{margin:23px auto 0;max-width:960px}' +
    '.pf-wrap>summary{list-style:none;display:flex;align-items:center;justify-content:center;gap:.45rem;padding:10px 14px;border:1px solid #10364e;border-radius:3px;background:#fff9ee;color:#10364e;font:700 13px Georgia,"Times New Roman",serif;cursor:pointer}' +
    '.pf-wrap>summary::-webkit-details-marker{display:none}' +
    '.pf-wrap>summary::after{content:"\\25BE";font-size:.8em}' +
    '.pf-wrap[open]>summary::after{content:"\\25B4"}' +
    '.pf-wrap>summary:hover,.pf-wrap>summary:focus-visible{background:#10364e;color:#fff9ee}' +
    '.pf-wrap[open]>summary{border-bottom-left-radius:0;border-bottom-right-radius:0}' +
    '.pf-notes{background:#fff9ee;border:1px solid #dfd2bb;border-top:0;border-radius:0 0 3px 3px;padding:14px 16px}' +
    '.pf-head{margin:0 0 10px;font-size:11px;line-height:1.5;color:#6b5c47}' +
    '.pf-notes ol{margin:0;padding-left:20px}' +
    '.pf-notes li{font-size:11.5px;line-height:1.5;color:#2b3b47;margin-bottom:9px;break-inside:avoid}' +
    '.pf-notes li::marker{color:#a7743c;font-weight:700}' +
    '.pf-notes cite{font-style:italic;color:#102f45}' +
    '.pf-notes a{color:#0000ee;text-underline-offset:2px}' +
    '.pf-back{margin-left:.35rem;text-decoration:none;color:#a7743c;font-weight:700}' +
    '.pf-notes li:target{background:#fdf3cf;border-radius:3px;box-shadow:0 0 0 5px #fdf3cf}' +
    '.pf-ns{font-variant:small-caps;letter-spacing:.03em;color:#8a5f2c;font-weight:700}' +
    '@media(min-width:760px){.pf-notes ol{columns:2;column-gap:28px}}';
  document.head.appendChild(style);

  /* ---- 1. the notes block, above the image credit ---- */
  var box = document.createElement('details');
  box.className = 'pf-wrap';
  box.id = 'pf-box';
  var items = fns.map(function (fn, i) {
    var n = i + 1;
    return '<li id="pf-' + n + '" data-fn="' + i + '">' + fn.note +
      (fn.anchor ? ' <a class="pf-back" href="#pf-ref-' + n + '" aria-label="Back to the text">↩</a>' : '') +
      '</li>';
  }).join('');
  box.innerHTML = '<summary>Footnotes</summary><section class="pf-notes">' +
    (window.PRIMER_FOOTNOTE_NOTE ? '<p class="pf-head">' + window.PRIMER_FOOTNOTE_NOTE + '</p>' : '') +
    '<ol>' + items + '</ol></section>';
  var credit = main.querySelector('section.sources, div.sources'),
      nav = main.querySelector('.nav');
  /* Go above whichever of the two comes first. Pages built with div.nav before div.sources
     (CL-11, CL-12) otherwise put the notes below the navigation and the credit. */
  var navFirst = credit && nav && (nav.compareDocumentPosition(credit) & Node.DOCUMENT_POSITION_FOLLOWING);
  if (credit && !navFirst) main.insertBefore(box, credit);
  else if (nav) main.insertBefore(box, nav);
  else main.appendChild(box);

  /* The image credit is an attribution obligation rather than reading matter, so it is moved
     below the Previous/Next controls. Those stay last among the things a reader acts on. */
  if (credit && nav && nav.parentNode === main && credit.parentNode === main) {
    main.insertBefore(credit, nav.nextSibling);
  }

  /* ---- 2. markers, placed by matching anchor text ---- */
  var SKIP = 'nav, .sources, .pf-wrap, .image-head, figcaption, script, style, .primer-site-banner';
  var walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, null, false), nodes = [], node;
  while ((node = walk.nextNode())) {
    if (node.parentElement && node.parentElement.closest(SKIP)) continue;
    nodes.push(node);
  }
  var found = [], missing = [], loose = [];
  fns.forEach(function (fn, i) {
    if (!fn.anchor) { loose.push(i); return; }
    for (var k = 0; k < nodes.length; k++) {
      var at = nodes[k].nodeValue.indexOf(fn.anchor);
      if (at >= 0) { found.push({ i: i, k: k, at: at }); return; }
    }
    missing.push(i);
  });
  found.sort(function (a, b) { return a.k - b.k || a.at - b.at || a.i - b.i; });
  var order = found.map(function (x) { return x.i; }).concat(missing, loose), num = {};
  order.forEach(function (i, pos) { num[i] = pos + 1; });
  /* place from the end of the page backwards, so earlier offsets stay valid */
  found.slice().sort(function (a, b) {
    return b.k - a.k || (b.at + fns[b.i].anchor.length) - (a.at + fns[a.i].anchor.length);
  }).forEach(function (x) {
    var t = nodes[x.k], n = num[x.i], rest = t.splitText(x.at + fns[x.i].anchor.length),
        sup = document.createElement('sup');
    sup.className = 'pf-mark';
    sup.innerHTML = '<a href="#pf-' + n + '" id="pf-ref-' + n + '">' + n + '</a>';
    rest.parentNode.insertBefore(sup, rest);
  });
  missing.forEach(function (i) {
    if (window.console && console.warn) console.warn('Primer footnote ' + num[i] + ': anchor not found — ' + fns[i].anchor);
  });
  var ol = box.querySelector('.pf-notes ol'), lis = {};
  [].forEach.call(ol.children, function (li) { lis[li.getAttribute('data-fn')] = li; });
  order.forEach(function (i) {
    var li = lis[i], n = num[i];
    li.id = 'pf-' + n;
    var back = li.querySelector('.pf-back');
    if (back) back.setAttribute('href', '#pf-ref-' + n);
    ol.appendChild(li);
  });

  /* ---- 3. a marker opens the block before jumping ---- */
  main.querySelectorAll('sup.pf-mark a').forEach(function (link) {
    link.addEventListener('click', function () { box.open = true; });
  });

  /* ---- 4. a source link remembers which note it was clicked from, so the Sources
         page can offer a way back to this page and this note ---- */
  box.querySelectorAll('.pf-notes a[href*="#/sources/"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var li = link.closest('li'), h1 = document.querySelector('body > main h1');
      try {
        sessionStorage.setItem('ahg_src_from', JSON.stringify({
          url: location.pathname + (li && li.id ? '#' + li.id : '#pf-box'),
          label: (h1 && h1.textContent || '').trim().slice(0, 60)
        }));
      } catch (e) { /* storage unavailable; the reader simply gets no back link */ }
    });
  });

  /* ---- 4b. arriving back from the Sources page (Rick, 2026-12-15): the return address
         names the note (#pf-N), so open the block and bring that note into view, where the
         page's :target style highlights it. Without this the note would sit in a closed block. */
  var back = /^#pf-(\d+|box)$/.test(location.hash) && document.getElementById(location.hash.slice(1));
  if (back) {
    box.open = true;
    var land = function () { if (back.scrollIntoView) back.scrollIntoView({ block: 'center' }); };
    land(); setTimeout(land, 200);
  }

  /* ---- 5. authoring check: markers should ascend down the page ---- */
  var seq = [].map.call(main.querySelectorAll('sup.pf-mark'), function (m) {
    return parseInt(m.textContent, 10);
  });
  for (var i = 1; i < seq.length; i++) {
    if (seq[i] < seq[i - 1]) {
      if (window.console && console.warn) {
        console.warn('Primer footnotes: markers are out of order on the page (' +
          seq.join(',') + '). List the notes in the order their anchors appear.');
      }
      break;
    }
  }
}());
