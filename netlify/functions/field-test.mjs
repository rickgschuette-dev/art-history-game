import { getDatabase } from '@netlify/database';
import { createHash, randomBytes } from 'node:crypto';

const hash = value => createHash('sha256').update(value).digest('hex');
const json = (value, status = 200, extra = {}) => Response.json(value, { status, headers: { 'Cache-Control': 'private, no-store', ...extra } });
const cookie = req => (req.headers.get('cookie') || '').split(';').map(s => s.trim()).find(s => s.startsWith('field_student='))?.slice('field_student='.length) || '';

// This endpoint is for fictional test work only and must remain behind Netlify's
// site-wide password protection. It never reads the multi-class student tables.
export function createFieldTest({ database = getDatabase, enabled = () => (globalThis.Netlify?.env?.get('FIELD_TEST_ENABLED') || process.env.FIELD_TEST_ENABLED) === 'true' } = {}) {
 return async function fieldTest(req) {
  if (!enabled()) return json({ error: 'The field test is not configured yet.' }, 503);
  const action = new URL(req.url).searchParams.get('action');
  if (req.method !== 'GET' && req.headers.get('origin') !== new URL(req.url).origin) return json({ error: 'Request origin not allowed.' }, 403);
  try {
   const db = database();
   if (action === 'login' && req.method === 'POST') {
    const body = await req.json().catch(() => ({}));
    if (body.code !== '2468') return json({ error: 'That code was not recognized. Please try again.' }, 401);
    const token = randomBytes(32).toString('base64url');
    await db.sql`INSERT INTO field_test_sessions (token_hash, expires_at) VALUES (${hash(token)}, now() + interval '30 days')`;
    const rows = await db.sql`SELECT work FROM field_test_work WHERE id = 1`;
    if (!rows.length) return json({ error: 'The field test is not ready.' }, 503);
    return json({ student: { id: 'field-test', name: 'Test Student' }, work: rows[0].work, unlocked: [] }, 200, { 'Set-Cookie': `field_student=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000` });
   }
   if (action === 'logout' && req.method === 'POST') {
    const token = cookie(req); if (token) await db.sql`DELETE FROM field_test_sessions WHERE token_hash = ${hash(token)}`;
    return json({ ok: true }, 200, { 'Set-Cookie': 'field_student=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0' });
   }
   if (action === 'review' && req.method === 'GET') {
    const rows = await db.sql`SELECT work FROM field_test_work WHERE id = 1`;
    return rows.length ? json({ work: rows[0].work }) : json({ error: 'The field test is not ready.' }, 503);
   }
   if (['session', 'student-levels', 'work'].includes(action)) {
    const token = cookie(req);
    if (!token) return json({ error: 'Sign in required.' }, 401);
    const sessions = await db.sql`SELECT token_hash FROM field_test_sessions WHERE token_hash = ${hash(token)} AND expires_at > now()`;
    if (!sessions.length) return json({ error: 'Sign in required.' }, 401);
    if (action === 'student-levels' && req.method === 'GET') return json({ unlocked: [] });
    if (action === 'session' && req.method === 'GET') {
     const rows = await db.sql`SELECT work FROM field_test_work WHERE id = 1`;
     return rows.length ? json({ student: { id: 'field-test', name: 'Test Student' }, work: rows[0].work, unlocked: [] }) : json({ error: 'The field test is not ready.' }, 503);
    }
    if (action === 'work' && req.method === 'PUT') {
     const text = await req.text(); if (text.length > 1000000) return json({ error: 'Work is too large to save.' }, 413);
     const body = JSON.parse(text); if (!body || !body.cards || typeof body.cards !== 'object' || Array.isArray(body.cards)) return json({ error: 'Invalid work.' }, 400);
     await db.sql`UPDATE field_test_work SET work = ${JSON.stringify(body)}::jsonb, updated_at = now() WHERE id = 1`;
     return json({ ok: true });
    }
   }
   return json({ error: 'Not found.' }, 404);
  } catch (error) { console.error('Field test error', error); return json({ error: 'Test work is temporarily unavailable.' }, 503); }
 };
}
export default createFieldTest();
