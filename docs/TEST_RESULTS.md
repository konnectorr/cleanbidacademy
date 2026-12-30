# Test results

Measured on 30 December 2026.

## Vitest
Command: `npm test`

Result: 2 files, 10 tests, all passed. Duration about 1.45s.

Covered:
- Cleaning price math
- Margin vs markup prices
- Commercial bid labor hours, margin vs markup, annual value, break-even, and operating profit
- Lesson access control
- Exam auto-grading, pass threshold, retries, and paper selection
- Webhook idempotency
- Quiz recommendations

## Production build
Command: `env -u DATABASE_URL npm run build`

Result: compiled successfully, TypeScript finished, 62 static pages generated. `migrate: nothing to do` because `DATABASE_URL` was unset.

## Playwright
Command: `npx playwright test`

Result after selector fixes: 10 passed, 0 failed. Desktop Chrome and Pixel 7.

Journeys:
- Homepage and commercial bid calculator
- Course quiz recommendation
- Student login and lesson index
- Certificate verification for valid, revoked, and unknown IDs
- Sandbox checkout page

## Manual HTTP checks
- Public routes listed in the feature work returned 200, except `/free-course` and `/download`, which redirect.
- Anonymous `/dashboard` and `/admin` redirected to login.
- `/verify?id=CB-DEMOVALID` reported a valid certificate.
- Quote PDF endpoint returned a PDF.
- Bid workbook endpoint returned an XLSX file.

## Not fully browser-tested
- Completing a sandbox payment through the thank-you page
- Submitting and grading a full exam in the browser
- Downloading a certificate PDF while signed in
- Admin refund and revoke actions
