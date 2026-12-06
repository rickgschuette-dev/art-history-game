import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHomeschoolClass } from '../netlify/functions/homeschool-class.mjs';

const classA = '00000000-0000-4000-8000-000000000001';
const classB = '00000000-0000-4000-8000-000000000002';
function fixture() {
 const classes = [{ id: classA, teacher_id: 'a', name: 'A', unlocked: [] }, { id: classB, teacher_id: 'b', name: 'B', unlocked: ['journeyman'] }];
 const students = [{ id: '00000000-0000-4000-8000-000000000003', class_id: classB, display_name: 'Student B.', code: '0007', active: true, work: { cards: {} } }];
 const sessions = new Map();
 let calls = [];
 const db = { sql: async (parts, ...values) => {
  const query = parts.join('?').replace(/\s+/g, ' ').trim(); calls.push(query);
  if (query.startsWith('SELECT id, name, unlocked FROM homeschool_classes WHERE teacher_id')) return classes.filter(c => c.teacher_id === values[0]);
  if (query.startsWith('SELECT id, name, unlocked FROM homeschool_classes WHERE id')) return classes.filter(c => c.id === values[0] && c.teacher_id === values[1]);
  if (query.startsWith('UPDATE homeschool_classes')) { const c = classes.find(c => c.id === values[1] && c.teacher_id === values[2]); if (c) c.unlocked = JSON.parse(values[0]); return []; }
  if (query.startsWith('INSERT INTO homeschool_login_attempts')) return [{ attempts: 1 }];
  if (query.startsWith('SELECT s.id, s.display_name, s.work, c.unlocked FROM homeschool_students')) return students.filter(s => s.code === values[0] && s.active).map(s => ({ ...s, unlocked: classes.find(c => c.id === s.class_id).unlocked }));
  if (query.startsWith('INSERT INTO homeschool_student_sessions')) { sessions.set(values[0], values[1]); return []; }
  if (query.startsWith('SELECT s.id, s.display_name, s.work, c.unlocked FROM homeschool_student_sessions')) return students.filter(s => s.id === sessions.get(values[0]) && s.active).map(s => ({ ...s, unlocked: classes.find(c => c.id === s.class_id).unlocked }));
  if (query.startsWith('INSERT INTO homeschool_students')) {
   const special = query.includes("'9999'");
   let code = special ? '9999' : null;
   if (!special) for (let n = 1001; n <= 9998; n++) { if (!students.some(s => s.code === String(n))) { code = String(n); break; } }
   if (!code || students.some(s => s.code === code)) return [];
   const s = { id: values[0], class_id: values[1], display_name: values[2], code, work: { cards: {} }, active: true, reviewed_cards: {} }; students.push(s); return [s];
  }
  if (query.startsWith('SELECT id, display_name, code, work')) return [];
  if (query.startsWith('UPDATE homeschool_students SET active')) { const s=students.find(s=>s.id===values[1] && s.class_id===values[2]); if(!s)return []; s.active=values[0]; return [{ id:s.id }]; }
  if (query.startsWith('SELECT work FROM homeschool_students')) return students.filter(s=>s.id===values[0] && s.class_id===values[1] && s.active).map(s=>({ work:s.work }));
  throw Error('Unexpected query: ' + query);
 } };
 const handler = id => createHomeschoolClass({ database: () => db, currentUser: async () => id ? { id, email: id + '@example.test', roles: ['teacher'] } : null, developerEmail: () => ' A@EXAMPLE.TEST ' });
 return { classes, students, calls, handler };
}
function req(action, classId, method = 'GET', body) {
 const url = 'https://example.test/.netlify/functions/homeschool-class?action=' + action + (classId ? '&class=' + classId : '');
 return new Request(url, { method, headers: { origin: 'https://example.test', 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
}
test('teachers see only their own classes and cannot read or change another class', async () => {
 const { classes, handler } = fixture(), a = handler('a');
 assert.deepEqual((await (await a(req('classes'))).json()).classes.map(c => c.id), [classA]);
 assert.equal((await a(req('roster', classB))).status, 404);
 assert.equal((await a(req('roster', classB, 'POST', { name: 'Wrong class' }))).status, 404);
 assert.equal((await a(req('roster', classB, 'DELETE', { id: '00000000-0000-4000-8000-000000000003' }))).status, 404);
 assert.equal((await a(req('review', classB, 'POST', { studentId: '00000000-0000-4000-8000-000000000003', cardId: 'EM-01', fingerprint: 'a'.repeat(64) }))).status, 404);
 assert.equal((await a(req('roster', classA, 'DELETE', { id: '00000000-0000-4000-8000-000000000003' }))).status, 404);
 assert.equal((await a(req('review', classA, 'POST', { studentId: '00000000-0000-4000-8000-000000000003', cardId: 'EM-01', fingerprint: 'a'.repeat(64) }))).status, 404);
 assert.equal((await a(req('levels', classB, 'PUT', { unlocked: [] }))).status, 404);
 assert.deepEqual(classes[1].unlocked, ['journeyman']);
 assert.equal((await a(req('levels', classA, 'PUT', { unlocked: ['scholar'] }))).status, 200);
 assert.deepEqual(classes[0].unlocked, ['scholar']);
 assert.deepEqual(classes[1].unlocked, ['journeyman']);
});
test('class operations require teacher authentication and same-origin writes', async () => {
 const { handler } = fixture();
 assert.equal((await handler(null)(req('classes'))).status, 401);
 const cross = new Request('https://example.test/.netlify/functions/homeschool-class?action=classes', { method: 'POST', headers: { origin: 'https://other.test' }, body: '{}' });
 assert.equal((await handler('a')(cross)).status, 403);
});
test('a student code resolves the correct class levels and never uses a site-wide setting', async () => {
 const { handler } = fixture(), api = handler(null);
 const login = await api(req('login', null, 'POST', { code: '0007' }), { ip: '127.0.0.1' });
 assert.equal(login.status, 200); const payload = await login.json();
 assert.deepEqual(payload.unlocked, ['journeyman']);
 const sessionCookie = login.headers.get('set-cookie').split(';')[0];
 const request = new Request('https://example.test/.netlify/functions/homeschool-class?action=student-levels', { headers: { cookie: sessionCookie } });
 const levels = await api(request); assert.equal(levels.status, 200); assert.deepEqual((await levels.json()).unlocked, ['journeyman']);
});
test('developer code is restricted to the configured teacher and remains reserved', async () => {
 const { handler, students } = fixture(), a = handler('a'), b = handler('b');
 assert.equal((await (await a(req('classes'))).json()).can_assign_developer_code, true);
 assert.equal((await (await b(req('classes'))).json()).can_assign_developer_code, false);
 assert.equal((await b(req('roster', classB, 'POST', { name: 'Not developer', developer_code: true }))).status, 403);
 const created = await a(req('roster', classA, 'POST', { name: 'Developer', developer_code: true }));
 assert.equal(created.status, 201); assert.equal((await created.json()).student.code, '9999');
 students.find(s => s.code === '9999').active = false;
 assert.equal((await a(req('roster', classA, 'POST', { name: 'Second test', developer_code: true }))).status, 409);
});
test('ordinary codes fill the first 999 slots before advancing to the next prefix', async () => {
 const { handler, students } = fixture(), a = handler('a');
 const initial = await (await a(req('roster', classA, 'POST', { name: 'First' }))).json();
 assert.match(initial.student.code, /^1\d{3}$/); assert.notEqual(initial.student.code, '1000');
 for (let n = 1001; n <= 1998; n++) if (!students.some(s => s.code === String(n))) students.push({ code: String(n), active: false });
 const last = await (await a(req('roster', classA, 'POST', { name: 'Last first group' }))).json();
 assert.equal(last.student.code, '1999');
 const next = await (await a(req('roster', classA, 'POST', { name: 'Next group' }))).json();
 assert.match(next.student.code, /^2\d{3}$/); assert.notEqual(next.student.code, '9999');
});
