# Single-class live trial

This is a private, one-class trial for the developer acting as teacher and student. It is not a school-ready authentication system. Use fictional names and work during the trial. All people with the shared Teacher Review code can see and manage the same class. Student codes have only four digits; the per-address attempt limit is not a substitute for a production security review.

## Deploy

1. Keep the existing `TEACHER_ACCESS_CODE` environment variable available to Netlify Functions.
2. The project depends on `@netlify/database`; Netlify Database must be available for the project. The committed migrations create the test-class tables on deployment. Check the deploy log for database provisioning and migration errors.
3. Push the changes and wait for the production deploy to finish. If the database is not provisioned or the deploy fails, consult the Netlify project's Data & Storage / Database screen and deploy log before testing.

## Test

1. Open Teacher Review and enter the existing teacher code. Add a fictional student and note the four-digit code next to their name.
2. Return home, enter the student code, and check the signed-in name. Open a Novice card, record an observation, and wait for the status to say **Saved**.
3. Open Teacher Review and select **View work** for the student. Verify the observation appears. On another browser or device, enter the same student code and verify the work returns.
4. Test removing and restoring the student. Removed students cannot sign in; their work remains available in the teacher roster.
5. The teacher can open or lock the higher-level tabs. The content of those levels remains in development.

If saving fails, the browser keeps a pending local copy and retries while the page remains open. Do not clear site storage or switch devices until it reports **Saved**. Simultaneous editing on multiple devices is not reconciled: the most recent whole-record save can replace another device's changes. This trial has not yet been verified against the live Netlify database.
