import { getDatabase } from '@netlify/database';
import { getUser } from '@netlify/identity';
import { randomUUID, randomBytes, createHash } from 'node:crypto';

const hash = value => createHash('sha256').update(value).digest('hex');
const headers = { 'Cache-Control': 'private, no-store' };
const json = (value, status = 200, extra = {}) => Response.json(value, { status, headers: { ...headers, ...extra } });
const isId = id => typeof id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
const cookie = req => (req.headers.get('cookie') || '').split(';').map(x => x.trim()).find(x => x.startsWith('homeschool_student='))?.slice('homeschool_student='.length) || '';
const complete = work => Object.fromEntries(Object.entries(work?.cards || {}).filter(([id, r]) => /^[A-Z]{2}-\d{2}$/.test(id) && r && (r.complete || r.points > 0)).map(([id, r]) => [id, hash(JSON.stringify(r))]));

// All teacher-owned operations check the authenticated owner in the SQL query.
export function createHomeschoolClass({ database = getDatabase, currentUser = getUser, developerEmail = () => typeof Netlify !== 'undefined' ? Netlify.env.get('DEVELOPER_TEACHER_EMAIL') : process.env.DEVELOPER_TEACHER_EMAIL } = {}) {
 return async function homeschoolClass(req, context = {}) {
  const action = new URL(req.url).searchParams.get('action');
  if (req.method !== 'GET' && req.headers.get('origin') !== new URL(req.url).origin) return json({ error: 'Request origin not allowed.' }, 403);
  try {
   const db = database();
   if (action === 'login' && req.method === 'POST') {
    const attempts = await db.sql`INSERT INTO homeschool_login_attempts (address_hash, attempts) VALUES (${hash(context.ip || 'unknown')}, 1)
      ON CONFLICT (address_hash) DO UPDATE SET attempts = CASE WHEN homeschool_login_attempts.window_start < now() - interval '15 minutes' THEN 1 ELSE homeschool_login_attempts.attempts + 1 END,
      window_start = CASE WHEN homeschool_login_attempts.window_start < now() - interval '15 minutes' THEN now() ELSE homeschool_login_attempts.window_start END RETURNING attempts`;
    if (attempts[0].attempts > 10) return json({ error: 'Too many attempts. Please try again in 15 minutes.' }, 429);
    const body = await req.json().catch(() => ({}));
    if (!/^\d{4}$/.test(body.code || '')) return json({ error: 'Enter your four-digit code.' }, 400);
    const rows = await db.sql`SELECT s.id, s.display_name, s.work, c.unlocked FROM homeschool_students s JOIN homeschool_classes c ON c.id = s.class_id WHERE s.code = ${body.code} AND s.active = true`;
    if (!rows.length) return json({ error: 'That code was not recognized. Ask your teacher for help.' }, 401);
    const token = randomBytes(32).toString('base64url');
    await db.sql`INSERT INTO homeschool_student_sessions (token_hash, student_id, expires_at) VALUES (${hash(token)}, ${rows[0].id}, now() + interval '30 days')`;
    return json({ student: { id: rows[0].id, name: rows[0].display_name }, work: rows[0].work, unlocked: rows[0].unlocked }, 200, { 'Set-Cookie': `homeschool_student=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000` });
   }
   if (action === 'logout' && req.method === 'POST') {
    const token = cookie(req); if (token) await db.sql`DELETE FROM homeschool_student_sessions WHERE token_hash = ${hash(token)}`;
    return json({ ok: true }, 200, { 'Set-Cookie': 'homeschool_student=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0' });
   }
   if (action === 'session' || action === 'work' || action === 'student-levels') {
    const token = cookie(req); if (!token) return json({ error: 'Sign in required.' }, 401);
    const rows = await db.sql`SELECT s.id, s.display_name, s.work, c.unlocked FROM homeschool_student_sessions x JOIN homeschool_students s ON s.id = x.student_id JOIN homeschool_classes c ON c.id = s.class_id WHERE x.token_hash = ${hash(token)} AND x.expires_at > now() AND s.active = true`;
    if (!rows.length) return json({ error: 'Sign in required.' }, 401);
    if (action === 'student-levels' && req.method === 'GET') return json({ unlocked: rows[0].unlocked });
    if (action === 'session' && req.method === 'GET') return json({ student: { id: rows[0].id, name: rows[0].display_name }, work: rows[0].work, unlocked: rows[0].unlocked });
    if (action === 'work' && req.method === 'PUT') {
     const text = await req.text(); if (text.length > 1000000) return json({ error: 'Work is too large to save.' }, 413);
     const body = JSON.parse(text); if (!body || !body.cards || typeof body.cards !== 'object' || Array.isArray(body.cards)) return json({ error: 'Invalid work.' }, 400);
     const updated = await db.sql`UPDATE homeschool_students SET work = ${JSON.stringify(body)}::jsonb, updated_at = now() WHERE id = ${rows[0].id} AND active = true RETURNING id`;
     return updated.length ? json({ ok: true }) : json({ error: 'Sign in required.' }, 401);
    }
    return json({ error: 'Method not allowed.' }, 405);
   }
   const teacher = await currentUser();
   if (!teacher || !teacher.roles?.includes('teacher')) return json({ error: 'Teacher sign-in required.' }, 401);
   const configuredEmail = developerEmail();
   const isDeveloper = !!(configuredEmail && teacher.email && configuredEmail.trim().toLowerCase() === teacher.email.trim().toLowerCase());
   if (action === 'classes' && req.method === 'GET') return json({ classes: await db.sql`SELECT id, name, unlocked FROM homeschool_classes WHERE teacher_id = ${teacher.id} ORDER BY created_at, id`, can_assign_developer_code: isDeveloper });
   if (action === 'classes' && req.method === 'POST') {
    const body = await req.json().catch(() => ({})), name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) return json({ error: 'Enter a class name.' }, 400);
    const rows = await db.sql`INSERT INTO homeschool_classes (id, teacher_id, name) VALUES (${randomUUID()}, ${teacher.id}, ${name}) RETURNING id, name, unlocked`;
    return json({ class: rows[0] }, 201);
   }
   const url = new URL(req.url), classId = url.searchParams.get('class');
   if (!isId(classId)) return json({ error: 'Select a class.' }, 400);
   const owned = await db.sql`SELECT id, name, unlocked FROM homeschool_classes WHERE id = ${classId} AND teacher_id = ${teacher.id}`;
   if (!owned.length) return json({ error: 'Class not found.' }, 404);
   if (action === 'levels' && req.method === 'GET') return json({ unlocked: owned[0].unlocked });
   if (action === 'levels' && req.method === 'PUT') {
    const body = await req.json().catch(() => ({}));
    if (!Array.isArray(body.unlocked) || body.unlocked.some(x => !['journeyman', 'scholar', 'maestro'].includes(x))) return json({ error: 'Invalid levels.' }, 400);
    await db.sql`UPDATE homeschool_classes SET unlocked = ${JSON.stringify(body.unlocked)}::jsonb WHERE id = ${classId} AND teacher_id = ${teacher.id}`;
    return json({ ok: true });
   }
   if (action === 'roster' && req.method === 'GET') {
    const students = await db.sql`SELECT id, display_name, code, work, active, reviewed_cards FROM homeschool_students WHERE class_id = ${classId} ORDER BY active DESC, display_name, id`;
    return json({ students: students.map(s => ({ ...s, completed_cards: complete(s.work) })) });
   }
   if (action === 'roster' && req.method === 'POST') {
    const body = await req.json().catch(() => ({})), name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) return json({ error: 'Enter a student name.' }, 400);
    if (body.developer_code === true) {
     if (!isDeveloper) return json({ error: 'The developer test code is reserved.' }, 403);
     const rows = await db.sql`INSERT INTO homeschool_students (id, class_id, display_name, code) VALUES (${randomUUID()}, ${classId}, ${name}, '9999') ON CONFLICT (code) DO NOTHING RETURNING id, display_name, code, work, active, reviewed_cards`;
     return rows.length ? json({ student: rows[0] }, 201) : json({ error: 'The developer test code is already assigned. Check your class rosters or contact the administrator.' }, 409);
    }
    for (let i = 0; i < 100; i++) {
     const rows = await db.sql`INSERT INTO homeschool_students (id, class_id, display_name, code)
      SELECT ${randomUUID()}, ${classId}, ${name}, candidate.code::text
      FROM generate_series(1001, 9998) AS candidate(code)
      WHERE NOT EXISTS (SELECT 1 FROM homeschool_students existing WHERE existing.code = candidate.code::text)
      ORDER BY candidate.code / 1000, random()
      LIMIT 1 ON CONFLICT (code) DO NOTHING RETURNING id, display_name, code, work, active, reviewed_cards`;
     if (rows.length) return json({ student: rows[0] }, 201);
    }
    return json({ error: 'No student code could be assigned. Please try again or contact the administrator.' }, 503);
   }
   if (action === 'roster' && (req.method === 'PUT' || req.method === 'DELETE')) {
    const body = await req.json().catch(() => ({})); if (!isId(body.id)) return json({ error: 'Invalid student.' }, 400);
    const rows = await db.sql`UPDATE homeschool_students SET active = ${req.method === 'PUT'} WHERE id = ${body.id} AND class_id = ${classId} RETURNING id`;
    return rows.length ? json({ ok: true }) : json({ error: 'Student not found.' }, 404);
   }
   if (action === 'review' && req.method === 'POST') {
    const body = await req.json().catch(() => ({}));
    if (!isId(body.studentId) || !/^[A-Z]{2}-\d{2}$/.test(body.cardId || '') || !/^[a-f0-9]{64}$/.test(body.fingerprint || '')) return json({ error: 'Invalid review.' }, 400);
    const rows = await db.sql`SELECT work FROM homeschool_students WHERE id = ${body.studentId} AND class_id = ${classId} AND active = true`;
    if (!rows.length) return json({ error: 'Student not found.' }, 404);
    if (complete(rows[0].work)[body.cardId] !== body.fingerprint) return json({ error: 'This work changed. Refresh and review it again.' }, 409);
    const updated = await db.sql`UPDATE homeschool_students SET reviewed_cards = jsonb_set(reviewed_cards, ARRAY[${body.cardId}]::text[], to_jsonb(${body.fingerprint}::text), true) WHERE id = ${body.studentId} AND class_id = ${classId} AND active = true AND work = ${JSON.stringify(rows[0].work)}::jsonb RETURNING id`;
    return updated.length ? json({ ok: true }) : json({ error: 'This work changed. Refresh and review it again.' }, 409);
   }
   return json({ error: 'Not found.' }, 404);
  } catch (error) { console.error('Homeschool class error', error); return json({ error: 'Class data is temporarily unavailable.' }, 503); }
 };
}
export default createHomeschoolClass();
