import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m11-l01",
    moduleId: "m11",
    slug: "how-to-read-a-cleaning-solicitation",
    title: "How to read a cleaning solicitation",
    minutes: 30,
    accessTier: "professional",
    sortOrder: 1,
    body: `## A solicitation is an instruction packet

A solicitation is the buyer's written invitation to submit an offer. It may be called a request for proposal, a request for quote, an invitation for bid, or a similar name. The name matters less than the instructions. Your job is to find what work is required, how the buyer will judge offers, when and how to submit, and what will make an offer non-responsive.

Read the whole packet before you price. Cleaning companies lose time when they jump to the square footage and miss a mandatory form, a wage determination, or a submission portal rule. This lesson is a reading method. It is not a promise that a complete reading wins the work.

Buying a course, including CleanBid, does not guarantee a contract award. A certificate of completion is a training record. It is not a government license, and it does not win government work.

## Where federal opportunities appear

SAM.gov is a United States government website. You use it directly. Entity registration on SAM.gov is free. You do not need to pay a third party to "register you with the government" in order for the registration itself to exist. Some companies sell help with paperwork. That help is optional. It is not a government fee, and it is not a substitute for reading SAM.gov yourself.

On SAM.gov you can search contract opportunities and maintain an entity registration if you pursue federal work. Create your own login. Watch for look-alike sites and for emails that demand payment to keep a registration active. Official registration is free. If a message asks you to pay the government to register, stop and verify on the government site.

State, city, school, and private buyers often use their own portals. The same reading habit applies: find the official notice, download the full packet, and calendar every deadline.

## Read in a fixed order

Use the same order every time so you do not skip a section.

1. Cover notice. Record the solicitation number, the buyer, the due date and time with time zone, the submission method, and the contracting contact.
2. Instructions to offerors. Find page limits, required forms, font or file rules, and whether late offers are rejected.
3. Evaluation factors. Learn whether the buyer will award to the lowest priced responsive offer or will weigh technical approach, past performance, and price.
4. Scope of work or performance work statement. This is the cleaning job: buildings, frequencies, tasks, staffing hours, and quality standards.
5. Wage and labor clauses, if present. Some public contracts require specific wage rates and fringe benefits. Price from the document, not from your usual wage.
6. Insurance, bonding, licenses, and security requirements.
7. Site-visit and question rules.
8. Attachments: maps, fixture counts, prior contractor hours if provided, and pricing sheets.
9. Amendments. A later amendment can change the due date or the scope. The latest amendment controls.

If the packet is long, make a one-page digest. The digest is for you. The offer still has to follow the original instructions.

## Responsive versus attractive

A responsive offer follows the instructions. An attractive offer may have a good price and still be rejected if a required signature, form, or site-visit attendance is missing. Read for "shall" and "must." Those words usually mark mandatory items. "May" usually marks optional items. If you are unsure, submit a written question by the deadline instead of guessing.

Past performance sections often ask for similar work. Similar usually means comparable size, setting, or complexity, not "any cleaning you have ever done." Do not invent contracts. If you lack past performance, say what you have and follow the instructions for new offerors.

## Worked timeline example

These dates are a teaching example, not a real solicitation.

The notice is posted on March 2. Written questions are due March 10 at 2:00 p.m. local time. A mandatory site visit is March 12 at 9:00 a.m. Offers are due March 24 at 3:00 p.m. local time. An amendment on March 16 moves the offer due date to March 26 at 3:00 p.m. and adds two restrooms to the scope.

If you calendar only the original March 24 date, you may submit on time for a packet that no longer exists, or you may miss the new date if you ignore the amendment. If you skip the March 12 visit and the visit is mandatory, the buyer may reject the offer even if the price is careful. If you send questions on March 11, you may receive no answer.

Count the working days you actually have. From March 16, when the scope changed, to March 26 is ten calendar days. In that window you must revise hours, revise price, complete forms, and submit. A solicitation is a schedule as much as it is a scope.

## Pricing sheets and math the buyer will check

Many packets include a pricing sheet. Fill every required line. If the sheet asks for a monthly price and an annual price, compute the annual figure from the monthly figure and check the multiplication. If the sheet asks for hourly rates for extra work, use rates that still cover burden and margin. Do not leave a line blank unless the instructions allow it.

If the buyer provides estimated hours, treat them as the buyer's estimate, not as your production study. You still need your own hours from the scope and the walkthrough. If your hours differ sharply, understand why before you submit.

## Keep a submission checklist

Before you upload or deliver, confirm the solicitation number, the amendment acknowledgments, the signed forms, the price sheet, the technical response if required, and the delivery method. A strong cleaning plan that arrives at the wrong portal is not an offer the buyer can evaluate.

Reading is the first bid skill. The next lesson is the decision to bid or not to bid. The lesson after that covers site visits and questions.

## Mark every requirement as you read

Print or copy the packet and mark each requirement with one of three notes: done, need, or not applicable. "Need" items become a list with an owner and a date. This is slower than highlighting randomly, and it is faster than discovering a missing form on the due date. Keep the marked packet with your digest so a second person can check your work.

If the solicitation incorporates documents by reference, open those documents. A wage determination or a building exhibit that is "attached" only as a link is still part of the job. A price built without that exhibit is a price for a different contract.

## Note the period of performance

Find the start date, the base period, and any option periods. A one-year base with four option years is not the same cash plan as a six-month job. Price the base period the buyer asked you to price. Do not assume options will be exercised. Do not staff as if a short contract will automatically continue. The solicitation, not hope, defines how long the buyer is asking you to commit.`,
    assignment: `Create a one-page solicitation digest template with fields for solicitation number, buyer, due date and time zone, submission method, evaluation method, mandatory site visit, question deadline, wage clauses, insurance, pricing-sheet lines, and amendments. Then fill the template using a public cleaning or janitorial notice you find yourself on an official buyer site or on SAM.gov. Do not pay anyone to register you on SAM.gov. Note that reading a notice does not mean you will bid, and that a course certificate does not win the work.`,
    knowledgeCheck: [
      {
        prompt: "Which statement about SAM.gov is accurate for a student pursuing federal opportunities?",
        choices: [
          "SAM.gov registration is a paid government service, and a course certificate replaces registration.",
          "SAM.gov is a government website the student uses directly, and entity registration is free.",
          "A third party must register the student, because the government site cannot be used directly.",
          "Buying CleanBid automatically registers the business and awards federal work.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson timeline, an amendment on March 16 moves the offer due date from March 24 to March 26 at 3:00 p.m. What should the offeror do?",
        choices: [
          "Ignore the amendment and submit on March 24 to the original packet only.",
          "Treat the latest amendment as controlling, revise for the added restrooms, and submit by the new due time.",
          "Skip the mandatory site visit because the due date moved.",
          "Send questions on March 20 and assume the buyer must answer.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m11-l02",
    moduleId: "m11",
    slug: "bid-or-no-bid-decisions",
    title: "Bid or no-bid decisions",
    minutes: 27,
    accessTier: "professional",
    sortOrder: 2,
    body: `## Not every posted job is your job

A bid costs estimator time, walkthrough time, insurance certificates, and sometimes a bond. A no-bid is a professional decision, not a failure of ambition. The purpose of a bid/no-bid review is to decline work you cannot staff, cannot insure, cannot reach, or cannot price with a remaining margin, before you spend the week.

Buying a course does not create capacity, and it does not guarantee that a buyer will award you a contract. You still have to decide whether this opportunity fits the company you actually operate.

## Check fit before you fall in love with the revenue

Ask these questions in order.

Can you do the work as written? If the scope includes floor refinishing, window washing at height, or medical-waste handling you do not perform, either partner that piece lawfully or decline. Do not bid a scope you intend to ignore.

Can you staff it? Count the labor hours and the service window. A building that needs six people between 6 p.m. and 10 p.m. is a staffing problem even if the annual revenue looks attractive.

Can you reach it? Travel time is labor. A site ninety minutes away may destroy a night route.

Can you meet the insurance, bonding, license, and security rules on the start date? If the buyer requires a coverage limit you cannot obtain in time, the offer is not ready.

Can you survive the payment terms? Some buyers pay slowly. If you cannot fund payroll while you wait, the contract can harm the rest of the business.

Do you understand how the buyer will choose? A lowest-price award and a best-value award are different pursuits. If past performance is heavily weighted and you have none that matches, your chance may be thin. Thin is not always a no-bid, but it should be a conscious choice.

## Unwinnable and unprofitable are different

Some opportunities are unwinnable for you right now: missed mandatory visit, missing registration the solicitation requires, or a due date you cannot meet. Some are winnable and still unwise: a price war that leaves no margin, or a building whose hours you cannot estimate because access was refused and the packet is vague.

Write the reason for a no-bid in one or two sentences. Over time, those notes show patterns, such as sites outside your radius or packets that require a license you do not hold.

## Worked bid/no-bid example

These numbers are a teaching example.

A city packet asks for nightly cleaning of a community center. Your hour estimate is 4.5 labor hours per visit, five nights a week. Monthly hours: 4.5 × 5 × 4.33 = 97.425 hours. Loaded labor is $21.40 per hour. Monthly labor is 97.425 × $21.40 = $2,084.895, which rounds to $2,084.90. Supplies, equipment, and travel in the example add $310.00. Monthly direct cost is $2,394.90. Overhead at 12 percent of direct cost is $287.39. Monthly cost is $2,682.29.

You want a 15 percent margin. Price = cost / (1 − 0.15) = $2,682.29 / 0.85 = $3,155.64. The incumbent's last public price, if the packet or a public record shows one, is not in this example. Suppose instead that a colleague tells you "those jobs always go for about $2,400." That rumor is not a reason to bid $2,400. At $2,400 your example cost is $2,682.29, so you would lose $282.29 a month before any surprise hours.

Now add a second fact. The packet requires a $1,000,000 liability limit. Your current policy is $500,000, and your agent says the higher limit cannot be bound before the start date. Even if the price could work, the requirement fails. The decision is no-bid, or a bid only if the buyer amends the requirement. Hoping the buyer will overlook insurance is not a plan.

A third fact can also force a no-bid. Preparing the offer will take 18 owner hours. If you already have three proposals due the same week, you may no-bid a smaller, distant job to finish a closer one you can staff. Capacity is a bid input.

## When a bid is reasonable

A bid is reasonable when the scope matches your services, the hours fit your crew, the site is reachable, the requirements can be met, the payment terms are survivable, and your price can cover cost and a margin. You still might not win. Award decisions belong to the buyer. Your control is the quality of the decision to pursue and the quality of the offer you submit.

## Record the decision

Keep a simple log: solicitation number, due date, bid or no-bid, and the reason. If you bid, note the price and later the result. Do not treat a loss as proof that bidding is pointless, and do not treat a win as proof that every similar packet should be pursued. The log is how you learn which work your company can carry.

The next lesson covers site visits and questions, which often change a tentative bid into a firm yes or no.

## Separate desire from evidence

Owners sometimes bid because the building is prestigious or because a slow month created fear. Prestige does not pay payroll. Fear does not create crew hours. Write the evidence first: hours, wage rules, insurance, travel, and cash. Then decide. If the evidence is incomplete because the packet is vague, the decision can be "no-bid unless the buyer answers these questions." That is still a decision.

If you are a new company, a smaller private office with a clear scope may teach you more than a large public packet you cannot staff. Growth that starts with a contract you cannot perform is not growth. It is a complaint file.

## Revisit a tentative yes after the walkthrough

A packet can look feasible on paper and fail on site. If the walkthrough shows neglected restrooms, no storage, or a service window shorter than the notice suggested, reopen the bid/no-bid decision. Sunk reading time is not a reason to submit. The hours you have not yet spent on forms are still yours to save.

Tell the buyer promptly if you will not attend a mandatory visit you already registered for, if the instructions ask for that courtesy. Silence is worse than a polite withdrawal.

## Do not bid only to "get on a list"

Some owners submit a careless price so a buyer will remember the company name. A careless offer can also teach the buyer that your numbers are unreliable. If you want to be known, submit only when the offer is complete and the price is one you can perform. A no-bid with a short, professional note is better than a bid you would regret winning.`,
    assignment: `Complete a bid/no-bid sheet for a hypothetical solicitation. Include scope fit, staffing hours, travel, insurance and bonding, licenses, payment terms, evaluation method, and preparation time. Calculate monthly hours from your own example visit hours and 4.33 weeks. Calculate a margin price from an example cost. Write a bid or no-bid decision with two evidence-based reasons. State that pursuing or winning work is not guaranteed by completing a course.`,
    knowledgeCheck: [
      {
        prompt: "A packet requires a liability limit your insurer cannot bind before the start date. What is the sound bid/no-bid response?",
        choices: [
          "Bid anyway and hope the buyer will not check certificates.",
          "Treat the unmet requirement as a no-bid unless the buyer amends it or coverage can be bound in time.",
          "Lower the cleaning price to offset the missing insurance.",
          "Submit a certificate from a different company without telling the buyer.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, monthly cost is $2,682.29 and the desired margin is 15 percent. What margin price does the lesson calculate?",
        choices: [
          "$2,400.00, because a rumor sets the market price.",
          "$3,084.63, because a 15 percent markup is the same as a 15 percent margin.",
          "$3,155.64, because $2,682.29 divided by 0.85 is $3,155.64.",
          "$2,682.29, because break-even is the bid price.",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m11-l03",
    moduleId: "m11",
    slug: "site-visits-and-solicitation-questions",
    title: "Site visits, questions, and amendments",
    minutes: 28,
    accessTier: "professional",
    sortOrder: 3,
    body: `## The visit and the question period are part of the offer

Many solicitations include a site visit and a deadline for written questions. These steps exist so offerors can see the building and so the buyer can answer once, in writing, for everyone. Treat them as mandatory process even when the visit itself is optional. A missed question deadline can leave you pricing a guess. A verbal hallway comment is not a reliable change to the scope.

If the solicitation says the visit is mandatory, attend as instructed, sign the sheet if one is provided, and arrive on time. Buyers may reject offers from companies that skipped a mandatory visit. Confirm the rule in the packet. Do not rely on a rumor that "they never check."

## Prepare for the visit

Read the scope before you go. Bring the digest, a measuring tool if allowed, and a way to take notes. Follow escort rules. Do not wander into occupied offices or photograph restricted areas. If the buyer limits the time, use the time on restrooms, kitchens, floor types, storage, and access, not on a long sales conversation.

Ask only the questions the visit rules allow. Some buyers forbid questions on site and require written questions later. If you receive a verbal answer, write it down as unverified and submit the question in writing if the period is still open.

## What to look for on a bid walkthrough

Confirm cleanable area against the packet. Count restrooms and fixtures. Note floor types, glass, kitchens, and trash volume. Look at soil and at any startup condition. Check parking, loading, elevators, and after-hours entry. Ask where a cart may be stored. Note occupied hours. If the packet square footage and your observation disagree, write both numbers and plan a written question.

Also look for work the packet forgot to mention and for work the packet included that the building does not contain. Either mismatch belongs in a question, not in a silent assumption.

## How to write questions

Write questions that a contracting officer can answer without guessing what you meant. Cite the page and section. Ask one issue per question. Avoid questions that reveal your price or your staffing plan. Avoid questions that ask the buyer to do your estimating.

Weak: "The building seems big. Can you tell us more?"
Stronger: "Section C.3 lists 22,000 square feet. During the site visit, rooms 110 and 112 appeared locked and were described as vacant. Are those rooms included in the cleanable area for the base period?"

Submit questions by the method and deadline in the packet. Keep a copy of what you sent and the date. If the buyer posts answers, read every answer, including answers to other offerors' questions. Those answers can change the job for everyone.

## Amendments after questions

Buyers often issue an amendment that posts the answers, changes a date, or revises the scope. Acknowledge amendments exactly as the instructions require. Reprice if the answers change hours, wages, or frequencies. An offer built on the original packet after a scope amendment is an offer for the wrong job.

## Worked discrepancy example

These numbers are a teaching example.

The packet lists 18,000 cleanable square feet and five visits a week. Your site notes support 18,000 square feet, but the restroom count on the pricing exhibit is six restrooms, and you counted eight. In your example, each extra restroom adds 0.35 labor hours per visit.

Two missing restrooms: 2 × 0.35 = 0.70 labor hours per visit. Monthly extra hours: 0.70 × 5 × 4.33 = 15.155 hours. At a loaded labor rate of $22.00, the monthly labor difference is 15.155 × $22.00 = $333.41. If you stay silent and price six restrooms, you may win a job that needs $333.41 more labor each month in this example, before supplies.

You submit a written question before the deadline. The buyer amends the exhibit to eight restrooms and extends the due date by four days. You revise the hours and the price. That is the process working. If you had waited until after the question deadline, you might have had to choose between a no-bid and a price that ignored two restrooms.

## After the answers arrive

Update the digest, the hour estimate, and the bid/no-bid decision. A newly confirmed wage determination or a newly required night porter can turn a tentative bid into a no-bid. That change is cheaper before submission than after award.

Do not contact the buyer to negotiate scope outside the rules. Do not offer gifts. Follow the communication rules in the packet. Professional distance protects the process and your company.

## Keep a visit file

Store the sign-in confirmation, notes, photos you were allowed to take, questions, answers, and amendments together. If you win, the startup team will need those notes. If you lose, the file still teaches you how that buyer writes a packet.

Site visits and questions do not guarantee an award. They reduce the chance that you price a building you did not see or a scope the buyer later says you should have understood. Combined with a careful reading and an honest bid/no-bid decision, they are how a cleaning company pursues work without gambling the route.

## If you cannot attend

If the visit is optional and you cannot attend, decide whether you can still estimate the hours. For a familiar building type with a detailed fixture list, you might proceed with written questions. For a complex or neglected site, an optional visit is still the responsible choice. If the visit is mandatory and you miss it, do not submit and hope. Read the remedy, if any, in the packet. Often there is none.

When a colleague attends for your company, brief that person on the scope and the open questions. A visit without notes is a missed visit.

## Close the loop in the price

Every confirmed answer that changes hours, wages, or supplies must appear in the estimate. A question file that never reaches the pricing sheet is unfinished work. Before submission, read the answers once more and tick each one against the price. That last check is part of the site-visit process, not an extra courtesy.

If an answer is unclear, and the question period is closed, price the written scope as amended and note the remaining risk in your internal file. Do not invent a private interpretation and treat it as the buyer's promise.`,
    assignment: `Write five solicitation questions for a hypothetical cleaning packet. Each question must cite a section, ask one issue, and avoid revealing price. Include one question about a square-foot or restroom discrepancy, one about consumables, and one about the service window. Then calculate the monthly labor effect of a sample discrepancy using your own example hours, five visits a week, 4.33 weeks, and a loaded labor rate. State that verbal answers should be confirmed in writing.`,
    knowledgeCheck: [
      {
        prompt: "A buyer answers your scope question verbally during a site visit. What should you do if the written question period is still open?",
        choices: [
          "Treat the verbal answer as a contract change and lower your price immediately.",
          "Submit the question in writing by the deadline and rely on the buyer's written answer or amendment.",
          "Ignore the issue, because site visits are only for introductions.",
          "Ask other offerors to confirm the verbal answer after the deadline.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, two extra restrooms add 0.70 labor hours per visit. At five visits a week, 4.33 weeks, and $22.00 loaded labor, what monthly labor difference does the lesson calculate?",
        choices: [
          "$22.00, because the rate is the difference.",
          "$333.41, because 15.155 monthly hours times $22.00 is $333.41.",
          "$0.70, because visit hours and monthly dollars are the same.",
          "$15.155, because hours do not need to be multiplied by the labor rate.",
        ],
        answer: 1,
      },
    ],
  },
];
