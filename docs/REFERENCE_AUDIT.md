# Reference audit

Research date: 30 December 2026. Source: the attached CleanBid course report, which fetched 91 public URLs on `https://cleaningbusinessinstitute.com/` (88 sitemap URLs plus 3 linked public pages). All returned 200. robots.txt excludes enrollment, checkout, and the student area, so those private flows were not opened.

This document records verified public facts and separately lists inferred private functionality. CleanBid does not copy CBI branding, reviews, lesson text, templates, or source code.

## Verified public functionality

### Site map
- Sales pages observed: homepage, course comparison, two paid course pages, a limited-offer page, a Boxing Day sale page, a course quiz, and a free-course page.
- The free-course page states there is no free course and instead offers a limited monthly discount application.
- Free acquisition content observed: 55 blog posts, five free tools (earnings, startup cost, price, business name generator, and an income guide with a calculator), template/checklist guides, `/resources/`, and `/calculators/`.
- Trust and legal pages observed: about, reviews, FAQ, certification standards, certificate verification, code of conduct, contact, terms, privacy, and `/llms.txt`.
- Seller disclosed on the public site: Cleaning Business Institute is a trading name of Asymmetric Bets Limited, registered in New Zealand.

### Offers observed on public pages
| Page | Observed offer |
|---|---|
| Main course pages | Fundamentals $247 one-time for units 1–6. Fast Track $498 one-time for all 10 units. Both mention exam, certificate, and lifetime access. |
| Limited-offer page | Fast Track framed as the starter price of $247 with coupon `UPGRADE`. Two payments of $123.50 offered. |
| Boxing Day page | Fast Track for $247 plus three add-ons listed at $39, $49, and $29. |

### Urgency, refunds, and access language
- A site-wide banner promoted a Boxing Day offer with a countdown.
- Refund language was inconsistent across public pages: one place conditioned the refund on not submitting the final exam; other places said no questions asked or an unconditional 30-day refund.
- Terms defined access as lasting “for as long as we offer it,” while marketing used “lifetime.”

### Curriculum and certificate, as publicly described
- The course is described as written, not video. Public unit titles cover foundations, setup, pricing, techniques, client experience, first clients, marketing, systems, hiring, and scaling.
- Public certificate description: optional open-book exam, 30 multiple-choice questions and 4 written answers, 70/100 to pass, written answers marked by a person. CBI states this is not a government license or accredited certification.
- Public retry language was inconsistent: the landing page promised two retries; the FAQ said up to 2 attempts in total.

### Checkout and technology, as publicly visible
- Public buy buttons pointed at an enrollment URL with tier and coupon parameters.
- Privacy policy and security headers indicate Stripe.
- Public technology signals: Astro on Cloudflare, Google Analytics, Cloudflare Web Analytics, Turnstile allowed for forms.
- `/reviews/` stated that no reviews had been published yet. A “99% pass rate” claim appeared on a Fast Track page. CleanBid does not repeat that claim.

### Paths listed in robots.txt but not opened
`/enrol`, `/checkout`, `/dashboard`, `/learn`, `/exam`, `/account`, `/starter-kit`, `/downloads`, and similar gated paths.

## Inferred private functionality

These items were not opened. They are inferences from public copy, robots.txt, and ordinary course-platform patterns. They are not verified.

- A student area with lessons, progress, and an exam sitting.
- Emailed one-time login codes after purchase.
- Automatic access after Stripe payment.
- Instructor marking of written exam answers.
- Certificate issuance after a passing result.
- Possible order bumps or post-purchase upsells. Public pages did not confirm whether checkout presents them.
- Admin tools for coupons, content, and support.

## What CleanBid takes from the audit

Useful public patterns, rebuilt originally: a written course, free tools, a quiz, certificate verification, a guarantee page, and an honest empty reviews state.

CleanBid does not copy CBI prices, countdown urgency, credential names, lesson text, or private flows. CleanBid catalog prices in this build are Starter free, Essentials $197, Professional $397, Business Toolkit $49, and Pro Tools $19/month.
