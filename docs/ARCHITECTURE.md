# Architecture

## App
Next.js App Router, TypeScript, Tailwind CSS, and accessible form controls. Server Components read the database. Server Actions handle registration, checkout, lessons, exams, and admin grading.

## Data
- Production-shaped schema: `migrations/001_init.sql`
- Supabase draft with RLS: `supabase/migrations/001_schema.sql`
- Local adapter: PGlite, a PostgreSQL-compatible embedded database, stored in `.pglite/`
- Published adapter: Postgres via `DATABASE_URL` when `cursor-app.json` declares a database

The request asked for a SQLite/JSON sandbox. This build uses PGlite instead so the same SQL runs locally and on Postgres without a second schema dialect. No external credentials are required for staging.

## Auth
Email and password with scrypt hashes. Session token in an HTTP-only cookie. Roles: owner, admin, instructor, editor, support, finance, student.

## Payments
Sandbox checkout simulator is the default. Live payments stay disabled. Stripe is used only if a test-mode secret is present; this staging environment does not set one.

## Email
All sequences write to `email_log` with status `sandbox_logged`. Nothing is sent to an external provider.

## Files
Certificate and quote PDFs are generated with pdf-lib. The bid workbook is generated with ExcelJS formulas.
