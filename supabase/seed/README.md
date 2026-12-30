# Supabase seed

Local and staging seed data is applied by `src/lib/seed.ts` when the users table is empty.

Local demo accounts are created only when the app is not running as a published host. Their generated passwords are written to the gitignored file `.data/demo-credentials.txt`.

Do not commit passwords. Do not reuse local demo passwords in production.
