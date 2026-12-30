# Progress

## Done in Wave 1
- Next.js platform with public site, tools, LMS, exams, certificates, sandbox checkout, sandbox email, and admin screens.
- Local PGlite persistence and Supabase schema draft.

## Done in Wave 2
- Lessons: 85. Every one of the 17 modules has 5 full lessons.
- Exam bank: 200 questions, with 150 multiple-choice, 30 scenario, and 20 written prompts.
- Resources: 30 downloadable files, 14 free and 16 premium.
- Blog: 30 articles, plus the 90-day editorial calendar in `docs/EDITORIAL_CALENDAR.md`.
- Existing catalog databases receive the new lessons, questions, resources, and articles on startup.
- Vitest: 20 passed.
- Playwright: 10 passed across desktop and mobile.
- Production build passed.

## Content shipped
- Lessons: 85 of 80+
- Exam questions: 200 of 200+
- Resources: 30 of 30
- Blog articles: 30 of 30

## Known limits
- Live Stripe and external email are intentionally off.
- Supabase has not been connected.
- Some admin and exam browser paths are implemented but not covered by Playwright.
