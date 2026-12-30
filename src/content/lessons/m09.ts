import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m09-l01",
    moduleId: "m09",
    slug: "employees-versus-independent-contractors",
    title: "Employees versus independent contractors",
    minutes: 28,
    accessTier: "professional",
    sortOrder: 1,
    body: `## Why this decision comes before the first hire

A cleaning business can grow past the owner only when someone else does the work. The first staffing choice is not "who is available this week." It is how that person will be classified. In the United States, a worker is generally treated as an employee or as an independent contractor. Those labels change who withholds tax, who carries workers' compensation, who sets the schedule, and who is responsible if a client is harmed by the work.

This lesson is educational. Worker classification depends on facts, on federal tax rules, and on state wage, unemployment, and workers' compensation law. Those rules are not identical. A title on a contract, a 1099 form, or a handshake does not decide the question. Before you treat anyone as a contractor, have a qualified employment attorney or tax professional review the actual working arrangement. Buying a course, including this one, does not settle that review and does not create a legal classification.

## What agencies usually look at

Agencies and courts look at the relationship as it actually operates. Common questions include:

- Who controls how, when, and where the work is done?
- Who supplies the tools, chemicals, and equipment?
- Can the worker take other clients, or is the person economically dependent on your company?
- Is the work a regular part of your cleaning business, or a separate trade you hired for a defined project?
- Who can hire helpers, and who bears a chance of profit or loss beyond an hourly wage?

No single factor is a magic switch. A person can own a vacuum and still be an employee if you set the hours, the route, the checklist, and the price. A person can invoice you and still be an employee if the facts show you run the work.

## How this shows up on a cleaning route

Cleaning work is easy to misread because the cleaner is often alone in a building after hours. Isolation is not independence. If you assign the site, require your uniform, require your products, inspect to your standard, and forbid the person from sending a substitute, the relationship looks like employment even if the person drives a personal car.

A genuine independent cleaning contractor usually looks different. That business markets its own services, sets its own prices, carries its own insurance, uses its own supplies, and can accept or decline jobs. You might hire that business to cover a specialty floor or a one-time post-construction clean. You would not typically hire that business to staff your nightly office route under your brand, your checklist, and your client contract.

If a client hired your company, the client expects your company to control quality. That expectation often points toward employees or toward a tightly managed subcontract that still needs professional review. Do not assume that calling someone a "subcontractor" transfers your duties to the client or to the worker.

## Cost is not the same as classification

Owners sometimes choose contractor status because the invoice looks cheaper than a wage plus payroll tax. That comparison is incomplete, and it is not a lawful reason to misclassify someone.

Suppose you need 20 hours of cleaning labor in a week. These figures are a teaching example, not a market survey.

- Employee path: wage $17.00 per hour. Employer payroll tax in this example is 8.0 percent of wages. Workers' compensation in this example is 6.0 percent of wages. Weekly wage is 20 × $17.00 = $340.00. Payroll tax is $27.20. Workers' compensation is $20.40. Weekly cash cost before uniforms, paid training, or supervision is $387.60. The loaded hourly cost is $387.60 / 20 = $19.38.
- Contractor path, if the person is truly an independent business: the invoice is $24.00 per hour. Twenty hours cost $480.00. That invoice may include the contractor's own tax, insurance, and equipment. You still need a written agreement, proof of insurance, and a classification review.

The contractor invoice is higher in this example. That does not make the employee path "better," and it does not make a $16.00 contractor invoice lawful if the person is actually your employee. If you later owe back taxes, unpaid overtime, or workers' compensation premiums, the cheap invoice was not cheap. Price the work from the classification you can defend, then get professional review before you rely on it.

## Paperwork that belongs with each path

If you hire employees, plan for a Form I-9 employment eligibility check, federal and state withholding forms, a written pay rate, time records, and workers' compensation as your state requires. Pay at least the applicable minimum wage and overtime rules. Some public cleaning contracts also require a wage determination. Read that document; do not guess the rate.

If you engage a true independent contractor, keep a written agreement, invoices, proof of insurance, and records that show the contractor controls the business. Issue tax forms as your tax professional directs. Do not invent a hybrid: "contractor on paper, employee on the route." Hybrids are where disputes start.

## A practical sequence

1. Write the job: hours, sites, tools, supervision, and whether the person may send a substitute.
2. Decide which classification the facts support.
3. Have a professional review that decision before the person starts.
4. Set the price of your cleaning work from the real labor cost, not from the cheaper label.
5. Revisit the decision if the facts change. A person who starts as a one-time specialty vendor and later runs your nightly route is a new question.

Classification is a legal and tax question. Your job as an owner is to describe the work honestly, keep records, and get advice before you staff a client site.

## What this lesson does not do

This lesson does not tell you that every cleaner must be an employee, and it does not tell you that a contractor agreement is a shield. It does not replace state-specific advice. If you operate outside the United States, use the employment and tax rules where the work is performed. The habit is the same: look at control, dependence, and the real working facts, then get a professional review.`,
    assignment: `Write a one-page classification fact sheet for a hypothetical helper who would clean two of your office accounts, three nights a week, using your supplies and your checklist. List at least eight facts an advisor would need, including who sets the schedule, who supplies tools, whether the helper may send a substitute, and how the helper would be paid. End with a sentence stating that you will obtain professional review before treating the helper as a contractor. Do not present the sheet as a legal conclusion.`,
    knowledgeCheck: [
      {
        prompt: "A cleaner signs a paper that says independent contractor, but you set the nightly route, require your chemicals, and inspect to your checklist. What should you do before relying on contractor status?",
        choices: [
          "Treat the signed paper as the final classification, because the worker agreed in writing.",
          "Have a qualified employment attorney or tax professional review the actual working arrangement.",
          "Pay a slightly higher hourly rate so the label no longer matters.",
          "Issue a 1099 and skip time records, because contractors do not need records.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, 20 employee hours at $17.00 with 8.0 percent payroll tax and 6.0 percent workers' compensation cost $387.60 for the week before other items. What is the loaded hourly cost in that example?",
        choices: [
          "$17.00, because burden is paid once a year and does not affect the hourly figure.",
          "$18.36, because only payroll tax is added to the wage.",
          "$19.38, because $387.60 divided by 20 hours is the loaded hourly cost in the example.",
          "$24.00, because the contractor invoice sets the employee cost.",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m09-l02",
    moduleId: "m09",
    slug: "vetting-people-for-client-sites",
    title: "Vetting people for client sites",
    minutes: 26,
    accessTier: "professional",
    sortOrder: 2,
    body: `## Vetting is part of the service

Commercial clients hand a cleaning company keys, alarm codes, and access to desks, files, and equipment. Residential clients may hand over a home. Vetting is how you decide whether a candidate can be trusted with that access and can do the work to your standard. A friendly interview is not a vetting process. Neither is a rushed hire because a site starts on Monday.

This lesson describes a practical sequence. Background-check rules, consent rules, and limits on what you may ask vary by jurisdiction. Have a qualified professional review your application, consent language, and screening vendor before you run checks. Do not collect more personal information than you need, and do not store it casually in a text thread.

## Start with a written role

Before you post a job, write the role in plain language: sites or types of sites, hours, lifting, chemical use, transportation, language needs if a client site requires them, and whether the person will work alone. A vague ad attracts vague applicants and makes later discipline harder. State the pay method you actually intend to use after classification review. Do not advertise "be your own boss" if the job is a supervised employee route.

## Application and interview

Use the same application for every candidate for the same role. Ask about work history, availability, reliable transportation, and experience with the tasks you actually sell: restrooms, trash, vacuuming, hard floors, kitchens, and following a checklist. Ask the candidate to describe a time they found a problem on a site, such as a leak or an unlocked door, and what they did. You are listening for judgment, not a perfect story.

Keep interview questions job-related. Do not ask about family plans, religion, national origin, disability, or other protected topics. If a candidate needs a schedule accommodation, handle that through your normal process and applicable law, not through an informal guess.

A short skills observation is more useful than a long speech. Ask the candidate to restock a cart from a labeled list, mix a labeled product only if your training plan allows a supervised demo, or walk a sample restroom checklist. Watch whether they read labels and whether they ask before using an unknown chemical.

## References and work history

Call at least two references who supervised the candidate's work, not only friends. Ask whether the person arrived as scheduled, followed instructions, handled keys responsibly, and would be eligible for rehire. Write down the date, the name, and the answers. If a reference will not speak, note that. A missing reference is information, not an automatic rejection.

Compare the application with the resume. Gaps are not proof of a problem. Unexplained gaps plus inconsistent dates are a reason to ask a follow-up question.

## Background checks and site rules

Some clients require a criminal-history check, a motor-vehicle check, or a drug screen before a person may enter the building. Read the client contract and the site rules. Obtain written consent before a check. Use a reputable screening process and follow the law that applies to notices and adverse-action steps. A check is one input. It is not a substitute for references, a skills observation, and a clear key-control policy.

If a client requires a specific clearance, do not put an uncleared person on that site "just for tonight." The cost of a lost contract and a security incident is larger than one missed shift.

## A worked cost example

These numbers are a teaching example for one hire, not an industry average.

You spend 6 hours writing the ad, screening applications, interviewing, and calling references, valued at your owner rate of $30.00 per hour: $180.00. A screening package in this example costs $45.00. A paid, supervised trial of 3 hours at a training wage of $16.00 costs $48.00 before payroll burden. Direct vetting cost in the example is $180.00 + $45.00 + $48.00 = $273.00.

Now suppose you skip that process and place an unvetted person on a site. In the example, the person misses two nights. You cover 8 hours yourself at $30.00, which is $240.00 of owner time, and you issue a $150.00 client credit after a complaint. The example loss is $390.00, before any key replacement or contract risk. The point is not that every skipped check costs $390.00. The point is that vetting hours are cheaper than discovering a problem after the person already has the alarm code.

## After you decide

If you hire, collect the employment or contractor paperwork that matches the classification you had reviewed. Issue keys and codes only after paperwork is complete. Record which keys were issued. If you decline, keep the decision notes job-related and brief.

Vetting does not end on day one. A person who passed a check can still mishandle a site. Pair vetting with training, supervision, and a way for clients to report problems. The next lesson covers training and the labor cost that training creates.

## Records you should be able to produce

Keep the application, interview notes, reference notes, consent for any check, the result handling notes, and the date access was granted. If a client or an insurer later asks how a person was placed on a site, you should be able to show a process, not a memory. Store those records in a locked file or a restricted digital folder. Do not leave Social Security numbers or check results in a shared crew chat.`,
    assignment: `Build a vetting checklist for one role: a night cleaner who will work alone in small offices. Include the written role, application items, interview questions that stay job-related, a skills observation, reference questions, consent before any background check, and the rule that keys are issued only after paperwork is complete. Add a note that screening language and adverse-action steps need professional review in your jurisdiction.`,
    knowledgeCheck: [
      {
        prompt: "A client contract requires a background check before anyone enters the building. A new hire has not been cleared, and a regular cleaner called out. What is the sound decision?",
        choices: [
          "Send the new hire for one night, because the client will not notice a single shift.",
          "Skip the check if the interview felt trustworthy.",
          "Do not place the uncleared person on that site; cover the shift another lawful way.",
          "Ask the new hire to borrow a cleared coworker's badge.",
        ],
        answer: 2,
      },
      {
        prompt: "In the lesson example, owner vetting time is $180.00, the screening package is $45.00, and a 3-hour paid trial at $16.00 is $48.00. What is the direct vetting cost in the example?",
        choices: [
          "$180.00, because owner time is the only real cost.",
          "$225.00, because the trial wage is optional and should be ignored.",
          "$273.00, because $180.00 + $45.00 + $48.00 equals the example total.",
          "$390.00, because that is the later example loss from skipping vetting.",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m09-l03",
    moduleId: "m09",
    slug: "training-supervision-and-labor-cost",
    title: "Training, supervision, and labor cost",
    minutes: 30,
    accessTier: "professional",
    sortOrder: 3,
    body: `## Training is a cost you must price

A new cleaner does not become productive because you handed over a mop. Training takes paid hours, supervisor time, chemicals, and a slower first weeks on real sites. If your bid assumes a fully trained pace on day one, the contract will consume the margin you thought you had. This lesson treats training as part of labor cost, not as an unpaid favor.

If the worker is an employee, training time is generally paid work time. Confirm wage-and-hour rules with a professional for your location. If the worker is a true independent contractor, the contractor prices training into the business. Do not use "training" as a reason to withhold pay from an employee.

## What a new cleaner must learn

Split training into four blocks.

Safety and chemicals. Teach label reading, dilution, gloves and eye protection, never mixing unknown products, and what to do with a spill. Show the safety data sheets you actually keep. A cleaner who cannot name the product in the bottle is not ready to work alone.

Site rules. Teach alarm codes, key control, locked-door procedure, what to do if a client employee is still in the building, and what never to touch: papers on desks, personal items, and equipment the scope excludes.

Method and standard. Teach the order of work, color-coded cloths if you use them, restroom sequence, trash and liner rules, and how a finished room should look. Use your checklist, not a verbal tradition.

Communication. Teach how to report damage, a shortage of supplies, a sick call, and a client request that is outside the scope. A cleaner who agrees to extra work on the spot can give away labor you did not price.

## A two-week onboarding shape

Week one can be classroom and shadowing: safety, cart setup, and working beside a trainer on a forgiving site. Week two can be supervised production: the new cleaner does the route while the trainer inspects and corrects. Do not send a brand-new person alone to a high-visibility lobby on the first night.

Write the plan with hours. If you cannot say how many paid hours training takes, you cannot put training in a bid or in a monthly budget.

## Supervision after training

Training ends. Supervision does not. A lead or owner should inspect a sample of rooms on a schedule, not only after a complaint. Inspection is labor. If a lead spends four hours a week checking sites, those hours belong in overhead or in the contract cost, depending on how you bid.

Also plan coverage. Illness, resignation, and a failed first month are normal operating events. A one-person company feels every absence. A small team still needs a named backup for each route.

## Worked first-month labor cost

These figures are a teaching example for one new employee on a small office route. They are not a wage survey.

The route needs 15 production hours a week. The wage is $16.50 per hour. Payroll burden in this example is 14 percent of wages, covering employer payroll tax and workers' compensation only. Loaded production wage is $16.50 × 1.14 = $18.81 per hour.

In week one, the person is paid 12 training hours and produces 6 hours of usable route work beside a trainer. Training wages: 12 × $16.50 = $198.00. Burden on those wages: $27.72. Trainer time: 12 hours at a lead rate of $22.00, plus 14 percent burden, is 12 × $25.08 = $300.96. Week-one training-related cost is $198.00 + $27.72 + $300.96 = $526.68, and you still received only 6 production hours.

In weeks two through four, the person works the 15-hour route. Production wages for 45 hours: 45 × $16.50 = $742.50. Burden: $103.95. A supervisor inspects 2 hours a week for three weeks: 6 × $22.00 = $132.00, plus 14 percent burden of $18.48, totaling $150.48.

First-month cash labor in the example:

- Week-one training-related cost: $526.68
- Weeks two through four production wages and burden: $742.50 + $103.95 = $846.45
- Inspection labor and burden: $150.48
- Total: $526.68 + $846.45 + $150.48 = $1,523.61

Usable production hours in the month are 6 + 45 = 51. The example cost per usable hour is $1,523.61 / 51 = $29.87. That is far above the $18.81 loaded production wage. The gap is training and supervision. After the person is trained, the hourly cost falls toward the loaded wage plus a smaller inspection share. A bid that uses only $16.50, or even only $18.81, ignores the first month and the ongoing lead time.

If you hire four people a year because of turnover, you repeat that first-month gap four times. Retention, clear schedules, and respectful supervision are cost controls, not slogans.

## Put the cost where it belongs

For a one-time residential job, training a new helper may sit in overhead. For a new commercial contract, the startup weeks may need a staffing plan and a cash reserve, because the monthly invoice may be flat while labor is heavy. Do not hide training by asking the new person to "practice" unpaid on a client site.

Document who was trained, on what date, and on which chemicals and sites. If a client or an insurer asks whether staff were instructed, a signed training log is stronger than a memory.

## Leading without becoming the only cleaner

As you add people, your job shifts toward hiring, training, inspection, and client communication. If you remain the only person who can close a building correctly, you do not yet have a team. You have helpers. The standard has to live on the checklist and in the trainer, not only in your hands.

Labor cost is wage plus burden plus training plus supervision plus the cost of coverage. The next modules use that fuller cost when you write scopes and estimate bids.

## Pay the hours you require

If you require a meeting, a chemical class, or a ride-along, put those hours on the time record. Unpaid required training is a wage problem, not a clever savings. Build the paid hours into the price of the work. Clients buy a finished site, and a finished site includes the time it takes to teach the person who cleans it.`,
    assignment: `Draft a two-week training plan for one new night cleaner. List the four training blocks, the paid hours in each week, who trains, and how inspection will work in weeks three and four. Using your own example wage and a burden percent you label as an assumption, calculate first-month labor cost and cost per usable production hour. State that wage-and-hour treatment of training time needs professional confirmation for your location.`,
    knowledgeCheck: [
      {
        prompt: "Why should a commercial bid avoid assuming a brand-new cleaner will hit a fully trained production pace on the first night?",
        choices: [
          "Because new cleaners are not allowed to use checklists until the second month.",
          "Because training, slower early production, and supervisor time are real labor costs that a day-one pace ignores.",
          "Because commercial clients always pay a separate training invoice.",
          "Because production rates apply only to residential work.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, first-month labor cost is $1,523.61 and usable production hours are 51. What is the example cost per usable hour?",
        choices: [
          "$16.50, because the wage is the cost per hour.",
          "$18.81, because only the loaded production wage counts.",
          "$29.87, because $1,523.61 divided by 51 usable hours is about $29.87.",
          "$1,523.61, because monthly cost and hourly cost are the same figure.",
        ],
        answer: 2,
      },
    ],
  },
];
