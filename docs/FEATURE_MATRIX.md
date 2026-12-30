# Feature matrix

Status values: `Implemented and tested`, `Implemented but unverified`, `Partially implemented`, `Blocked by external dependency`, `Not implemented`.

Verified public CBI functions below are reference observations only. CleanBid status describes this repository.

| Area | Reference observation | CleanBid status | Notes |
|---|---|---|---|
| Public homepage funnel | Verified public sales homepage | Implemented and tested | Homepage, quiz CTA, courses, and tools covered by Playwright and HTTP checks. |
| Course catalog and comparison | Verified public course pages | Implemented and tested | `/courses`, starter, essentials, professional, compare, enroll. |
| Course quiz | Verified public quiz | Implemented and tested | Transparent scoring; Playwright completed the quiz. |
| Free tools | Verified public calculators and name generator | Implemented and tested | Nine tools. Calculator formulas covered by Vitest. |
| Commercial bid calculator | Not a verified CBI public tool | Implemented and tested | Markup vs margin covered by Vitest. |
| Quote PDF | Not verified on CBI public pages | Implemented but unverified | PDF route returned a PDF in a manual HTTP check. |
| Certificate verification | Verified public `/verify/` | Implemented and tested | Valid, revoked, and invalid IDs covered by Playwright. |
| Reviews empty state | Verified: no reviews published | Implemented and tested | Empty honest state. |
| Legal pages | Verified public terms and privacy | Implemented but unverified | Six legal pages render. Drafts need counsel review. |
| Student LMS | Inferred private | Implemented and tested | Login and lesson list covered by Playwright. Notes, bookmarks, assignments exist; not every LMS action has an E2E test. |
| Paid lesson access control | Inferred private | Implemented and tested | Unit tests cover tier checks. |
| Exam engine | Public description only; sitting not opened | Implemented but unverified | Auto-grade, retries, and written hold covered by Vitest. Full browser exam sitting not in Playwright. |
| Written grading queue | Inferred private | Implemented but unverified | Admin submissions page exists. |
| PDF certificates | Public certificate claims; issuance not opened | Implemented but unverified | PDF builder and download route exist. Demo certificates seeded. |
| Resource library | Verified public templates/resources | Implemented and tested | 30 downloadable resources: 14 free and 16 premium. Spreadsheet formulas are covered by Vitest. Legal templates are labeled drafts. |
| Blog | Verified 55 public posts on the reference site | Implemented and tested | 30 original articles. Public blog listed all 30. Article pages render headings and internal links. |
| Curriculum | Public unit list only | Implemented and tested | 85 original lessons. Every module has 5 full lessons. Admin lesson list showed 85. |
| Exam bank | Public question counts only | Implemented but unverified | 200 original questions: 150 multiple-choice, 30 scenario, and 20 written, with explanations and written rubrics. Full browser exam sitting is not in Playwright. |
| Sandbox checkout | Private checkout not opened | Implemented and tested | Checkout page covered. Payment completion is implemented; full paid-order browser path was not in the Playwright set. |
| Stripe live payments | Stripe indicated publicly | Blocked by external dependency | Live charges stay disabled. Test-mode Stripe keys are optional and not set here. |
| Webhook idempotency | Not publicly verifiable | Implemented and tested | Vitest covers one-time processing. |
| Refunds and coupons | Refund language verified publicly; admin not opened | Implemented but unverified | Sandbox refund and coupon records exist. |
| Email sequences A–G | Not publicly verifiable | Implemented but unverified | Sandbox log only. External sending is off. |
| Admin control center | Inferred private | Implemented but unverified | Staff routes exist and redirect anonymous users. |
| Supabase production project | Not applicable | Blocked by external dependency | Schema and RLS draft are in `supabase/`. No production project was connected. |
| Local persistence without credentials | Not applicable | Implemented and tested | PGlite runs the PostgreSQL migrations locally. |
| Government accreditation claims | Reference site says its certificate is not a government license | Implemented and tested | CleanBid labels certificates as completion records only. |
