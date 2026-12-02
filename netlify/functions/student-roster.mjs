import { getUser } from '@netlify/identity';
import { getDatabase } from '@netlify/database';
import { randomUUID } from 'node:crypto';

// Never accept a teacher identifier from the request: ownership comes from
// the authenticated session. No student data is returned for the old shared code.
export function createStudentRoster({ currentUser, database, newId = randomUUID }) {
 return async function studentRoster(request) {
  const headers = { 'Cache-Control': 'private, no-store' };
  if (request.method !== 'GET' && request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405, headers });
  }
  const teacher = await currentUser();
  if (!teacher || !teacher.roles?.includes('teacher')) {
    return Response.json({ error: 'Teacher sign-in required.' }, { status: 401, headers });
  }
  if (request.method === 'POST') {
    // Cookie-authenticated writes must originate from this site.
    const origin = request.headers.get('origin');
    if (!origin || origin !== new URL(request.url).origin) {
      return Response.json({ error: 'Request origin not allowed.' }, { status: 403, headers });
    }
    if (!(request.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) {
      return Response.json({ error: 'Expected JSON.' }, { status: 415, headers });
    }
    const length = Number(request.headers.get('content-length') || 0);
    if (length > 2048) return Response.json({ error: 'Request too large.' }, { status: 413, headers });
    let body;
    try {
      const text = await request.text();
      if (text.length > 2048) return Response.json({ error: 'Request too large.' }, { status: 413, headers });
      body = JSON.parse(text);
    } catch {
      return Response.json({ error: 'Invalid request.' }, { status: 400, headers });
    }
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) {
      return Response.json({ error: 'Enter a student name of up to 100 characters.' }, { status: 400, headers });
    }
    try {
      const db = database();
      const id = newId();
      await db.sql`INSERT INTO student_profiles (id, teacher_id, display_name) VALUES (${id}, ${teacher.id}, ${name})`;
      return Response.json({ student: { id, display_name: name } }, { status: 201, headers });
    } catch {
      return Response.json({ error: 'Student profile could not be created.' }, { status: 503, headers });
    }
  }
  try {
    const db = database();
    const students = await db.sql`
      SELECT id, display_name
      FROM student_profiles
      WHERE teacher_id = ${teacher.id}
      ORDER BY display_name, id
    `;
    return Response.json({ students }, { headers });
  } catch {
    return Response.json({ error: 'Student progress is temporarily unavailable.' }, { status: 503, headers });
  }
 };
}

export default createStudentRoster({ currentUser: getUser, database: getDatabase });
