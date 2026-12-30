# CleanBid

Learn the business behind the clean. From your first customer to your first commercial contract.

This repository is the CleanBid education, certification, LMS, and business-tools platform.

## Run locally

```bash
npm install
env -u DATABASE_URL npm run dev
```

Open `http://127.0.0.1:3000`.

## Tests

```bash
npm test
npx playwright test
```

## Staging notes

- Payments are sandbox-only.
- Email is logged, not sent.
- Demo accounts are listed in `docs/OPERATIONS.md`.
- Project docs are in `docs/`.
