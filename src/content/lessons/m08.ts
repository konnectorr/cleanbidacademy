import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m08-l01",
    moduleId: "m08",
    slug: "scheduling-cleaning-jobs",
    title: "Scheduling cleaning jobs",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 1,
    body: `A schedule is a promise about time. Clients plan their day around your arrival. You plan travel, supplies, and energy around the jobs you accepted. A simple scheduling system keeps those promises visible so you do not double-book, arrive late, or forget a recurring visit. You do not need expensive software to start. You need one calendar, a few rules, and the habit of writing every job down.

## Put every job on one calendar

Choose one place for the schedule: a paper planner, a phone calendar, or a basic booking tool. Use that place for every visit, including friends, make-up cleans, and supply runs that affect the day. If a job is not on the calendar, it does not exist.

For each visit, record the client name, address or area, start window, expected length, and any access note such as a lockbox or a dog. Color or mark recurring jobs differently from one-time jobs if that helps you see the week. Keep client phone numbers in the client file, not only in a text thread.

Set a booking rule you can keep. For example: you confirm a visit only after the calendar shows the time is free, travel fits, and you have the supplies. Do not confirm from memory while standing in a grocery aisle.

## Build days that can actually happen

Travel time is part of the job. Two homes on opposite sides of town with no gap will make you late even if each clean is estimated well. Leave a buffer between visits for packing up, driving, parking, and a short reset. If a job often runs long, give it the longer block instead of hoping.

Group jobs by area when you can. A Tuesday route in one town is easier than a zigzag across three towns. Recurring clients should get a standing day and window when possible. Standing appointments reduce the weekly puzzle and help clients plan.

Protect a small amount of open time for quotes, supply restocks, and a return visit if a complaint needs a reclean. A calendar packed to the minute has no room for real life. If you get sick or a car fails, that open time is also where you move work.

Tell clients the arrival window you can keep, such as a one-hour window, rather than a minute you will miss. If you will miss the window, message before it ends and offer a new time. Silence is worse than a late notice.

## Changes, cancellations, and holds

Write a simple change rule and put it in the welcome note: how much notice you ask for, what happens if you must move a visit, and how a client can cancel. Apply the rule the same way for similar situations. If you charge a late-cancel fee, the amount and the notice period need to be clear before the client books. Fee and cancellation terms can be regulated or disputed. Have those terms reviewed by a professional before you rely on them.

When a client pauses service, mark the calendar and write the restart date. When you add a new recurring client, place the next four visits on the calendar, not only the first one. Future visits that live only in your head get lost when the week fills up.

If you share the calendar with a helper later, decide who can move a job. At the start, that person is you.

## Worked example

Avery’s Thursday used to be three homes booked back to back from memory. One week the second client added interior windows without telling Avery until arrival. The third client waited forty minutes. Avery changes the system. Every Thursday job goes on one calendar with a travel buffer. Window add-ons must be booked the day before. The third client now has a later window that matches the real route.

A new client asks for Thursday at 10 a.m. Avery checks the calendar, sees the morning is full, and offers Thursday at 2 p.m. or Friday at 10 a.m. The client takes Friday. Avery writes the visit down, sends a confirmation with the window and the address check, and adds a reminder the day before. The week is less clever and more reliable. That is the point of scheduling.

## Common mistakes

Keeping the schedule in scattered texts is how double-booking starts. Ignoring travel time makes every afternoon late. Confirming a job before checking the calendar creates promises you cannot keep. Letting recurring visits float with “sometime next week” frustrates clients who need a day. Filling every gap leaves no room for a reclean or a delay.

Do not share a client’s address in a group chat that includes people who do not need it. Do not move a client’s visit without telling them. Do not keep a job on the calendar after the client cancelled, or you may drive to an empty house.

## A practical close

Choose one calendar and move every current or upcoming job onto it this week. Add travel buffers and a written arrival window. Write your change and cancellation rule in plain language, and mark fee language for professional review. Scheduling is finished for the week when every promised visit has a time, a place, and a way for the client to know you are coming.`,
    assignment:
      "Put your next week of real or practice jobs on one calendar. For each visit, record the client, area, arrival window, expected length, travel buffer, and access note. Write a short confirmation message and a plain-language change or cancellation rule. If the rule includes a fee, mark it for professional review before you use it with clients.",
    knowledgeCheck: [
      {
        prompt: "What is the safest place to keep cleaning appointments?",
        choices: [
          "In memory, as long as the week is not too busy",
          "On one calendar that includes every visit, with time, place, and access notes",
          "Only in client text threads, so the calendar stays empty",
          "On a public social post so clients can see when you are nearby",
        ],
        answer: 1,
      },
      {
        prompt: "A new client asks for a time that is already full on your calendar. What should you do?",
        choices: [
          "Confirm the full time anyway and shorten the other jobs that day",
          "Ignore the request until the client books someone else",
          "Offer other open times that fit travel and the rest of the route",
          "Post the existing client’s address and ask the new client to wait outside",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m08-l02",
    moduleId: "m08",
    slug: "checklists-and-supply-routines",
    title: "Checklists and supply routines",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 2,
    body: `A checklist is a written list of the tasks a visit should include. A supply routine is the habit of knowing what you have, what you used, and what you must replace before the next job. Together they protect quality when you are tired, rushed, or working in an unfamiliar home. Memory is not a system. Paper or a phone note is a system.

## Build checklists from the scope you sell

Start with the standard visit you described in your listing or welcome note. Turn each inclusion into a line: kitchen counters, sink, stovetop, appliance exteriors, bath fixtures, toilet, floors, dusting of agreed surfaces, trash if included. Add a last line for the walk-through and the completion note.

Make separate lists for add-ons, such as inside the oven or interior windows, so extras do not get mixed into the standard visit by accident. Make a first-visit list that includes the arrival walk, damage notes, and scope confirmation. Make a closing list: lights, locked doors if that was the arrangement, alarm steps, and a check that you did not leave a cloth or bottle behind.

Keep the list short enough to use. A three-page essay will stay in the bag. A one-page list gets checked. If a client has a special instruction, such as “do not use spray on the stone,” write it at the top of that client’s list.

Use the checklist during the job, not only after. Check rooms off as you finish them. A closed door still gets a look unless the client asked you to skip that room.

## Run a supply routine that matches the route

List the products and tools a standard visit needs: cloths, mop or floor tool, vacuum if you bring one, bags, gloves, and the cleaners you actually use. Follow label directions. Keep products in labeled bottles. Do not mix chemicals. If a product’s safety sheet or local rule is unclear, stop and get professional review or the manufacturer’s guidance before you use it on a client’s surface.

Before the day starts, check that the caddy is complete. After the day ends, restock what you used and wash or replace cloths. Keep a small backup of the items that stop a job if they run out, such as trash bags, gloves, and the all-purpose cleaner you rely on. Write a reorder point: when you open the last backup, buy more.

Track supplies in a simple notebook or sheet: item, amount on hand, and date bought. You do not need a warehouse system. You need to avoid arriving without the tool the job requires.

Store client-requested products separately and label them with the client name. Do not use one client’s specialty product in another home.

## Connect checklists, supplies, and time

If a checklist regularly takes longer than the time you booked, the scope, the price, or the time block is wrong. Fix the mismatch. Do not quietly drop checklist lines to catch up. Tell the client if the visit needs more time or a smaller list.

If you add a helper later, the checklist becomes the training tool. For now, it is how you deliver the same visit on a good day and a hard day.

## Worked example

Robin’s standard visit includes kitchen, two baths, floors, and dusting. Robin writes a one-page checklist in that order, plus a last walk-through. A client note at the top says the stone counters need the client’s own cleaner, which sits under the sink. Robin packs that reminder with the job sheet.

On Wednesday the vacuum bag is nearly full. The reorder note says to replace bags when one spare remains. Robin replaces the bag that night and buys two more. Thursday’s first home has a closed office door. The checklist says to check closed rooms unless the client skipped them. Robin knocks, finds the office on the list, and cleans it. Without the list, the room might have been missed the way a closed guest bath was missed last month. The supply check and the checklist both prevented a weak visit.

## Common mistakes

Writing a checklist and never looking at it is the same as having no checklist. Copying a generic list that includes tasks you do not sell creates confusion. Running out of a basic item mid-route turns a planned day into a store trip. Mixing unlabeled bottles is unsafe. Using a client’s product without reading the label can damage a surface.

Do not leave chemicals within reach of children or pets. Do not store dirty cloths with clean ones. Do not skip the last walk-through because the next job is close. The walk-through is part of the checklist, not an optional extra.

## A practical close

Write a one-page checklist for your standard visit and a short add-on list. Write a caddy list and a restock habit for the end of each workday. Put client-specific cautions at the top of that client’s notes. Checklists and supplies are working when you can finish a visit without guessing what “done” means or whether the bag in the vacuum is empty.`,
    assignment:
      "Create a one-page checklist for your standard cleaning visit, a short add-on list, and a last walk-through. Then write your caddy list, a restock step for the end of the day, and a reorder point for two items that would stop a job if they ran out. Add one example of a client-specific caution you would put at the top of a job note. If a product’s safe use is unclear, note that you will check the label or get professional guidance before using it.",
    knowledgeCheck: [
      {
        prompt: "What should a standard-visit checklist be based on?",
        choices: [
          "Every task a client might imagine, even if you do not sell it",
          "The scope you actually sell, plus a last walk-through",
          "A competitor’s list copied without changes",
          "Only the rooms that look dirty when you arrive",
        ],
        answer: 1,
      },
      {
        prompt: "You notice you are opening the last spare vacuum bag. What should the supply routine tell you to do?",
        choices: [
          "Wait until the bag fails in a client’s home, then look for a store",
          "Borrow a bag from the next client’s closet without asking",
          "Buy more because you have reached the reorder point",
          "Skip vacuuming for the rest of the week and hope clients do not notice",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m08-l03",
    moduleId: "m08",
    slug: "invoicing-and-a-weekly-operating-rhythm",
    title: "Invoicing and a weekly operating rhythm",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 3,
    body: `An invoice is a clear request for payment. A weekly operating rhythm is the short set of habits that keeps the calendar, the checklists, the supplies, and the money in the same picture. Without invoicing, finished work can sit unpaid. Without a weekly rhythm, small misses pile up until the business feels chaotic even when the cleaning itself is fine.

## Write invoices a client can understand

Each invoice should show your business name, the client name, the service date, the address or a job reference, the tasks or package, any add-ons, the amount due, how to pay, and the due date. If you collected a deposit, show it. If tax applies to your service where you work, show it the way your tax advisor or local rules require. Sales tax on cleaning services is not the same in every state or city. Do not guess. Get professional review from a tax preparer or the state revenue office before you add or skip tax lines.

Send the invoice the same day as the visit when you can, or on the schedule you promised. Use a numbered invoice so you can find it later. Keep a copy. A text that says “you owe me for today” is weaker than a simple invoice the client can match to the visit.

Offer payment methods you can actually track, such as a bank transfer, a card processor, or a check. Record the payment when it arrives. If a payment is late, send a polite reminder with the invoice number and the amount. Do not add a late fee unless the fee was disclosed before the work and you have confirmed the fee is allowed. Collection letters, liens, and court steps are not do-it-yourself projects. Get professional review if a client will not pay after reminders.

## Match invoices to the work that was done

Invoice the agreed scope and any add-ons the client approved. Do not add a surprise charge for a task the client did not accept. If you could not finish a room, say so on the invoice or in the completion note and adjust the amount if that is the fair result. Clear invoices prevent the complaint that “the bill does not match the clean.”

For recurring clients, decide whether you invoice after each visit or on a weekly or monthly cycle. Put that cycle in the welcome note. Consistency matters more than the particular cycle.

## Build a weekly rhythm you can keep

Pick a regular time, such as Friday afternoon or Sunday evening, and run the same short review.

Look at next week’s calendar. Confirm visits, travel buffers, and access notes. Look at this week’s jobs. Mark which invoices were sent and which payments arrived. Restock supplies and note anything that ran out. Read client notes for special instructions on upcoming visits. Write down one problem to fix, such as a late arrival pattern or a checklist line that keeps getting skipped. Choose the outreach or listing check you will do next week if you still need clients.

The review can take less than an hour if the records are simple. The point is repetition. A weekly rhythm catches an unpaid invoice, a missing door code, and an empty bottle before they become a Monday emergency.

Keep business money and personal money separate if you have already opened a business account. Record income and supply costs in one place. Bookkeeping details and tax filings need a qualified preparer. This lesson only asks you to keep the weekly facts straight.

## Worked example

Casey finishes three visits on Thursday. That evening Casey sends three numbered invoices. Each shows the date, the standard visit, one approved oven add-on, the amount, and payment by bank transfer due in seven days. One client had asked for interior windows, then declined when Casey quoted the add-on. The windows are not on the invoice.

On Sunday, Casey runs the weekly review. Two invoices are paid. One is not yet due. Next week’s calendar has a new client on Tuesday. Casey confirms the lockbox note and adds a travel buffer. The cloth supply is low, so Casey washes a load and buys more. One visit ran long because the checklist was skipped and a room had to be redone. Casey writes “use the checklist in the home, not after” as the one fix for the week. The money, the calendar, and the quality note are now in the same review.

## Common mistakes

Waiting weeks to invoice makes payment feel optional. Sending a vague total with no date or task list invites questions. Charging tax, a late fee, or a cancellation fee without checking local rules can create a bigger problem than the original bill. Mixing personal and business payments makes the weekly review harder. Skipping the weekly review because the week “went fine” is how an unpaid invoice sits unnoticed.

Do not share one client’s invoice with another client. Do not threaten legal action in a first reminder. Do not keep working for a client who repeatedly does not pay without deciding, in writing, whether the account continues.

## A practical close

Create a simple invoice template with the fields in this lesson. Send or practice-send an invoice the same day as the next finished job. Put a weekly review on your calendar and run it once, even if the week was quiet. Mark tax, late fees, and unpaid-account steps for professional review. Invoicing and a weekly rhythm turn finished cleaning into a business you can see and steer.`,
    assignment:
      "Draft an invoice template that includes business name, client, service date, job reference, tasks or package, add-ons, amount due, payment method, and due date. Then write your weekly review checklist: next week’s calendar, invoices sent, payments received, supplies, client notes, and one fix for the coming week. Mark sales tax, late fees, and unpaid-account steps for professional review before you use them.",
    knowledgeCheck: [
      {
        prompt: "What should a cleaning invoice make easy for the client to see?",
        choices: [
          "Only a total, with no date or description of the visit",
          "The visit date, what was done, any approved add-ons, the amount, and how to pay",
          "A surprise fee for tasks the client declined",
          "Another client’s unpaid balance, as a warning",
        ],
        answer: 1,
      },
      {
        prompt: "What belongs in a weekly operating review for a small cleaning business?",
        choices: [
          "Only new logo ideas, with no look at the calendar or unpaid invoices",
          "A check of next week’s visits, invoices, payments, supplies, client notes, and one fix",
          "A decision to skip records if the cleaning itself felt fine",
          "A public post listing every client who has not paid yet",
        ],
        answer: 1,
      },
    ],
  },
];
