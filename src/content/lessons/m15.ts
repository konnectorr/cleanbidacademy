import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m15-l01",
    moduleId: "m15",
    slug: "job-costing-for-cleaning-contracts",
    title: "Cost each job from actual hours and supplies",
    minutes: 20,
    accessTier: "professional",
    sortOrder: 1,
    body: `Job costing is the habit of asking, for each contract or recurring job, what the work actually consumed and what it actually brought in. A monthly bank balance cannot answer that question. One profitable house route can hide a commercial site that loses money every night. If you only look at the company total, you will keep the wrong work and underprice the next bid.

Start with a job record. Give the site a name and an internal code. Record the price, the billing cycle, the scope summary, and the planned hours from the estimate. Then record what happens. Each pay period, capture labor hours by person and by site, including travel time if your people are paid for it, overtime, and supervisor time spent on that building. Capture payroll taxes and other labor burden in the way your bookkeeping already tracks them, or apply a burden rate you have calculated from real payroll costs. Guessing a low burden rate makes every job look healthier than it is.

Supplies and equipment belong on the job, not only in a company-wide expense pile. Track paper, liners, chemicals, and other consumables issued to the site. If you buy in bulk, allocate a reasonable share based on usage or on a simple issue log. Track equipment repairs and replacement that the site caused or required. Track subcontracted specialty work, parking, tolls, and after-hours access costs. Small amounts matter when the margin is thin. A site that "only" needs an extra case of liners every week can erase the profit you thought you had.

Compare actual cost to the estimate on a schedule, not once a year. A monthly job-cost sheet is enough for most small companies. Put planned labor hours next to actual labor hours. Put planned supply cost next to actual supply cost. Put revenue billed next to revenue collected if payment is late. Write one sentence on the variance: hours ran long because the crew was new, supplies ran high because occupancy rose, or the price was too low from the start. The sentence is as important as the numbers. Numbers without a cause become a shrug.

Separate owner labor from profit. If you still clean the site yourself, the job should carry a wage for that time, even if you do not write yourself a paycheck for every hour. Otherwise the job looks profitable only because your labor is invisible. The same is true of unpaid family help. Invisible labor is still a cost if the business would have to hire someone to replace it.

Watch for costs that hide in "overhead" and never reach a job. Supervision, inspection travel, complaint callbacks, and rework are job costs when they are caused by a site. If you dump them all into a general bucket, every contract looks similar and none of them is managed. You can still keep a company overhead line for rent, software, and insurance that truly serve the whole business. The point is to stop pretending that a high-maintenance site costs the same to support as a quiet one.

Use job costing to manage, not to punish. If hours are high, look at training, route order, equipment, and whether the scope grew. If supplies are high, look at waste, theft, occupancy, and whether the client is supposed to provide paper. If the price is simply below cost, that is a pricing and contract decision, which a later lesson covers. Do not cut the crew below the hours the scope requires and call that efficiency. Under-serving a site to make a cost sheet look good is how quality fails and contracts end.

Keep the records simple enough that they get filled in. A shared spreadsheet or bookkeeping class for each site can work if someone owns the update. Time clocks, crew apps, or paper timesheets all work if the hours are honest and coded to the job. The tool matters less than the weekly discipline. A perfect template that nobody updates is not job costing.

Job costing does not tell you what to bid on the next building by itself. It tells you whether your last estimate was close, and where production or price went wrong. Use that history when you estimate again. Do not copy a competitor's price, and do not assume a job that lost money this month will magically recover without a change in hours, supplies, scope, or price.

Numbers in a cost sheet are operating information. They are not tax advice and they are not a legal finding about what a client owes. If a costing dispute turns into a claim for extra payment, a deduction, or a contract interpretation, have a professional review the documents before you send a demand or sign a settlement.`,
    assignment:
      "Build a one-month job-cost sheet for one real or sample cleaning contract. Include planned and actual labor hours, a labor burden amount based on your real payroll method or a clearly labeled estimate, supplies issued, equipment or travel costs, billed revenue, and a wage for any owner hours on the site. Write three variance notes that name a cause, not just a number. Do not invent client revenue or hide owner labor to make the job look profitable.",
    knowledgeCheck: [
      {
        prompt: "Why is a company-wide monthly profit figure not enough for a cleaning business with several sites?",
        choices: [
          "Because banks forbid job-level records",
          "Because one profitable job can hide another job that loses money every service",
          "Because job costing is only required after a company hires fifty people",
          "Because supplies never affect whether a contract is worth keeping",
        ],
        answer: 1,
      },
      {
        prompt: "How should owner hours on a contract site be treated in job costing?",
        choices: [
          "Ignore them, because the owner does not need a wage",
          "Count them as profit, because the owner already owns the company",
          "Assign a wage or replacement cost so the job does not look profitable only because the labor is invisible",
          "Move them into marketing expense so the site margin stays high",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m15-l02",
    moduleId: "m15",
    slug: "cash-before-the-client-pays",
    title: "Plan cash for the gap before payment",
    minutes: 18,
    accessTier: "professional",
    sortOrder: 2,
    body: `Cleaning contracts often pay after the work is done. Payroll, fuel, and supplies usually do not wait. That gap is a cash problem even when the job is profitable on paper. A company can show a healthy margin on a cost sheet and still miss payroll because the invoice is sitting in a client's approval queue. Cash planning is the work of knowing how many weeks you must fund before money arrives, and of refusing growth you cannot fund.

Map the cycle for each contract. Note the service dates, the invoice date, the client's stated payment terms, and the date money actually arrived on the last few invoices. Stated terms and actual payment are often different. A "net 30" client who pays in 50 days is a 50-day client for cash purposes until the pattern changes. Add any retainage, portal delays, or required backup documents that slow approval. Then map your outflows: weekly or biweekly payroll, payroll taxes, supply purchases, equipment payments, insurance, and fuel. Put the dates on one calendar.

Calculate the cash the job needs before the first payment. If you start a site on the first of the month, invoice at month end, and collect 45 days later, you may fund six weeks or more of labor and supplies. Multiply the weekly cash cost by the number of weeks in that gap. Add a cushion for a late payment, a missed timesheet, or a supply price jump. That total is the working cash the contract consumes. If you do not have it, and cannot arrange it without putting payroll at risk, you are not ready to start the site, however attractive the price looks.

Invoice promptly and completely. Late invoices create late cash, and the delay is yours. Send the invoice on the day the contract allows, with the purchase order, timesheets, or inspection backup the client requires. A missing document is a common reason a payable sits untouched. Keep a log of invoice date, amount, documents sent, and follow-up dates. Follow up politely and on a schedule. Do not wait until payroll week to discover that nobody submitted the invoice.

Collect according to the agreement. Know who receives invoices, who approves them, and how payment is made. If a portal is required, learn it before the first bill. If a client pays slowly, ask what is holding the invoice. Sometimes the cause is a missing form. Sometimes it is a dispute about scope. Sometimes it is simply their process. Stay factual. Escalating with threats you cannot carry out, or stopping service without reading the contract, can create a larger problem than a late check.

Build a reserve from profitable work, not from hope. A simple rule is to set aside a portion of collected receipts into an account you do not use for daily spending, until you can cover a defined number of payroll cycles. The exact number depends on your client mix. A company paid on completion by homeowners has a different gap than a company paid by a large institution. Use your own collection history. Do not copy a reserve target from a slogan.

Be careful with growth that consumes cash. Adding three net-45 sites in one month can break a company that was stable with two net-15 sites. Before you accept a new contract, add its cash gap to the gaps you already carry. If the total exceeds your reserve and reliable incoming cash, delay the start, negotiate a deposit or faster billing if the buyer will agree, or decline. Winning work you cannot fund is not growth. It is a payroll emergency with a start date.

Owner draws should come after payroll, taxes, and the reserve rule, not before. It is tempting to treat a large client payment as personal income the day it arrives. If that payment was covering six weeks of already-spent labor, the money is replacing cash you already used. Write a draw rule and keep it. The business cannot be the owner's emergency wallet and also the crew's reliable employer.

Cash planning does not guarantee that every client will pay on time, and it does not replace credit judgment. It does keep you from confusing profit with cash. Profit is what remains after costs. Cash is what is in the account on Friday when payroll runs. Both numbers matter. Only one of them pays the crew this week.

Payment terms, late fees, stop-work rights, and collection letters can have legal effect. Treat any demand letter, lien discussion, or contract notice about nonpayment as a draft for professional review. This lesson teaches operating cash discipline. It is not advice on how to collect a debt in your jurisdiction.`,
    assignment:
      "Map the cash cycle for one real or sample contract. Record service dates, invoice timing, stated payment terms, actual or assumed collection delay, and weekly cash outflows for labor, burden, supplies, and fuel. Calculate the weeks of cash the job needs before the first payment, add a late-payment cushion, and compare that total to cash you could set aside without missing current payroll. Write a go or wait decision and the reason. Do not assume a client will pay faster than their history or stated process supports.",
    knowledgeCheck: [
      {
        prompt: "Why can a profitable cleaning contract still create a cash crisis?",
        choices: [
          "Because profit on a cost sheet always arrives in the bank the same night the work is done",
          "Because payroll and supplies are often due before the client pays the invoice",
          "Because cash planning is only needed for residential work",
          "Because job costing replaces the need to watch the bank balance",
        ],
        answer: 1,
      },
      {
        prompt: "What should you do before accepting a new contract with slow payment terms?",
        choices: [
          "Assume the client will pay faster than the terms because the work is important",
          "Add the new cash gap to the gaps you already carry and compare the total to reserve and incoming cash",
          "Start the site and worry about payroll after the first invoice is late",
          "Take an owner draw from the first week of billed revenue before payroll is covered",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m15-l03",
    moduleId: "m15",
    slug: "when-to-keep-or-exit-a-contract",
    title: "Decide when to keep or exit a contract",
    minutes: 18,
    accessTier: "professional",
    sortOrder: 3,
    body: `Not every contract should be kept for as long as the client will have you. Some sites are worth repairing. Some are worth finishing through the current term and not renewing. Some need a formal exit because they drain cash, people, or safety. The decision should rest on records, not on a bad Tuesday or on fear of an empty calendar. Keeping a harmful contract out of habit can block the capacity you need for work that fits.

Start with the job-cost and cash facts. Is the site covering labor, burden, supplies, supervision, and a share of overhead? Has it done so for more than one month, or was last month distorted by startup, a one-time event, or a billing error? Is payment slow enough that the job consumes reserve even when the margin is acceptable? A site can be profitable and still be a poor fit if it pays so late that payroll depends on other clients every cycle. Write the numbers down before you talk about feelings.

Then look at operations. Can you staff the hours without burning out the same two people? Does the building's access, scope, or condition make the written production rate impossible? Are complaints frequent because the scope is unclear, because the crew is weak, or because the client expects work the price never included? Separate problems you can fix from problems that are built into the deal. Training, route order, and a clearer checklist can fix some sites. A price that cannot buy the required hours will not be fixed by asking the crew to hurry.

People and safety matter. If the site requires unsafe work, harassment of the crew, or access practices that put people at risk, the keep-or-exit question is no longer only financial. Document what happened. Protect the crew. Get advice before you take a step that could breach the agreement. Do not send people back into a situation you already know is unsafe while you "wait and see" for another quarter.

If the facts say the contract might be saved, try a defined repair before you exit. Meet the site contact with the scope, the inspection notes, and the cost facts you are willing to share. Ask for a change you can name: a price adjustment, a scope reduction, a schedule change, or payment of overdue invoices. Set a review date. If the client agrees, write the change down and have it reviewed if it alters the contract. If nothing changes by the review date, you have learned something. Hope is not a repair plan.

If the facts say the contract should end, read the agreement before you announce anything. Notice periods, termination for convenience, termination for cause, and renewal windows differ. Missing a notice date can lock you into another term. Stopping service without the required notice can create a dispute. Calendar the dates as soon as you suspect you may not renew. This lesson cannot tell you what your contract allows. It can tell you not to guess.

Plan the exit as carefully as a startup. Decide the last service date. Plan crew communication so people are not surprised. Plan the return of keys, badges, and client property. Plan the final invoice and any open punch items. Leave the building in the condition the contract requires at the end, not in the condition of your frustration. A poor exit can follow you into references and future bids. A professional exit can preserve a relationship even when the deal no longer fits.

Do not exit in anger by email at midnight. Draft the notice, check it against the contract, and have a professional review it before it is sent. The same is true of any letter that claims breach, withholds payment, or agrees to a settlement. Everyday conversations can stay plain. Ending a contract is a legal step as well as an operating step.

After the decision, update the pipeline. If you exit a site, you need a plan for the hours and the cash that will disappear. If you keep a site after a repair, you need a date to check whether the repair held. Either way, write the decision and the reason in the job file. Future you, and anyone who later prices similar work, will need that record.

Keeping a contract does not guarantee that it will become easy, and exiting one does not guarantee that better work will appear next week. The point of the decision is to stop funding a known mismatch with unpaid owner hours and crew strain. Use the numbers, the scope, the payment pattern, and the notice rules. Then act on a date, not on a mood.`,
    assignment:
      "Choose one real or sample contract and write a keep-or-exit memo. Include job-cost results, payment timing, staffing strain, complaint pattern, and any safety concern. State whether you would repair, finish the term, or exit, and list the facts that support that choice. Calendar any notice or renewal date you would need to verify in the agreement. Mark the exit or amendment language as a draft for professional review. Do not send a termination notice as part of this assignment.",
    knowledgeCheck: [
      {
        prompt: "What should come first when you are deciding whether to keep a difficult cleaning contract?",
        choices: [
          "A same-day decision based on the most recent complaint",
          "Job-cost, cash, staffing, scope, and safety facts written down over more than a single bad night",
          "A promise to the client that you will stay no matter what the numbers show",
          "An immediate stop of service without reading the notice rules",
        ],
        answer: 1,
      },
      {
        prompt: "Why should you read the agreement before announcing that you will end a contract?",
        choices: [
          "Because notice periods and renewal windows can lock you in or create a dispute if you guess",
          "Because contracts never allow a contractor to stop work",
          "Because a professional exit is unnecessary if the site was unprofitable",
          "Because the site contact's verbal permission always replaces written notice",
        ],
        answer: 0,
      },
    ],
  },
];
