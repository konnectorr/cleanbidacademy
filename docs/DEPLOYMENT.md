# Deployment

## Staging on this machine
The app runs with `npm run dev` and PGlite. No production credentials are required.

## Published app database
`cursor-app.json` declares Postgres. The host sets `DATABASE_URL`. The app applies pending files in `migrations/` before the first Postgres query, including during `next build`. `npm run build` also runs `scripts/migrate.mjs` after the Next.js build.

## Environment
- `DATABASE_URL`: published Postgres. Do not commit it.
- `STRIPE_SECRET_KEY`: optional, test mode only. Live keys are ignored by the sandbox path.
- External email provider: not connected.

## Supabase
Apply `supabase/migrations/001_schema.sql` only after a founder creates the project and reviews RLS. The local app does not require Supabase.

## Safety
Keep live payments and external email off until founder review.
