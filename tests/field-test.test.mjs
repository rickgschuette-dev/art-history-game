import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { createFieldTest } from '../netlify/functions/field-test.mjs';

test('one fictional student can save completed work for shared teacher review', async () => {
 const pg = new PGlite();
 await pg.exec(await readFile(new URL('../netlify/database/migrations/20261206150000_field_test.sql', import.meta.url), 'utf8'));
 const db = { sql: async (parts, ...values) => (await pg.query(parts.reduce((s, p, i) => s + (i ? '$' + i : '') + p, ''), values)).rows };
 const api = createFieldTest({ database: () => db, enabled: () => true });
 const request = (action, method = 'GET', body, session) => new Request('https://example.test/.netlify/functions/field-test?action=' + action, { method, headers: { origin: 'https://example.test', 'content-type': 'application/json', ...(session ? { cookie: session } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
 assert.equal((await createFieldTest({ database: () => db, enabled: () => false })(request('review'))).status, 503);
 assert.equal((await api(request('login', 'POST', { code: '1111' }))).status, 401);
 assert.equal((await api(request('work', 'PUT', { cards: {} }))).status, 401);
 const login = await api(request('login', 'POST', { code: '2468' }));
 assert.equal(login.status, 200); const session = login.headers.get('set-cookie').split(';')[0];
 const work = { cards: { 'EM-01': { complete: true, observations: { feature: { text: 'A fictional observation.' } } } } };
 assert.equal((await api(request('work', 'PUT', work, session))).status, 200);
 assert.deepEqual((await (await api(request('review'))).json()).work, work);
 assert.deepEqual((await (await api(request('session', 'GET', null, session))).json()).work, work);
 assert.equal((await api(request('logout', 'POST', {}, session))).status, 200);
 assert.equal((await api(request('session', 'GET', null, session))).status, 401);
 await pg.close();
});
