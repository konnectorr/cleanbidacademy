# Operations

## Local run
```bash
npm install
env -u DATABASE_URL npm run dev
```

## Demo accounts
Local development only. On first local seed, demo emails and generated passwords are written to `.data/demo-credentials.txt`. That file is gitignored and is not created on the published host. On a fresh published database, the first account that registers becomes the owner. Later accounts register as students.

## Payments
Checkout uses `/checkout/sandbox`. Simulate success or failure. No card number is collected.

## Email
Open `/admin/emails` after a staff login to read the sandbox log.

## Reset local data
Stop the dev server, delete `.pglite/`, and start again. Seed runs on an empty users table.
