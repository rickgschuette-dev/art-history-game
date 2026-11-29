// Source of public/spell/spell.js (the Case Files spelling checker).
// Rebuild, in an empty folder OUTSIDE the repo: npm install nspell@2 dictionary-en@4 dictionary-en-gb@3 esbuild
// then: npx esbuild spell-entry.js --bundle --minify --format=iife --platform=browser --outfile=spell.js
// and copy spell.js to public/spell/. The .aff/.dic files in public/spell/ come from dictionary-en (en_US) and dictionary-en-gb (en_GB).
// Case Files spelling checker: US + British Hunspell dictionaries via nspell, loaded on demand.
import nspell from 'nspell';
let sp = null, p = null;
function load(base) {
  if (p) return p;
  p = Promise.all(['en_US.aff', 'en_US.dic', 'en_GB.aff', 'en_GB.dic'].map(f =>
    fetch(base + f, {credentials: 'same-origin'}).then(r => { if (!r.ok) throw new Error(f); return r.text(); })))
    .then(([ua, ud, ga, gd]) => { sp = [nspell(ua, ud), nspell(ga, gd)]; return true; });
  return p;
}
function correct(w) { return !!sp && sp.some(s => s.correct(w)); }
// Rank suggestions from both dictionaries: a swap of two neighbouring letters first (teh -> the), then fewest edits,
// then same capitalization as the student's word.
function dist(a, b) { const d = []; for (let i = 0; i <= a.length; i++) { d[i] = [i]; } for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { const c = a[i-1] === b[j-1] ? 0 : 1;
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + c);
    if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1); }
  return d[a.length][b.length]; }
function isSwap(a, b) { if (a.length !== b.length) return false; const diff = []; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diff.push(i);
  return diff.length === 2 && diff[1] === diff[0] + 1 && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]]; }
function suggest(w) { if (!sp) return ''; const seen = new Set(), all = [];
  sp.forEach(s => s.suggest(w).forEach((x, i) => { if (!seen.has(x)) { seen.add(x); all.push({x, i}); } }));
  if (!all.length) return ''; const lw = w.toLowerCase(), lowerIn = w === lw;
  const score = o => (isSwap(lw, o.x.toLowerCase()) ? 0.5 : dist(lw, o.x.toLowerCase())) + (lowerIn && o.x !== o.x.toLowerCase() ? 0.3 : 0);
  all.sort((a, b) => score(a) - score(b) || a.i - b.i); return all[0].x; }
window.CFSpell = {load, correct, suggest};
