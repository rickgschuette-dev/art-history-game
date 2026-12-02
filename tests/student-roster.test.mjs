import test from 'node:test';
import assert from 'node:assert/strict';
import { createStudentRoster } from '../netlify/functions/student-roster.mjs';

const url = 'https://example.test/.netlify/functions/student-roster';
const data = [
  { id: '1', display_name: 'Rob', teacher_id: 'teacher-a' },
  { id: '2', display_name: 'Maya', teacher_id: 'teacher-b' },
];
function handler(user) {
  return createStudentRoster({
    currentUser: async () => user,
    database: () => ({ sql: async (_strings, owner) => data.filter(s => s.teacher_id === owner).map(({ id, display_name }) => ({ id, display_name })) }),
  });
}
test('rejects unauthenticated and non-teacher requests', async () => {
  for (const user of [null, { id: 'teacher-a', roles: ['student'] }]) {
    const response = await handler(user)(new Request(url));
    assert.equal(response.status, 401);
  }
});
test('returns only the signed-in teacher’s students, regardless of request parameters', async () => {
  const response = await handler({ id: 'teacher-a', roles: ['teacher'] })(new Request(url + '?teacher_id=teacher-b'));
  assert.deepEqual((await response.json()).students, [{ id: '1', display_name: 'Rob' }]);
  assert.match(response.headers.get('cache-control'), /no-store/);
});
test('a teacher with no students receives an empty list', async () => {
  const response = await handler({ id: 'teacher-c', roles: ['teacher'] })(new Request(url));
  assert.deepEqual((await response.json()).students, []);
});
test('does not allow unsupported methods', async () => {
  const response = await handler({ id: 'teacher-a', roles: ['teacher'] })(new Request(url, { method: 'DELETE' }));
  assert.equal(response.status, 405);
});
test('creates a profile owned by the signed-in teacher', async () => {
  let inserted;
  const create = createStudentRoster({ currentUser: async () => ({ id: 'teacher-a', roles: ['teacher'] }), newId: () => 'new-id', database: () => ({ sql: async (_query, ...values) => { inserted = values; } }) });
  const response = await create(new Request(url, { method: 'POST', headers: { origin: 'https://example.test', 'content-type': 'application/json' }, body: JSON.stringify({ name: ' Rob ', teacher_id: 'teacher-b' }) }));
  assert.equal(response.status, 201);
  assert.deepEqual(inserted, ['new-id', 'teacher-a', 'Rob']);
});
test('rejects cross-origin requests and invalid names', async () => {
  const create = handler({ id: 'teacher-a', roles: ['teacher'] });
  let response = await create(new Request(url, { method: 'POST', headers: { origin: 'https://other.test', 'content-type': 'application/json' }, body: '{"name":"Rob"}' }));
  assert.equal(response.status, 403);
  response = await create(new Request(url, { method: 'POST', headers: { origin: 'https://example.test', 'content-type': 'application/json' }, body: '{"name":"  "}' }));
  assert.equal(response.status, 400);
});
