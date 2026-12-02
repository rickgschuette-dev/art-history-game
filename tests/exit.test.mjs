import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const code = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const goodbye = code.match(/function goodbye\(\)\{[^\n]+/)[0];
function render(storage) {
  const app = { innerHTML: '' };
  const context = { app, localStorage: storage, store: { cards: { 'EM-01': { complete: true } } }, KEY: 'ahg.v1' };
  vm.runInNewContext(goodbye + ';goodbye()', context);
  return app.innerHTML;
}
test('exit confirms saving only after the work is stored', () => {
  let value;
  const html = render({ setItem: (_key, data) => { value = data; }, getItem: () => value });
  assert.match(html, /Your work has been saved/);
  assert.equal(JSON.parse(value).cards['EM-01'].complete, true);
});
test('exit reports a storage failure without a false success', () => {
  const html = render({ setItem: () => { throw new Error('storage denied'); } });
  assert.match(html, /could not save your work/);
  assert.doesNotMatch(html, /Your work has been saved/);
});
