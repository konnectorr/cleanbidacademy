# Database

## Local and published schema
`migrations/001_init.sql` creates users, sessions, courses, modules, lessons, enrollments, progress, notes, assignments, exam questions, attempts, answers, certificates, orders, coupons, webhook events, refunds, leads, email log, consent, resources, blog posts, applications, support tickets, tool saves, quiz results, promotions, settings, audit logs, and verification attempts.

Indexes cover sessions, enrollments, progress, orders, certificates, exam attempts, leads, email, audit, and verification rate limits.

## Seed
`src/lib/seed.ts` runs when the courses table is empty. It loads catalog, lessons, exam bank, blog, resources, and coupons. Local development also creates demo accounts and writes generated passwords to `.data/demo-credentials.txt`. A published database does not create those login accounts.

## Supabase
`supabase/migrations/001_schema.sql` is a production draft with foreign keys, indexes, and RLS policies. It has not been applied to a live Supabase project.

## Demo certificate IDs
- `CB-DEMOVALID`
- `CB-DEMOREVOKE`
