import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m02-l01",
    moduleId: "m02",
    slug: "registration-questions-for-a-professional",
    title: "Registration questions to take to a professional",
    minutes: 15,
    accessTier: "essentials",
    sortOrder: 1,
    body: `Setting up a cleaning business in the United States usually involves a handful of registration and tax questions. The hard part is that the answers depend on your city, county, state, and how you operate. This lesson does not tell you which form to file. It helps you prepare a clear question list so a lawyer or accountant can give advice that fits your facts. Guessing from a national checklist is how people file the wrong thing, skip a local rule, or pay for a service they did not need.

## Why “just register an LLC” is not a complete plan

An LLC is one possible legal structure. A sole proprietorship is another. Some people later consider other entities. Each choice can affect liability, taxes, paperwork, and cost. The right choice is not the one a friend used in another state. A lawyer can explain liability and formation. An accountant can explain tax treatment and ongoing filings. You may need both conversations.

Name, address, and ownership also matter. If you will use a business name that is not your personal name, ask how that name is recorded where you operate. If you will work from home, ask whether your lease, HOA, or local rules limit a home-based business. If a spouse or partner will share money or decisions, say so at the start. Hidden ownership facts make later advice less useful.

This course does not issue a license or certification, and it does not replace local government offices. Some places require a general business registration. Some activities need extra permits. Cleaning itself is not a single national license category. Ask what applies to your address and your services. Write down the office names and fees you are given. Do not assume a neighboring town uses the same rules.

## Questions worth taking to the meeting

Bring a one-page fact sheet: your legal name, business name if you have one, home or shop address, services you will offer, whether you will hire anyone this year, whether you will use a vehicle for jobs, and whether clients will include homes, offices, or both.

Questions for a lawyer might include: Which structure fits my risk and my plans? What should I know about working in clients’ homes or offices? What should a simple client agreement cover? If a commercial client sends a contract, what clauses should I not sign without review? If I later hire, what should I learn before the first worker starts?

Questions for an accountant might include: How should I handle federal, state, and local tax registration? What records should I keep from week one? How should I set aside money for taxes? What changes if I hire employees versus using independent contractors? How should I track mileage and supplies?

Questions that sit between both professionals, or that also involve an insurer, include vehicle use, bonding if a client asks for it, and what happens if you damage property. An insurer should explain coverage. A lawyer should explain contract promises. Do not let a sales conversation replace either review.

## Worked example: a prepared 30-minute consult

Elena will clean homes in one city and does not plan to hire this year. She prepares:

- Services: standard home cleans and ordinary move-out cleans; no mold remediation
- Location: home office in a rented apartment
- Vehicle: personal car used for jobs
- Money: wants a separate business account
- Open items: business name, local registration, tax accounts, insurance

She asks the accountant which tax registrations apply and how to keep records. She asks the lawyer whether her lease and her planned client agreement need changes. She asks an insurer what liability coverage to consider because she will work in occupied homes and drive to jobs.

The consult costs money in this example: $250 for a short professional meeting. That fee is an illustration. Local rates vary. Elena treats the fee as a setup cost, cheaper than filing twice or signing a client paper she does not understand. After the meetings she writes the answers, the next filing dates, and the documents she still needs. She does not post “fully licensed and certified by the state” on a flyer. She only describes what she actually completed.

## Common mistakes

The first mistake is copying a friend’s setup from another city. The second is paying a formation website and assuming every local and tax step is finished. The third is starting jobs for weeks with no records, then asking an accountant to rebuild the year from bank screenshots.

People also mix up a business registration with a skill credential. Completing a local filing, if one applies, does not mean a government body has tested your cleaning methods. Keep your marketing language accurate.

Another mistake is waiting until a client asks for a document you do not have. Prepare the question list before the first commercial inquiry, not the night before a walkthrough.

## Practical close

Write your fact sheet and your question list this week. Book the professional conversations your budget allows, or at least price them. Until you have answers, keep marketing modest and keep a folder for every receipt and every written client agreement. Setup is slower than buying a vacuum. It is also how you avoid building the business on guesses.

If a professional tells you a step does not apply, write that down too. “Not required for my facts” is useful. “I never asked” is not.`,
    assignment:
      "Create a one-page fact sheet for your cleaning business: name, address, services, vehicle use, hiring plans, and client types. Then write at least eight questions to take to a lawyer, accountant, or insurer. Do not file anything based on this lesson alone. After you get answers, or after you price the consults, note the next setup step you will take.",
    knowledgeCheck: [
      {
        prompt: "Why should registration questions go to a lawyer or accountant instead of a generic online checklist?",
        choices: [
          "Because every US city uses the same cleaning-business license.",
          "Because structure, tax, and local rules depend on your facts and location.",
          "Because a course certificate replaces local filings.",
          "Because accountants issue cleaning skill certifications.",
        ],
        answer: 1,
      },
      {
        prompt: "Which statement is accurate for a new cleaning business owner?",
        choices: [
          "Forming an LLC automatically finishes every tax and local registration step.",
          "A business filing, if one applies, is the same thing as a government cleaning certification.",
          "You should prepare facts and questions, then confirm which filings apply where you operate.",
          "You can skip professional advice if you only clean homes and not offices.",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m02-l02",
    moduleId: "m02",
    slug: "banking-and-bookkeeping-basics",
    title: "Banking and bookkeeping basics",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 2,
    body: `If you cannot see the money, you cannot price the work or pay yourself on purpose. Banking and bookkeeping are the habits that make the rest of the business visible. You do not need a complicated system on day one. You need a separate place for business money, a simple record of every dollar in and out, and a weekly moment to look at both.

## Separate the money

Open a business checking account once your setup conversations say you are ready, and use it for client payments and business costs. Keep a second bucket, even if it is a savings account, for tax set-asides your accountant recommends. Paying for groceries from the same card you use for chemicals makes every later report harder.

Ask the bank what documents they need to open the account. Requirements vary. Bring the papers your lawyer or accountant told you to obtain. Do not invent a document list from a video.

Choose a payment method your clients can actually use. Cash, check, card, or bank transfer each have tradeoffs in speed, fees, and records. If you take cards, write the processing fee into your pricing later. A fee you ignore is a discount you did not mean to give.

## Bookkeeping that a solo owner can keep

Bookkeeping is the record. Accounting is the interpretation, often with a professional at tax time. Your job each week is to capture:

- Date, client, and amount of every payment
- Date, vendor, and amount of every business cost
- Miles driven for business, if you use a vehicle
- Invoices sent and invoices still unpaid

A spreadsheet can work at the start. So can a simple bookkeeping app. The tool matters less than the habit. Enter transactions at least weekly. Waiting until April turns a small business into a reconstruction project.

Save receipts. A photo in a dated folder is better than a pile in the glove box. Label the folder by month. If a cost is mixed, such as a phone used for personal and business calls, ask your accountant how to treat it. Do not guess a deduction.

Reconcile the bank account. That means matching your record to the bank statement so missing payments and duplicate charges show up. A monthly reconcile is enough for many solo owners. If the numbers do not match, find the difference before you spend the balance.

## Worked example: a first month of records

Sam opens a business account with $500 of owner money. That $500 is not revenue. It is owner contribution.

During the month Sam records:
- Four home cleans at $150 = $600 revenue
- Supplies $48
- Fuel $36
- Insurance $50
- Phone share allocated as business, after asking the accountant how to handle it: $20 in this example

Cash in from clients: $600. Business costs: $48 + $36 + $50 + $20 = $154. The account also still holds the $500 contribution, so the bank balance is $500 + $600 − $154 = $946, assuming no owner draw.

If Sam looks only at the $946 balance, the month looks stronger than the operating result. The operating result before tax set-aside and owner pay is $600 − $154 = $446. Sam then asks the accountant what portion to reserve for taxes. If the accountant suggests setting aside a percentage, Sam moves that amount to the tax bucket and does not treat it as spendable profit.

This example uses round numbers for teaching. Your prices, fees, and tax set-aside will differ.

## Common mistakes

Mixing personal and business spending is the classic mistake. The second is recording only income and forgetting small costs such as parking, replacement gloves, and payment fees. The third is treating unpaid invoices as cash. A sent invoice is not money until it arrives.

People also delay bookkeeping because the amounts feel small. Small amounts become a year of fog. Another mistake is using the tax set-aside to cover a slow week. That money has a job. If cash is tight, cut a cost or pause a purchase. Do not quietly borrow from the tax bucket without a plan to replace it.

Do not assume a software category is correct for tax purposes. Software can store the record. An accountant should tell you how your records will be used.

## Practical close

This week, decide where business money will live, how clients will pay, and where you will record income, costs, and miles. Enter every transaction from the day you start. Put a 20-minute weekly review on the calendar: new payments, new costs, unpaid invoices, and the bank balance. Once a month, reconcile.

Bring your first month of records to an accountant if you can. Clean records make professional advice cheaper and more accurate. Messy records make every later decision, including pricing, a guess.`,
    assignment:
      "Choose how you will keep business money separate and how clients will pay you. Set up a simple income-and-cost log with columns for date, client or vendor, amount, and notes. Add a mileage column if you drive to jobs. Record one practice week, even if the amounts are small, and write the weekly 20-minute review time on your calendar. List any tax or account questions for an accountant.",
    knowledgeCheck: [
      {
        prompt: "Why should owner money used to open the business be recorded separately from client payments?",
        choices: [
          "Because owner contributions are the same as taxable sales in every case.",
          "Because mixing them makes the bank balance look like operating profit.",
          "Because banks refuse deposits that come from clients.",
          "Because mileage can only be tracked in a personal account.",
        ],
        answer: 1,
      },
      {
        prompt: "What is a practical weekly bookkeeping habit for a solo cleaner?",
        choices: [
          "Wait until tax season and rebuild the year from memory.",
          "Record income, costs, and miles, then compare the log with the bank activity.",
          "Keep only cash jobs in the log and ignore card payments.",
          "Spend the tax set-aside whenever a week is slow.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m02-l03",
    moduleId: "m02",
    slug: "writing-simple-business-policies",
    title: "Writing simple business policies",
    minutes: 14,
    accessTier: "essentials",
    sortOrder: 3,
    body: `Policies are short written rules for how you work. They protect your time, your safety, and the client’s property. They also make hard conversations easier because you are pointing to a rule you already shared, not inventing a mood at the door. A new cleaning business does not need a thick handbook. It needs a few clear policies that match the jobs you actually take.

## Policies worth writing first

Start with scope. What does a standard visit include? What costs extra? What do you not do? If the client expects inside-oven, inside-fridge, laundry, or dishes, and your standard visit does not include those tasks, the mismatch will show up as a complaint. Write the list in plain language.

Next, scheduling and cancellation. How much notice do you need to change a visit? What happens if you arrive and cannot enter? What happens if the client cancels the night before? A simple rule is better than a vague “we’ll figure it out.” You can be kind and still keep a rule.

Then, payment. When is payment due? Which methods do you accept? What happens if a payment fails? Recurring clients need this in writing before the second visit, not after a missed payment.

Access and safety belong on the same page. How do you receive keys or codes? What do you do with pets? What conditions would cause you to stop a job, such as an unsafe floor, aggressive animals, or a request to handle hazardous waste? You have the right to leave a situation that is unsafe. Write that down so it is not a surprise.

Damage and complaints need a path. Ask clients to report a problem within a stated time. Promise to look at the issue. Do not promise that nothing will ever break. If something is damaged, document it, talk with the client, and involve your insurer when the situation calls for it.

## How to write so people can follow

Use short sentences. Avoid legal theater. A policy the client cannot understand will not prevent conflict. Share policies before the first visit, in the quote or a welcome note. Keep a copy in your records.

Review policies with a lawyer if you will put them into a contract, especially for commercial work. This lesson gives you operating rules, not a finished legal agreement. Local consumer rules can also affect cancellation and refund language. Ask a lawyer if you are unsure.

Keep policies consistent with your niche. A move-out policy may need a different time estimate and a different clutter rule than a biweekly home clean. An office policy may need after-hours access and alarm steps.

## Worked example: a cancellation rule with numbers

You reserve a 3-hour Tuesday slot for a client. Your illustrated price is $150. Your policy says: cancel or reschedule with at least 24 hours’ notice at no fee; inside 24 hours, a $50 late-cancel fee applies unless you can fill the slot; a lockout after you arrive is treated as a late cancel.

On Monday at 4 p.m., the client moves Tuesday’s visit. That is more than 24 hours. No fee.

On Tuesday at 8 a.m., the client cancels a 10 a.m. visit. That is inside 24 hours. You cannot fill the slot. The $50 fee applies under the written rule. You still speak politely. The fee is not a punishment. It is a partial cover for time you held and could not sell.

If you had no written rule, you might waive the fee once, then resent the next late cancel, then apply a surprise charge. The written rule keeps the decision steady.

The $50 amount is an example. Set a fee that fits your prices and your market, and have a lawyer review consumer-facing fee language if you are unsure what you may charge where you operate.

## Common mistakes

The first mistake is keeping policies only in your head. The second is writing rules so harsh that good clients feel trapped, or so vague that every exception becomes a negotiation. The third is copying a policy from another company, including services and fees that do not match your work.

People also forget to follow their own policy. If you waive a rule for every friend, the rule is not real. You can make a rare exception on purpose. You should not discover your policy only when you are angry.

Another mistake is using policies as a substitute for insurance or a contract review. A cancellation rule does not cover a broken heirloom. Talk with an insurer about coverage, and with a lawyer about contract language.

## Practical close

Draft one page of policies: scope, extras, cancellations, payment, access, pets, safety stops, and complaints. Read it as if you were the client. Cut any sentence you would not want to explain out loud. Share the page before the first paid visit. Revisit it after the first month and tighten anything that caused confusion.

Policies will not make every job smooth. They will make your decisions repeatable. That is enough reason to write them before you need them.`,
    assignment:
      "Draft a one-page policy sheet for your business covering standard scope, extras, cancellations, payment timing, access, pets, safety stops, and how complaints are handled. Include one numeric cancellation example using your own prices. Mark any fee or contract language you want a lawyer to review before you send it to clients.",
    knowledgeCheck: [
      {
        prompt: "What is the main purpose of a simple written cancellation policy?",
        choices: [
          "To replace liability insurance for damaged property.",
          "To make schedule decisions consistent and easier to explain.",
          "To guarantee that clients will never cancel a visit.",
          "To serve as a government-required license display.",
        ],
        answer: 1,
      },
      {
        prompt: "When should a client see your scope and payment policies?",
        choices: [
          "Only after a complaint has already started.",
          "Before the first visit, in the quote or a welcome note.",
          "Only if the client asks a lawyer to request them.",
          "After the tenth visit, once trust is fully established.",
        ],
        answer: 1,
      },
    ],
  },
];
