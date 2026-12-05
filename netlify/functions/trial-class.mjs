import { getDatabase } from '@netlify/database';
import { randomUUID, randomInt, randomBytes, createHash } from 'node:crypto';
import teacherSession from './teacher-session.mjs';

const headers = { 'Cache-Control': 'private, no-store' };
const json = (data, status = 200, extra = {}) => Response.json(data, { status, headers: { ...headers, ...extra } });
const hash = value => createHash('sha256').update(value).digest('hex');
const cookie = request => (request.headers.get('cookie') || '').split(';').map(s => s.trim()).find(s => s.startsWith('trial_student='))?.slice(14) || '';
const expired = 'trial_student=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0';
function completedCards(work) {
 const cards = work?.cards || {};
 return Object.fromEntries(Object.entries(cards).filter(([id, record]) => /^[A-Z]{2}-\d{2}$/.test(id) && record && (record.complete || record.points > 0)).map(([id, record]) => [id, hash(JSON.stringify(record))]));
}

export function createTrialClass({ database = getDatabase, teacher = teacherSession } = {}) {
 return async function trialClass(request, context = {}) {
  const action = new URL(request.url).searchParams.get('action');
  if (request.method !== 'GET') {
   if (request.headers.get('origin') !== new URL(request.url).origin) return json({ error: 'Request origin not allowed.' }, 403);
  }
  try {
   const db = database();
   if (action === 'levels') {
    if (request.method === 'GET') { const rows = await db.sql`SELECT unlocked FROM trial_settings WHERE id = 1`; return json({ unlocked: rows[0]?.unlocked || [] }); }
    if (request.method === 'PUT') {
     const auth = await teacher(request); if (!auth.ok) return json({ error: 'Teacher sign-in required.' }, 401);
     const body = await request.json().catch(() => ({}));
     if (!Array.isArray(body.unlocked) || body.unlocked.some(x => !['journeyman','scholar','maestro'].includes(x))) return json({ error: 'Invalid levels.' }, 400);
     await db.sql`UPDATE trial_settings SET unlocked = ${JSON.stringify(body.unlocked)}::jsonb WHERE id = 1`;
     return json({ ok: true });
    }
   }
   if (action === 'login' && request.method === 'POST') {
    const address = context.ip || 'unknown';
    const attempts = await db.sql`INSERT INTO trial_login_attempts (address_hash, attempts) VALUES (${hash(address)}, 1)
      ON CONFLICT (address_hash) DO UPDATE SET attempts = CASE WHEN trial_login_attempts.window_start < now() - interval '15 minutes' THEN 1 ELSE trial_login_attempts.attempts + 1 END,
      window_start = CASE WHEN trial_login_attempts.window_start < now() - interval '15 minutes' THEN now() ELSE trial_login_attempts.window_start END RETURNING attempts`;
    if (attempts[0].attempts > 10) return json({ error: 'Too many attempts. Please try again in 15 minutes.' }, 429);
    const body = await request.json().catch(() => ({}));
    if (!/^\d{4}$/.test(body.code || '')) return json({ error: 'Enter your four-digit code.' }, 400);
    const rows = await db.sql`SELECT id, display_name, work FROM trial_students WHERE code = ${body.code} AND active = true`;
    if (!rows.length) return json({ error: 'That code was not recognized. Ask your teacher for help.' }, 401);
    const token = randomBytes(32).toString('base64url');
    await db.sql`INSERT INTO trial_student_sessions (token_hash, student_id, expires_at) VALUES (${hash(token)}, ${rows[0].id}, now() + interval '30 days')`;
    return json({ student: { id: rows[0].id, name: rows[0].display_name }, work: rows[0].work }, 200, { 'Set-Cookie': `trial_student=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000` });
   }
   if (action === 'logout' && request.method === 'POST') {
    const token = cookie(request); if (token) await db.sql`DELETE FROM trial_student_sessions WHERE token_hash = ${hash(token)}`;
    return json({ ok: true }, 200, { 'Set-Cookie': expired });
   }
   if (action === 'session' || action === 'work') {
    const token = cookie(request);
    if (!token) return json({ error: 'Sign in required.' }, 401);
    const rows = await db.sql`SELECT s.id, s.display_name, s.work FROM trial_student_sessions x JOIN trial_students s ON s.id = x.student_id WHERE x.token_hash = ${hash(token)} AND x.expires_at > now() AND s.active = true`;
    if (!rows.length) return json({ error: 'Sign in required.' }, 401);
    if (action === 'session' && request.method === 'GET') return json({ student: { id: rows[0].id, name: rows[0].display_name }, work: rows[0].work });
    if (action === 'work' && request.method === 'PUT') {
     const text = await request.text(); if (text.length > 1000000) return json({ error: 'Work is too large to save.' }, 413);
     const body = JSON.parse(text); if (!body || !body.cards || typeof body.cards !== 'object' || Array.isArray(body.cards)) return json({ error: 'Invalid work.' }, 400);
     await db.sql`UPDATE trial_students SET work = ${JSON.stringify(body)}::jsonb, updated_at = now() WHERE id = ${rows[0].id} AND active = true`;
     return json({ ok: true });
    }
    return json({ error: 'Method not allowed.' }, 405);
   }
   if (action === 'roster') {
    const auth = await teacher(request); if (!auth.ok) return json({ error: 'Teacher sign-in required.' }, 401);
    if (request.method === 'GET') {
     const students = await db.sql`SELECT id, display_name, code, work, active, reviewed_cards FROM trial_students ORDER BY active DESC, display_name, id`;
     return json({ students: students.map(s => ({ ...s, completed_cards: completedCards(s.work) })) });
    }
    if (request.method === 'POST') {
     const body = await request.json().catch(() => ({})); const name = typeof body.name === 'string' ? body.name.trim() : '';
     if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) return json({ error: 'Enter a student name.' }, 400);
     for (let i = 0; i < 100; i++) {
      const code = String(randomInt(10000)).padStart(4, '0');
      const inserted = await db.sql`INSERT INTO trial_students (id, display_name, code) VALUES (${randomUUID()}, ${name}, ${code}) ON CONFLICT (code) DO NOTHING RETURNING id, display_name, code, work`;
      if (inserted.length) return json({ student: inserted[0] }, 201);
     }
     return json({ error: 'Could not assign a code. Please try again.' }, 503);
    }
    if (request.method === 'DELETE') {
     const body = await request.json().catch(() => ({}));
     if (!/^[0-9a-f-]{36}$/i.test(body.id || '')) return json({ error: 'Invalid student.' }, 400);
     await db.sql`UPDATE trial_students SET active = false WHERE id = ${body.id}`;
     return json({ ok: true });
    }
    if (request.method === 'PUT') {
     const body = await request.json().catch(() => ({}));
     if (!/^[0-9a-f-]{36}$/i.test(body.id || '')) return json({ error: 'Invalid student.' }, 400);
     await db.sql`UPDATE trial_students SET active = true WHERE id = ${body.id}`;
     return json({ ok: true });
    }
   }
   if (action === 'review' && request.method === 'POST') {
    const auth = await teacher(request); if (!auth.ok) return json({ error: 'Teacher sign-in required.' }, 401);
    const body = await request.json().catch(() => ({}));
    if (!/^[0-9a-f-]{36}$/i.test(body.studentId || '') || !/^[A-Z]{2}-\d{2}$/.test(body.cardId || '') || !/^[a-f0-9]{64}$/.test(body.fingerprint || '')) return json({ error: 'Invalid review.' }, 400);
    const rows = await db.sql`SELECT work FROM trial_students WHERE id = ${body.studentId} AND active = true`;
    if (!rows.length) return json({ error: 'Student not found.' }, 404);
    const work = rows[0].work;
    if (completedCards(work)[body.cardId] !== body.fingerprint) return json({ error: 'This work changed. Refresh and review it again.' }, 409);
    const updated = await db.sql`UPDATE trial_students SET reviewed_cards = jsonb_set(reviewed_cards, ARRAY[${body.cardId}]::text[], to_jsonb(${body.fingerprint}::text), true) WHERE id = ${body.studentId} AND active = true AND work = ${JSON.stringify(work)}::jsonb RETURNING id`;
    if (!updated.length) return json({ error: 'This work changed. Refresh and review it again.' }, 409);
    return json({ ok: true });
   }
   return json({ error: 'Not found.' }, 404);
  } catch (error) { console.error('Trial class error', error); return json({ error: 'Class data is temporarily unavailable.' }, 503); }
 };
}
export default createTrialClass();
