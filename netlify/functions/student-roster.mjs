import { getUser } from '@netlify/identity';
import { getDatabase } from '@netlify/database';

// Never accept a teacher identifier from the request: ownership comes from
// the authenticated session. No student data is returned for the old shared code.
export default async function studentRoster(request) {
  const headers = { 'Cache-Control': 'private, no-store' };
  if (request.method !== 'GET') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405, headers });
  }
  const teacher = await getUser();
  if (!teacher || !teacher.roles?.includes('teacher')) {
    return Response.json({ error: 'Teacher sign-in required.' }, { status: 401, headers });
  }
  try {
    const db = getDatabase();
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
}
