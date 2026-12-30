# Operations

## Local run
```bash
npm install
env -u DATABASE_URL npm run dev
```

## Demo accounts
Staging only. Do not reuse these passwords in production.

| Role | Email | Password |
|---|---|---|
| owner | owner@cleanbid.local | CleanBid-Owner-2026 |
| admin | admin@cleanbid.local | CleanBid-Admin-2026 |
| instructor | instructor@cleanbid.local | CleanBid-Teach-2026 |
| editor | editor@cleanbid.local | CleanBid-Editor-2026 |
| support | support@cleanbid.local | CleanBid-Support-2026 |
| finance | finance@cleanbid.local | CleanBid-Finance-2026 |
| student with Essentials | student@cleanbid.local | CleanBid-Student-2026 |
| starter student | starter@cleanbid.local | CleanBid-Starter-2026 |

## Payments
Checkout uses `/checkout/sandbox`. Simulate success or failure. No card number is collected.

## Email
Open `/admin/emails` after a staff login to read the sandbox log.

## Reset local data
Stop the dev server, delete `.pglite/`, and start again. Seed runs on an empty users table.
