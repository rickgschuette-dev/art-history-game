# Homeschool class setup and test

This version separates classes by teacher account. The old shared-code trial records remain in their existing database tables; they are not automatically assigned to any teacher or shown in the new roster. An intentional import process is still needed if those records must be retained in the new interface.

## Before deployment

1. In the Netlify project, enable **Identity** and set registration to **Invite only**. This is essential: the Identity signup event assigns the `teacher` role to new Identity users. Never enable open signup with that event unless that behavior is intended.
2. Ensure Netlify Database is enabled. The new committed migration creates separate class, student, session and login-attempt tables; it does not copy or remove the old trial records.
3. Deploy the repository. The Netlify build bundles `src/teacher-identity.js` into `public/teacher-identity.js`. Check the deploy log for build and migration errors.
4. After the deploy succeeds, invite the teachers who should have accounts through the Netlify Identity dashboard. They choose a password from their invitation. The deployed signup event assigns the teacher role; role changes take effect on the next login or token refresh. If the role is not immediately visible after accepting an invitation, sign out and sign in again. Existing Identity users need the teacher role assigned separately.

Identity does not run under `netlify dev`, so invitation, sign-in, password recovery and server-side teacher authorization require verification on a deployed site. Deploy previews may include copies of production database data; do not share preview links if they contain student information.

## Test with fictional data first

1. Invite two test teacher accounts. Each signs in through **Teacher Review**, creates a differently named class and adds a fictional student. Each should see only their own classes and students.
2. Unlock Apprentice in the first class. Confirm the second class remains locked. Switch between classes owned by the same teacher and verify each retains its own settings.
3. Sign in with each student's code on the home page and verify the level tabs match that student's class. Complete a card and verify only the correct teacher's class sees the work and review notice.
4. Verify an unauthenticated visitor is directed to sign in before entering the curriculum. Curriculum files are static and this navigation gate is not a security boundary for the site's public assets.

Four-digit codes and per-address rate limiting are suitable for this limited test, not strong authentication against distributed guessing. Complete a security and child-data privacy review before inviting real families or collecting real student work. Concurrent edits from different devices are not merged.
