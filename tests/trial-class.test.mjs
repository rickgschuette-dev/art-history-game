import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createTrialClass } from '../netlify/functions/trial-class.mjs';

function setup(authorized = true) {
 const state = { students: [], sessions: new Map(), attempts: 0, levels: [] };
 const db = { sql: async (parts, ...v) => {
  const q = parts.join('?').replace(/\s+/g, ' ').trim();
  if (q.startsWith('INSERT INTO trial_login_attempts')) return [{ attempts: ++state.attempts }];
  if (q.startsWith('INSERT INTO trial_students')) { const s = { id: v[0], display_name: v[1], code: v[2], work: { cards: {} }, reviewed_cards: {}, active: true }; state.students.push(s); return [s]; }
  if (q.startsWith('SELECT id, display_name, code, work')) return state.students;
  if (q.startsWith('SELECT id, display_name, work FROM trial_students')) return state.students.filter(s => s.code === v[0] && s.active);
  if (q.startsWith('INSERT INTO trial_student_sessions')) { state.sessions.set(v[0], v[1]); return []; }
  if (q.startsWith('SELECT s.id')) return state.students.filter(s => s.id === state.sessions.get(v[0]) && s.active);
  if (q.startsWith('UPDATE trial_students SET work')) { state.students.find(s => s.id === v[1]).work = JSON.parse(v[0]); return []; }
  if (q.startsWith('UPDATE trial_students SET active')) { state.students.find(s => s.id === v[0]).active = q.includes('active = true'); return []; }
  if (q.startsWith('SELECT work FROM trial_students')) return state.students.filter(s => s.id === v[0] && s.active).map(s => ({ work: s.work }));
  if (q.startsWith('UPDATE trial_students SET reviewed_cards')) { const s=state.students.find(s=>s.id===v[2] && s.active); if(!s || JSON.stringify(s.work)!==v[3]) return []; s.reviewed_cards[v[0]]=v[1]; return [{ id:s.id }]; }
  if (q.startsWith('SELECT unlocked')) return [{ unlocked: state.levels }];
  if (q.startsWith('UPDATE trial_settings')) { state.levels = JSON.parse(v[0]); return []; }
  if (q.startsWith('DELETE FROM trial_student_sessions')) { state.sessions.delete(v[0]); return []; }
  throw new Error('Unexpected query: ' + q);
 } };
 return { state, handler: createTrialClass({ database: () => db, teacher: async () => new Response(null, { status: authorized ? 200 : 401 }) }) };
}
function req(action, method = 'GET', body, cookie) {
 const headers = { origin: 'https://example.test' }; if (body) headers['content-type'] = 'application/json'; if (cookie) headers.cookie = cookie;
 return new Request('https://example.test/.netlify/functions/trial-class?action=' + action, { method, headers, body: body ? JSON.stringify(body) : undefined });
}
test('teacher creates a student, student saves work, and teacher can review it', async () => {
 const { handler } = setup();
 const created = await handler(req('roster', 'POST', { name: 'Emma R.' })); assert.equal(created.status, 201);
 const student = (await created.json()).student; assert.match(student.code, /^\d{4}$/);
 const login = await handler(req('login', 'POST', { code: student.code }), { ip: '127.0.0.1' }); assert.equal(login.status, 200);
 const session = login.headers.get('set-cookie').split(';')[0];
 assert.equal((await handler(req('work', 'PUT', { cards: { 'EM-01': { complete: true } } }, session))).status, 200);
 const roster = await (await handler(req('roster'))).json(); assert.equal(roster.students[0].work.cards['EM-01'].complete, true);
 assert.equal((await handler(req('roster', 'DELETE', { id: student.id }))).status, 200);
 assert.equal((await handler(req('session', 'GET', undefined, session))).status, 401);
 assert.equal((await handler(req('roster', 'PUT', { id: student.id }))).status, 200);
 assert.equal((await handler(req('session', 'GET', undefined, session))).status, 200);
});
test('roster, level changes and student work require the correct session', async () => {
 const { handler } = setup(false);
 assert.equal((await handler(req('roster'))).status, 401);
 assert.equal((await handler(req('levels', 'PUT', { unlocked: ['journeyman'] }))).status, 401);
 assert.equal((await handler(req('work', 'PUT', { cards: {} }))).status, 401);
});
test('login attempts are limited', async () => {
 const { handler } = setup(); let response;
 for (let i = 0; i < 11; i++) response = await handler(req('login', 'POST', { code: '0000' }), { ip: '127.0.0.1' });
 assert.equal(response.status, 429);
});
test('only completed cards are marked new, and explicit review persists until work changes', async () => {
 const { handler }=setup();
 const student=(await (await handler(req('roster','POST',{name:'Emma R.'}))).json()).student;
 const login=await handler(req('login','POST',{code:student.code}),{ip:'127.0.0.1'}), session=login.headers.get('set-cookie').split(';')[0];
 await handler(req('work','PUT',{cards:{'EM-01':{complete:true,answer:'First'},'EM-02':{complete:false}}},session));
 let roster=(await (await handler(req('roster'))).json()).students[0];
 assert.deepEqual(Object.keys(roster.completed_cards),['EM-01']);
 const fingerprint=roster.completed_cards['EM-01'];
 assert.equal((await handler(req('review','POST',{studentId:student.id,cardId:'EM-01',fingerprint}))).status,200);
 roster=(await (await handler(req('roster'))).json()).students[0];assert.equal(roster.reviewed_cards['EM-01'],fingerprint);
 await handler(req('work','PUT',{cards:{'EM-01':{complete:true,answer:'Changed'}}},session));
 roster=(await (await handler(req('roster'))).json()).students[0];assert.notEqual(roster.completed_cards['EM-01'],roster.reviewed_cards['EM-01']);
 assert.equal((await handler(req('review','POST',{studentId:student.id,cardId:'EM-01',fingerprint}))).status,409);
 const unauthorized=setup(false);assert.equal((await unauthorized.handler(req('review','POST',{studentId:student.id,cardId:'EM-01',fingerprint}))).status,401);
});
