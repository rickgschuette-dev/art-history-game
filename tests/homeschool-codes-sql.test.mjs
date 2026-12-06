import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { createHomeschoolClass } from '../netlify/functions/homeschool-class.mjs';

test('database allocation reserves the developer code and crosses the rollout boundary without reuse', async t => {
 const pg = new PGlite();
 t.after(() => pg.close());
 await pg.exec(await readFile(new URL('../netlify/database/migrations/20261205120000_homeschool_classes.sql', import.meta.url), 'utf8'));
 const classId = 'f0000000-0000-4000-8000-000000000001';
 await pg.query('INSERT INTO homeschool_classes (id, teacher_id, name) VALUES ($1, $2, $3)', [classId, 'teacher-a', 'Test']);
 // Fill all but the last first-group code. Inactive records remain reserved too.
 await pg.query(`INSERT INTO homeschool_students (id, class_id, display_name, code, active)
   SELECT ('00000000-0000-4000-8000-' || lpad(n::text, 12, '0'))::uuid, $1, 'Example', n::text, false
   FROM generate_series(1001, 1998) n`, [classId]);
 const database = () => ({ sql: async (parts, ...values) => {
  let query = parts[0]; for (let i = 0; i < values.length; i++) query += '$' + (i + 1) + parts[i + 1];
  return (await pg.query(query, values)).rows;
 } });
 const api = createHomeschoolClass({ database, currentUser: async () => ({ id: 'teacher-a', email: 'owner@example.test', roles: ['teacher'] }), developerEmail: () => 'owner@example.test' });
 const add = (name, developer_code = false) => api(new Request('https://example.test/.netlify/functions/homeschool-class?action=roster&class=' + classId, { method: 'POST', headers: { origin: 'https://example.test', 'content-type': 'application/json' }, body: JSON.stringify({ name, developer_code }) }));
 const owner = await add('Developer', true); assert.equal(owner.status, 201); assert.equal((await owner.json()).student.code, '9999');
 assert.equal((await add('Developer again', true)).status, 409);
 const last = await add('Last'); assert.equal(last.status, 201); assert.equal((await last.json()).student.code, '1999');
 const results = await Promise.all(Array.from({ length: 8 }, (_, i) => add('Next ' + i)));
 const codes = await Promise.all(results.map(async response => { assert.equal(response.status, 201); return (await response.json()).student.code; }));
 assert.equal(new Set(codes).size, codes.length);
 assert.ok(codes.every(code => /^2\d{3}$/.test(code)));
});
