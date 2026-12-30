import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "s01-l01",
    moduleId: "s01",
    slug: "is-a-cleaning-business-a-fit",
    title: "Is a cleaning business a fit for you?",
    minutes: 14,
    accessTier: "starter",
    sortOrder: 1,
    body: `A cleaning business can look simple from the outside: show up, clean, get paid. The daily work is physical, the sales work is social, and the money only works if you treat both as a job you chose on purpose. This lesson helps you decide whether that mix fits your body, your calendar, and the way you like to earn a living. You do not need to buy supplies or print cards to answer these questions. You need an honest look at the work itself.

## What the work actually feels like

Most owner-operators spend a large share of the week on their feet. You bend, reach, carry a vacuum, wipe baseboards, and reset rooms that other people live or work in. Some days you will clean a tidy apartment. Other days you will face grease, pet hair, cluttered counters, or a restroom that has been ignored. If you already dislike housework, running a cleaning business will not magically make that feeling go away. You can still succeed if you are willing to do the work well and then hire later, but you should not start by assuming you will never touch a mop.

The other half of the job is people. You quote prices, confirm arrival windows, handle a complaint about a missed corner, and ask for the next booking. Clients notice whether you show up when you said you would. They also notice whether you respect their home, their office, and their belongings. If you prefer work that stays behind a screen all day, this business will ask more of you than a software job. If you like clear tasks, visible results, and a schedule you can see on a calendar, that is a better match.

Reliability matters more than personality type. You do not have to be outgoing in a salesy way. You do have to return messages, keep appointments, and finish the list you agreed to. A quiet, careful person who is on time often keeps clients longer than a charming person who is late.

## Time, energy, and the rest of your life

Write down the hours you can actually work, not the hours you wish you had. Include travel between jobs, supply runs, quoting, and invoicing. A two-hour clean is rarely only two hours once you add drive time and setup. If you already work another job, be specific about evenings and weekends. Residential clients often want weekday daytime slots. Some commercial sites want early morning or after close. Your available hours will shape which work you can take.

Think about your body over a full week, not a single Saturday. Cleaning is repetitive. Knees, shoulders, and lower back take the load. If you have a medical limit, plan around it before you promise a full route. Rest days are part of the business, not a luxury you add later.

Also look at cash timing. Many new cleaners need income soon, but the first weeks often go to setup, quoting, and a few trial jobs. If you need a paycheck this Friday and have no savings, a cleaning business may still be possible as a side path, but it is a poor fit as your only plan until you have a small buffer. The next lesson walks through first-month costs so you can see that buffer in dollars.

## A simple fit check you can score

Use a 1-to-5 score for each item, where 1 means “this would be a serious problem” and 5 means “this is already true for me.”

- I can do physical work for several hours without needing to stop.
- I can keep a schedule and arrive when I said I would.
- I am willing to talk with clients about price, scope, and problems.
- I can follow a written checklist even when I feel rushed.
- I have, or can build, a small cash buffer before I depend on this income.
- I can handle being in other people’s spaces without taking shortcuts.

Add the six scores. A total in the high teens or twenties usually means the work itself is a reasonable match, and your next questions are about money and setup. A total in the low teens means you should pause and name the weak spots. A low score on physical work, for example, might mean you start with lighter residential jobs and fewer hours, or you decide this is not the right trade. The score is a thinking tool. It is not a test you pass or fail, and it is not a credential.

## Worked example: two people, same idea, different fit

Maya can work Tuesday through Friday from 9 a.m. to 3 p.m. because of school pickup. She scores 4 or 5 on most items, but she scores 2 on cash buffer because she has $400 set aside. She can still explore the business, but she should treat the first month as a planning month plus a few paid jobs, not as a full replacement for income.

Jordan can work early mornings and has $2,500 saved. Jordan scores 2 on talking with clients and 3 on physical work after a recent shoulder strain. The cash is helpful, but the fit is not automatic. Jordan might start with a short route, practice quoting with a friend, and ask a doctor about lifting limits before taking a heavy move-out job. Same business idea. Different constraints. Different first steps.

## Common mistakes

People often decide based on a friend’s story or a video that shows only the finished room. They skip the travel time, the quoting time, and the days when a client cancels. Another mistake is treating dislike of cleaning as a small detail that “will be fine once the money comes in.” The work is the product. If you will resent every job, the business will feel heavier than the income is worth.

A third mistake is waiting until you feel fully ready in every area. Fit is about whether you can do the core work and close the gaps that matter. You do not need a perfect score. You do need to know which gaps you are walking into.

## Practical close

Before you spend money, spend one focused hour on this decision. Score the six items. Write your real weekly hours. Note any physical limits. Then write one sentence: “This business is a fit if I can ___, and I need to solve ___ before I take a first client.” Keep that sentence. The rest of the starter track will help you test the money and the plan without rushing into equipment.

This lesson is general education for a US small business. It is not medical, legal, or financial advice. If a health limit, a lease, or a debt problem could change your decision, talk with the right professional before you commit.`,
    assignment:
      "Score yourself on the six fit items from 1 to 5. Write your real available work hours for a typical week, including any limits from another job or family schedule. Then write one sentence that names why the business might fit and the one gap you need to solve before a first client. Save the page; you will use the hours and the cash-buffer note in the next lesson.",
    knowledgeCheck: [
      {
        prompt: "Which statement best describes a realistic view of cleaning-business work?",
        choices: [
          "The job is mostly marketing; the cleaning itself is a small part of the week.",
          "The job mixes physical cleaning with scheduling, quoting, and client communication.",
          "If you dislike housework, the business will still feel easy once you set prices.",
          "You should wait until you feel fully ready in every area before you assess fit.",
        ],
        answer: 1,
      },
      {
        prompt: "Why should you write down your real available hours before you take clients?",
        choices: [
          "Because every city requires a posted weekly hour log before you can clean.",
          "Because travel, quoting, and setup add time beyond the minutes spent cleaning.",
          "Because commercial clients always want the same hours as residential clients.",
          "Because a high fit score replaces the need to plan a weekly schedule.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "s01-l02",
    moduleId: "s01",
    slug: "first-30-days-of-costs",
    title: "First 30 days of costs",
    minutes: 16,
    accessTier: "starter",
    sortOrder: 2,
    body: `The first month of a cleaning business is usually a mix of small setup costs, a few supply purchases, and unpaid time spent learning how you will quote and schedule. If you only picture the vacuum and the first invoice, you will undercount what the month actually costs. This lesson gives you a plain way to list those costs, separate needs from wants, and see how much cash you should have before you depend on the business.

## Three buckets: setup, operating, and your own living costs

Put every expected dollar into one of three buckets.

Setup costs are one-time or rare items you need to open: a business bank conversation, a basic phone number, simple printed materials if you use them, and any local filing or registration fees that apply where you live. Rules and fees vary by city, county, and state. Do not guess a national number. Ask a lawyer or accountant which filings apply to you, then write the real fee on your list.

Operating costs are what you spend to do the work: cleaners, cloths, gloves, trash bags, mileage, parking, and a modest replacement fund for worn tools. If you already own a vacuum that works, that is not a first-month purchase. If your only vacuum is failing, a reliable replacement may belong here.

Living costs are rent, food, insurance, and other household bills. They are not business expenses, but they decide whether you can wait for client payments. A person with two months of living costs saved can start more calmly than a person who needs the first job to cover Friday’s bills.

Keep the buckets separate on paper. Mixing them is how people say “the business only cost $200” while their household account quietly paid for gas, phone, and lunch.

## What usually belongs in month one, and what can wait

Month one often needs: a way to be reached, a way to take payment, basic supplies for the jobs you will actually do, transportation, and a simple record of income and costs. It does not usually need a wrapped van, a full product catalog, branded uniforms for a team you have not hired, or specialty machines for jobs you have not sold.

Insurance is a conversation, not a line you invent. Ask an insurer what coverage a cleaning business in your situation should consider, including general liability and any vehicle use. Write the quote on your list after you have it. Do not start work in a client’s home or office on the assumption that “nothing will happen.”

If you plan to use your personal car, track miles from the first supply run. An accountant can tell you how mileage records should be kept for your tax situation. The habit starts in week one, even if the tax filing is months away.

## Worked example: a lean first month

Suppose you already own a working vacuum, mop, and bucket. You plan to clean homes within 15 miles. You list:

- Local filing or registration, after a professional confirms what applies: $75
- Separate business checking, with no monthly fee in this example: $0 to open
- Starter supplies for residential work: $120
- Phone plan increase or a second number: $25
- Fuel and parking for quotes and jobs: $80
- Printed leave-behind cards, optional: $30
- Liability insurance quote, placeholder until you speak with an insurer: $45 for the month in this example only

Setup and operating costs in this sketch total $375. That number is an illustration, not a market average and not a quote you should copy. Your fees, insurance, and supply prices will differ.

Now add living costs. If your household needs $2,400 for the month and you have $1,000 saved, the business does not have to replace all $2,400 in 30 days, but you cannot pretend the gap is zero. If you can keep a part-time job while you take the first clients, write that income on the same page. The goal is a cash picture you can live with, not a hopeful total.

A useful test: if no client paid you for 30 days, could you still cover the setup list and your household? If the answer is no, shrink the setup list, keep other income longer, or delay the launch date. Those are planning choices, not failures.

## Common mistakes

The most common mistake is buying equipment for a business you have not priced or scheduled. A second mistake is using one personal account for everything, then trying to reconstruct the month from memory. A third is treating insurance, registration, and tax questions as details to handle “after the first few jobs.” Those items can wait for a professional conversation, but they should not wait until a problem appears.

People also forget unpaid time. Hours spent writing a checklist or driving to a quote are real costs even when no invoice goes out. You do not need a perfect timesheet in month one. You do need to notice that the business uses hours as well as dollars.

## Practical close

Make a one-page first-30-days list with the three buckets. Fill in only numbers you know or can look up this week. Mark unknowns as “ask accountant,” “ask lawyer,” or “ask insurer.” Total the known costs. Then write the cash you have and the living costs you must cover. If the page looks tight, that is useful information. The next lesson shows how to use the rest of CleanBid to plan before you buy more than this list requires.

This lesson does not tell you which entity, license, or policy you must have. Those answers depend on where you operate and how you work. Take the questions to a qualified professional.`,
    assignment:
      "Build a one-page first-30-days cost list with three buckets: setup, operating, and living costs. Use only prices you can verify this week. Mark any registration, tax, or insurance line as a question for a lawyer, accountant, or insurer. Total the known business costs, write the cash you have on hand, and note whether you can cover 30 days if client payments are slow.",
    knowledgeCheck: [
      {
        prompt: "Why should living costs sit on the same planning page as business costs?",
        choices: [
          "Because living costs are tax-deductible business expenses in every state.",
          "Because household bills decide whether you can wait for client payments.",
          "Because a business bank account is required to pay rent.",
          "Because insurance quotes always include your grocery budget.",
        ],
        answer: 1,
      },
      {
        prompt: "What is the better first-month approach to equipment you do not yet need?",
        choices: [
          "Buy a full commercial kit so you look established on day one.",
          "Delay specialty machines and extra tools until you have jobs that require them.",
          "Skip all supplies and borrow products from the first client’s cabinet.",
          "Finance a van before you know your service area or weekly hours.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "s01-l03",
    moduleId: "s01",
    slug: "use-cleanbid-before-buying-equipment",
    title: "Use CleanBid before you buy equipment",
    minutes: 12,
    accessTier: "starter",
    sortOrder: 3,
    body: `CleanBid is a written training path for people who want to start or tighten a cleaning business. The starter track you are in now is free and meant for decisions, not for shopping. Later modules cover foundations, setup, pricing, and quality. The useful order is simple: decide, count the first-month costs, learn how the work and the money fit together, then buy only what the next real job requires. Equipment feels like progress. Planning is what keeps the first purchases small and useful.

## What to finish before a supply run

You already started two pieces of the plan: whether the work fits, and what the first 30 days may cost. Before you add tools, answer four more questions in writing.

First, who will you serve in the beginning? Homes, small offices, or a narrow specialty such as move-out cleans are different jobs. They use different time, products, and checklists. You do not need a forever niche today. You do need a first offer you can describe in one sentence.

Second, what can you already do with tools you own? Walk your closet and garage. List the vacuum, mop, cloths, and caddy you have. Note what still works. A business can start with a short, reliable kit.

Third, what price would have to be true for a job to be worth your time? You will learn cost floors and pricing methods in later modules. For now, notice that buying more gear raises the amount each job must cover. A $400 machine that sits unused is a cost, even if it looks professional in a photo.

Fourth, how will you get the first conversations? A neighbor, a local listing, or a simple message to people who already know you can be enough to test demand. You do not need a full brand package to ask whether anyone wants a paid clean.

## How the rest of CleanBid is meant to be used

Treat each module as a work session, not as a video to watch while you shop. Read the lesson. Do the assignment on your own business. Use the knowledge check to see whether the idea stuck. If a lesson asks you to take a question to a lawyer, accountant, or insurer, write the question down instead of guessing the answer online.

The essentials modules that follow this starter track are built in a sequence. Foundations help you choose a niche, compare residential and commercial work, and sketch a startup budget. Setup covers registration questions, banking, bookkeeping, and simple policies. Pricing covers cost floors, hourly versus flat versus square-foot methods, and packages. Standards cover methods, products, inspection, and specialty jobs. Later modules, if you continue, move into clients, marketing, and operations. You do not need to master every later topic before a first residential job. You do need enough of the early sequence that you are not inventing prices and policies on the doorstep.

If you use calculators or templates elsewhere in CleanBid, treat the outputs as drafts. Check them against your own costs and the job in front of you. A tool cannot see a cluttered kitchen or a long drive.

## Worked example: two shopping lists

Alex finishes the starter lessons and writes a first offer: “biweekly home cleaning for two-bedroom apartments within 10 miles.” Alex already owns a vacuum, mop, and bucket. The next purchase list is cloths, a caddy, gloves, a few labeled bottles, and trash bags: about $90 in this example. Alex waits on a carpet extractor because the first offer does not include carpet extraction.

Sam skips the planning and buys a commercial vacuum, a floor machine, uniforms, and a full chemical shelf: about $1,850 in this example. Sam still has not chosen a niche or a price. Two weeks later, the first inquiry is for a small apartment clean that the old household vacuum could have handled. The extra gear did not create the client. It only raised the cash Sam needs to earn back.

These dollar amounts are illustrations for the example. Your prices will differ. The point is the order of decisions. Alex can take a first job with a lean kit and a written offer. Sam has a storage problem and a larger hole to fill.

## Common mistakes

One mistake is treating a course as a substitute for local professional advice. CleanBid can help you prepare questions. It cannot file your paperwork or choose your insurance. Another mistake is buying tools to feel official before you have a service area, a first offer, and a cost list. A third is jumping to advanced topics, such as hiring or bidding large contracts, while you still cannot explain what one standard job includes.

People also rush past assignments. Reading about pricing is not the same as writing your own cost floor. The assignment is where the lesson becomes your business.

## Practical close

Close the starter track with a short launch gate. You are ready to consider a first paid job when you can say: the work fits my hours and body; I know my first-month cash picture; I have a one-sentence offer; I have a working kit for that offer; and I have a list of questions for a professional where the law, tax, or insurance is unclear. If any line is blank, stay in planning. Buying equipment will not fill a blank line.

When you continue into the essentials modules, keep the same habit. Learn the decision, apply it to your business, then spend money only when the next job requires it.`,
    assignment:
      "Write a one-sentence first offer, including who you will serve and how far you will travel. List the tools you already own that still work. Then make two lists: supplies you must buy to deliver that offer, and equipment you will not buy until a paying job requires it. Add any open questions for a lawyer, accountant, or insurer.",
    knowledgeCheck: [
      {
        prompt: "What is the better order for a new cleaning business owner?",
        choices: [
          "Buy a full equipment kit, then decide which clients to serve.",
          "Decide the first offer and cash picture, then buy only what that offer needs.",
          "Wait to plan until after the first ten jobs are finished.",
          "Purchase specialty machines first so every inquiry can be accepted.",
        ],
        answer: 1,
      },
      {
        prompt: "How should you treat a CleanBid calculator or template result?",
        choices: [
          "As a final price you must charge on every job.",
          "As a government-approved rate for your city.",
          "As a draft you check against your own costs and the actual job.",
          "As a replacement for talking with an accountant about taxes.",
        ],
        answer: 2,
      },
    ],
  },
];
