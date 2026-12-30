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
- Local demo credentials are written to `.data/demo-credentials.txt` after the first local seed.
- Project docs are in `docs/`.
