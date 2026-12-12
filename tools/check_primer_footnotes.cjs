// Pre-flight for primer footnote blocks. Run from the repository root:
//   node tools/check_primer_footnotes.cjs [file.html ...]
// With no argument it checks every page listed in content/classical-index.js.
// Catches the two silent failures: an anchor the script will never find (because it sits
// in a figure caption, the image head, the nav or the credits), and notes listed out of
// the order their anchors appear, which makes the marker numbers run backwards.
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.cwd(), dir = path.join(root, 'public', 'classical');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'content/sources.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'content/classical-index.js'), 'utf8'), ctx);
const known = new Set(ctx.window.SOURCES.map(s => s.n));
const files = process.argv.length > 2
  ? process.argv.slice(2).map(f => path.basename(f))
  : ctx.window.CLASSICAL_INDEX.map(r => r[3]);

let problems = 0;
const fail = (f, msg) => { console.log('FAIL ' + f + ': ' + msg); problems++; };

for (const f of files) {
  const html = fs.readFileSync(path.join(dir, f), 'utf8');
  const m = html.match(/window\.PRIMER_FOOTNOTES = ([\s\S]*?);\n<\/script>/);
  if (!m) continue;
  let notes;
  try { notes = JSON.parse(m[1]); } catch (e) { fail(f, 'footnote block is not valid JSON - ' + e.message); continue; }

  // the text the marker script can actually reach
  let body = html.replace(/<script[\s\S]*?<\/script>/g, '')
                 .replace(/<figcaption[\s\S]*?<\/figcaption>/g, '')
                 .replace(/<nav[\s\S]*?<\/nav>/g, '')
                 .replace(/<section class="sources"[\s\S]*?<\/section>/g, '')
                 .replace(/<div class="sources"[\s\S]*?<\/div>/g, '')
                 .replace(/<div class="nav"[\s\S]*?<\/div>/g, '')
                 .replace(/<div class="image-head"[\s\S]*?<\/div>/g, '');
  const text = body.replace(/<[^>]+>/g, ' ')
                   .replace(/&ldquo;/g, '“').replace(/&rdquo;/g, '”')
                   .replace(/&#8212;/g, '—').replace(/&amp;/g, '&');

  let last = -1;
  notes.forEach((n, i) => {
    if (!n.anchor) return;
    if (/[<>]/.test(n.anchor)) { fail(f, 'note ' + (i + 1) + ' anchor contains markup; anchors are matched against plain text nodes and must not span a tag - "' + n.anchor.slice(0, 60) + '"'); return; }
    const at = text.indexOf(n.anchor);
    if (at < 0) fail(f, 'note ' + (i + 1) + ' anchor is not in reachable body text - "' + n.anchor.slice(0, 60) + '"');
    else if (at < last) fail(f, 'note ' + (i + 1) + ' is listed out of document order - "' + n.anchor.slice(0, 60) + '"');
    else last = at;
  });
  for (const s of html.matchAll(/#\/sources\/(\d+)/g))
    if (!known.has(+s[1])) fail(f, 'cites source ' + s[1] + ', which is not in sources.js');
  console.log('  ' + f + ': ' + notes.length + ' notes, ' + notes.filter(n => n.anchor).length + ' anchored');
}
console.log(problems ? '\n' + problems + ' PROBLEM(S)' : '\nAll primer footnote checks passed.');
process.exit(problems ? 1 : 0);
