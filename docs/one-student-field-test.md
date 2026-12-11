# One-student field test

This is a temporary, isolated test. It does not read or change the multi-class records.

## Administrator setup

1. Keep Netlify's site-wide password protection enabled for the production site. Everyone who can pass that password can see the fictional student's completed work in Teacher Review. Do not use this workflow for real names or sensitive data.
2. Enable Netlify Database and set the environment variable `FIELD_TEST_ENABLED` to `true` with Functions scope for the production context only. Do not enable it on publicly accessible deploy previews.
3. Deploy the changes and confirm the database migration succeeded in the deploy log. Check student sign-in, case saving, and Teacher Review on the password-protected production site before sharing it.

## Student

Open the site with the shared site password. Under Student sign in, enter **2468**. Choose Novice, open an available period, and complete a case. Work saves to the fictional **Test Student** record. Use one device at a time; simultaneous edits are not merged.

## Teacher

Open the site with the same site password and select **Teacher Review**. Completed cases appear under Test Student. Use **Refresh work** to check for new cases. Email feedback to the project owner separately.

When the test is over, set `FIELD_TEST_ENABLED` to `false` and deploy again. The isolated test records remain stored; no multi-class records are removed.
