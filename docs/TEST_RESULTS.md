# Test results

Measured on 30 December 2026 after the Wave 2 content update.

## Vitest
Command: `npm test`

Result: 5 files, 20 tests, all passed. Duration about 8.08s.

Covered:
- Cleaning price math
- Margin vs markup prices
- Commercial bid labor hours, margin vs markup, annual value, break-even, and operating profit
- Lesson access control
- Exam auto-grading, pass threshold, retries, and paper selection
- Webhook idempotency
- Quiz recommendations
- Wave 2 content counts and full lesson structure
- Exam explanations and written rubrics
- Legal resource draft labels
- Spreadsheet formula strings and sample calculations
- PDF and XLSX download signatures
- Markdown rendering for headings and internal links

Verified content counts from the same suite and source checks:
- Lessons: 85
- Exam questions: 200, including 150 multiple-choice, 30 scenario, and 20 written
- Resources: 30
- Blog articles: 30

## Production build
Command: `env -u DATABASE_URL npm run build`

Result: compiled successfully, TypeScript finished, 62 pages generated. `migrate: nothing to do` because `DATABASE_URL` was unset.

## Playwright
Command: `npx playwright test`

Result: 10 passed, 0 failed. Desktop Chrome and Pixel 7.

Journeys:
- Homepage and commercial bid calculator
- Course quiz recommendation
- Student login and lesson index
- Certificate verification for valid, revoked, and unknown IDs
- Sandbox checkout page

## Manual and browser checks
- Local catalog sync showed 85 lessons, 30 blog articles, and 30 resources in admin.
- Public `/blog` listed 30 articles. Article pages rendered headings and clickable internal links, including the cleaning price calculator.
- Public `/resources` listed 14 free and 16 premium items. A free worksheet downloaded as an XLSX file. A logged-out premium resource stayed gated.
- A sandbox professional purchase opened a professional lesson and a premium workbook download.
- Reviews still show that no reviews have been published.
- Live payments stayed on the sandbox checkout.

## Not fully browser-tested
- Submitting and grading a full exam in the browser
- Downloading a certificate PDF while signed in
- Admin refund and revoke actions
