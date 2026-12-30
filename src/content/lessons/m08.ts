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
    body: `## Learning objectives

- Keep every cleaning visit on one calendar, with time, place, length, and access notes.
- Build days that include travel buffers, area grouping, and a little open time.
- Confirm a visit only after the calendar shows the time is free and the route can happen.
- Write a change and cancellation rule in plain language, and get professional review if fees are involved.
- Tell clients the arrival window you can keep, and message before the window ends if you will miss it.

A schedule is a promise about time. Clients plan their day around your arrival. You plan travel, supplies, and energy around the jobs you accepted. A simple scheduling system keeps those promises visible so you do not double-book, arrive late, or forget a recurring visit. You do not need expensive software to start. You need one calendar, a few rules, and the habit of writing every job down.

## Practical explanation

Choose one place for the schedule: a paper planner, a phone calendar, or a basic booking tool. Use that place for every visit, including friends, make-up cleans, and supply runs that affect the day. If a job is not on the calendar, it does not exist.

For each visit, record the client name, address or area, start window, expected length, and any access note such as a lockbox or a dog. Color or mark recurring jobs differently from one-time jobs if that helps you see the week. Keep client phone numbers in the client file, not only in a text thread.

Set a booking rule you can keep. For example: you confirm a visit only after the calendar shows the time is free, travel fits, and you have the supplies. Do not confirm from memory while standing in a grocery aisle.

Travel time is part of the job. Two homes on opposite sides of town with no gap will make you late even if each clean is estimated well. Leave a buffer between visits for packing up, driving, parking, and a short reset. If a job often runs long, give it the longer block instead of hoping.

Group jobs by area when you can. A Tuesday route in one town is easier than a zigzag across three towns. Recurring clients should get a standing day and window when possible. Standing appointments reduce the weekly puzzle and help clients plan.

Protect a small amount of open time for quotes, supply restocks, and a return visit if a complaint needs a reclean. A calendar packed to the minute has no room for real life. If you get sick or a car fails, that open time is also where you move work.

Tell clients the arrival window you can keep, such as a one-hour window, rather than a minute you will miss. If you will miss the window, message before it ends and offer a new time. Silence is worse than a late notice.

Write a simple change rule and put it in the welcome note: how much notice you ask for, what happens if you must move a visit, and how a client can cancel. Apply the rule the same way for similar situations. If you charge a late-cancel fee, the amount and the notice period need to be clear before the client books. Fee and cancellation terms can be regulated or disputed. Have those terms reviewed by a professional before you rely on them. Get qualified local advice rather than copying a fee from another business.

When a client pauses service, mark the calendar and write the restart date. When you add a new recurring client, place the next four visits on the calendar, not only the first one. Future visits that live only in your head get lost when the week fills up.

If you share the calendar with a helper later, decide who can move a job. At the start, that person is you. Do not share a client’s address in a group chat that includes people who do not need it. Do not move a client’s visit without telling them. Do not keep a job on the calendar after the client cancelled, or you may drive to an empty house.

## Worked example

The numbers below are hypothetical. They show why buffers belong on the calendar. They are not a required route length.

Avery’s Thursday used to be three homes booked back to back from memory. The first visit was planned for 3 hours starting at 8:30 a.m. The second was planned for 3 hours at 12:00 p.m. The third was planned for 2.5 hours at 3:15 p.m. No travel time sat between them. One week the second client added interior windows without telling Avery until arrival. The windows added 40 minutes. The third client waited forty minutes past the promised window.

Avery changes the system. Every Thursday job goes on one calendar with a 30-minute travel buffer. Window add-ons must be booked the day before. The third client now has a later window, 4:00 to 5:00 p.m., that matches the real route. A new client asks for Thursday at 10 a.m. Avery checks the calendar, sees the morning is full, and offers Thursday at 2 p.m. or Friday at 10 a.m. The client takes Friday. Avery writes the visit down, sends a confirmation with the window and the address check, and adds a reminder the day before.

The week is less clever and more reliable. If Avery had confirmed Thursday at 10 a.m. from memory, two clients would have been promised the same morning. The calendar made the no possible, and the Friday offer kept the new client without breaking the existing route.

## Common mistakes

Keeping the schedule in scattered texts is how double-booking starts. Ignoring travel time makes every afternoon late. Confirming a job before checking the calendar creates promises you cannot keep. Letting recurring visits float with “sometime next week” frustrates clients who need a day. Filling every gap leaves no room for a reclean or a delay.

Do not hold a date for a quote that was never accepted, unless the client asked for a hold and the hold has an end time. Do not stack a far town onto a day that already zigzags. Do not tell a client “I will be there around lunch” when you can give a window.

Another mistake is moving a visit by text and forgetting to move it on the calendar. The old slot then looks free, or the new slot never appears. A further mistake is booking a friend between two paid jobs with no buffer because “it is only a favor.” A favor still takes time and travel.

## Business scenario

Wednesday holds two recurring homes and a 90-minute open block you saved for a possible reclean. At 7:40 a.m. the first client texts that the lockbox code failed and a neighbor is bringing a spare. You start 25 minutes late. You message the second client before their window ends and offer to shift the start by 30 minutes. They agree.

At noon a new inquiry asks for a same-day clean in the open block. You want the work. You also know the morning already slipped, and the open block is the only room left if the second home needs extra time or if a complaint from yesterday needs a return visit. You offer tomorrow morning instead of filling the last gap today.

The new client books tomorrow. The second home finishes inside the shifted window. No reclean is needed, and the unused block becomes restock time. If you had taken the same-day job, a 20-minute overrun would have made you late again. A schedule with a little open time can absorb a failed code. A schedule packed to the minute cannot.

If your change rule includes a late-cancel fee and the first client later cancels with little notice, you apply only the terms that were written and reviewed. You do not invent a fee in the moment.

## Close

Choose one calendar and move every current or upcoming job onto it this week. Add travel buffers and a written arrival window. Write your change and cancellation rule in plain language, and mark fee language for professional review. Confirm visits only after the calendar shows the time is free. Scheduling is finished for the week when every promised visit has a time, a place, and a way for the client to know you are coming.`,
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
    body: `## Learning objectives

- Build a standard-visit checklist from the scope you actually sell, plus a last walk-through.
- Keep add-on lists, first-visit lists, and closing lists separate so extras do not mix into the standard visit.
- Run a supply routine: caddy check, end-of-day restock, labeled products, and a reorder point.
- Put client-specific cautions at the top of that client’s notes.
- Fix a mismatch when the checklist regularly takes longer than the booked time, instead of quietly dropping tasks.

A checklist is a written list of the tasks a visit should include. A supply routine is the habit of knowing what you have, what you used, and what you must replace before the next job. Together they protect quality when you are tired, rushed, or working in an unfamiliar home. Memory is not a system. Paper or a phone note is a system.

## Practical explanation

Start with the standard visit you described in your listing or welcome note. Turn each inclusion into a line: kitchen counters, sink, stovetop, appliance exteriors, bath fixtures, toilet, floors, dusting of agreed surfaces, trash if included. Add a last line for the walk-through and the completion note.

Make separate lists for add-ons, such as inside the oven or interior windows, so extras do not get mixed into the standard visit by accident. Make a first-visit list that includes the arrival walk, damage notes, and scope confirmation. Make a closing list: lights, locked doors if that was the arrangement, alarm steps, and a check that you did not leave a cloth or bottle behind.

Keep the list short enough to use. A three-page essay will stay in the bag. A one-page list gets checked. If a client has a special instruction, such as “do not use spray on the stone,” write it at the top of that client’s list.

Use the checklist during the job, not only after. Check rooms off as you finish them. A closed door still gets a look unless the client asked you to skip that room.

List the products and tools a standard visit needs: cloths, mop or floor tool, vacuum if you bring one, bags, gloves, and the cleaners you actually use. Follow label directions. Keep products in labeled bottles. Do not mix chemicals. If a product’s safety sheet or local rule is unclear, stop and get professional review or the manufacturer’s guidance before you use it on a client’s surface. Chemical safety questions need qualified advice, not a guess.

Before the day starts, check that the caddy is complete. After the day ends, restock what you used and wash or replace cloths. Keep a small backup of the items that stop a job if they run out, such as trash bags, gloves, and the all-purpose cleaner you rely on. Write a reorder point: when you open the last backup, buy more.

Track supplies in a simple notebook or sheet: item, amount on hand, and date bought. You do not need a warehouse system. You need to avoid arriving without the tool the job requires.

Store client-requested products separately and label them with the client name. Do not use one client’s specialty product in another home.

If a checklist regularly takes longer than the time you booked, the scope, the price, or the time block is wrong. Fix the mismatch. Do not quietly drop checklist lines to catch up. Tell the client if the visit needs more time or a smaller list.

If you add a helper later, the checklist becomes the training tool. For now, it is how you deliver the same visit on a good day and a hard day. Do not leave chemicals within reach of children or pets. Do not store dirty cloths with clean ones. Do not skip the last walk-through because the next job is close. The walk-through is part of the checklist, not an optional extra.

## Worked example

The numbers below are hypothetical. They show how a list and a reorder point protect a visit.

Robin’s standard visit includes kitchen, two baths, floors, and dusting. The visit is booked for 3 hours at $150. Robin writes a one-page checklist in that order, plus a last walk-through. A client note at the top says the stone counters need the client’s own cleaner, which sits under the sink. Robin packs that reminder with the job sheet.

On Wednesday the vacuum bag is nearly full. The reorder note says to replace bags when one spare remains. Robin replaces the bag that night and buys two more at $8 each. Thursday’s first home has a closed office door. The checklist says to check closed rooms unless the client skipped them. Robin knocks, finds the office on the list, and cleans it. The visit finishes in 2 hours 50 minutes. Without the list, the room might have been missed the way a closed guest bath was missed last month. The supply check and the checklist both prevented a weak visit.

If Robin had copied a generic list that included interior windows, the 3-hour block would have been planned around work Robin does not sell. If Robin had waited until the bag failed in the client’s home, Thursday’s floors would have become a store trip. The one-page list and the reorder point kept the visit inside the booked time.

## Common mistakes

Writing a checklist and never looking at it is the same as having no checklist. Copying a generic list that includes tasks you do not sell creates confusion. Running out of a basic item mid-route turns a planned day into a store trip. Mixing unlabeled bottles is unsafe. Using a client’s product without reading the label can damage a surface.

Do not check the list from memory in the car after you leave. Check rooms as you finish them. Do not keep add-on tasks on the standard list “in case there is time.” Time that appears should be used for the walk-through, not for unpaid extras. Do not borrow a bag or a cloth from the client’s closet without asking.

Another mistake is letting the checklist grow every time a client asks for a one-time extra. Put extras on the add-on list. A further mistake is storing all cloths in one damp bag. Dirty restroom cloths should not sit against clean kitchen cloths overnight.

## Business scenario

A recurring client’s standard visit is booked for 2.5 hours. For three weeks the checklist has taken closer to 3 hours 15 minutes. You have been skipping the last walk-through and the dusting of door frames to reach the next home on time. The client has not complained yet. The completion notes have become shorter.

At the weekly look at the route, you compare the checklist with the clock. The extra time is real. The playroom floor and a third bath were added verbally two months ago and never written into the scope. You message the client: the visit now includes those tasks, so the time block needs to become 3 hours 15 minutes and the price needs to change, or those tasks can come off the list. You do not keep dropping the walk-through.

The client chooses to keep the extra tasks. You update the checklist, the calendar block, and the price with notice. The next visit includes the walk-through again. If you had kept shortening the list in silence, the tenth visit would no longer match the promise. A checklist is useful only when the time and the price still fit the lines on the page.

If a new product the client requested has no readable label, you do not use it. You ask for the product name or leave that surface for a later visit after you have manufacturer guidance.

## Close

Write a one-page checklist for your standard visit and a short add-on list. Write a caddy list and a restock habit for the end of each workday. Put client-specific cautions at the top of that client’s notes. Use the list during the job. Checklists and supplies are working when you can finish a visit without guessing what “done” means or whether the bag in the vacuum is empty.`,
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
    body: `## Learning objectives

- Write an invoice a client can match to the visit: date, tasks, add-ons, amount, payment method, and due date.
- Invoice the agreed scope and only the add-ons the client approved.
- Record payments, send polite reminders, and avoid late fees that were not disclosed and reviewed.
- Run a weekly operating review of the calendar, invoices, payments, supplies, and client notes.
- Get qualified tax and legal advice before adding sales tax, collection steps, or unpaid-account actions.

An invoice is a clear request for payment. A weekly operating rhythm is the short set of habits that keeps the calendar, the checklists, the supplies, and the money in the same picture. Without invoicing, finished work can sit unpaid. Without a weekly rhythm, small misses pile up until the business feels chaotic even when the cleaning itself is fine.

## Practical explanation

Each invoice should show your business name, the client name, the service date, the address or a job reference, the tasks or package, any add-ons, the amount due, how to pay, and the due date. If you collected a deposit, show it. If tax applies to your service where you work, show it the way your tax advisor or local rules require. Sales tax on cleaning services is not the same in every state or city. Do not guess. Get professional review from a tax preparer or the state revenue office before you add or skip tax lines. This lesson is operating guidance, not tax advice.

Send the invoice the same day as the visit when you can, or on the schedule you promised. Use a numbered invoice so you can find it later. Keep a copy. A text that says “you owe me for today” is weaker than a simple invoice the client can match to the visit.

Offer payment methods you can actually track, such as a bank transfer, a card processor, or a check. Record the payment when it arrives. If a payment is late, send a polite reminder with the invoice number and the amount. Do not add a late fee unless the fee was disclosed before the work and you have confirmed the fee is allowed. Collection letters, liens, and court steps are not do-it-yourself projects. Get professional review if a client will not pay after reminders.

Invoice the agreed scope and any add-ons the client approved. Do not add a surprise charge for a task the client did not accept. If you could not finish a room, say so on the invoice or in the completion note and adjust the amount if that is the fair result. Clear invoices prevent the complaint that “the bill does not match the clean.”

For recurring clients, decide whether you invoice after each visit or on a weekly or monthly cycle. Put that cycle in the welcome note. Consistency matters more than the particular cycle.

Pick a regular time, such as Friday afternoon or Sunday evening, and run the same short review.

Look at next week’s calendar. Confirm visits, travel buffers, and access notes. Look at this week’s jobs. Mark which invoices were sent and which payments arrived. Restock supplies and note anything that ran out. Read client notes for special instructions on upcoming visits. Write down one problem to fix, such as a late arrival pattern or a checklist line that keeps getting skipped. Choose the outreach or listing check you will do next week if you still need clients.

The review can take less than an hour if the records are simple. The point is repetition. A weekly rhythm catches an unpaid invoice, a missing door code, and an empty bottle before they become a Monday emergency.

Keep business money and personal money separate if you have already opened a business account. Record income and supply costs in one place. Bookkeeping details and tax filings need a qualified preparer. This lesson only asks you to keep the weekly facts straight.

Do not share one client’s invoice with another client. Do not threaten legal action in a first reminder. Do not keep working for a client who repeatedly does not pay without deciding, in writing, whether the account continues.

## Worked example

The numbers below are hypothetical. They show an invoice and a weekly review, not a required rate.

Casey finishes three visits on Thursday. The first visit is a $150 standard clean. The second is a $150 standard clean plus an approved oven add-on at $30, for $180. The third is a $165 standard clean. That evening Casey sends three numbered invoices: 1041, 1042, and 1043. Each shows the date, the standard visit, any approved add-on, the amount, and payment by bank transfer due in seven days. One client had asked for interior windows, then declined when Casey quoted the add-on at $40. The windows are not on the invoice.

On Sunday, Casey runs the weekly review. Invoices 1041 and 1042 are paid, totaling $330. Invoice 1043 for $165 is not yet due. Next week’s calendar has a new client on Tuesday. Casey confirms the lockbox note and adds a travel buffer. The cloth supply is low, so Casey washes a load and buys more. One visit ran long because the checklist was skipped and a room had to be redone. Casey writes “use the checklist in the home, not after” as the one fix for the week. The money, the calendar, and the quality note are now in the same review.

If Casey had waited two weeks to invoice, the Thursday visits would have become harder to match to payments. If Casey had added the declined windows to invoice 1042, the client would have had a fair complaint. The numbered invoice and the Sunday review kept the week visible.

## Common mistakes

Waiting weeks to invoice makes payment feel optional. Sending a vague total with no date or task list invites questions. Charging tax, a late fee, or a cancellation fee without checking local rules can create a bigger problem than the original bill. Mixing personal and business payments makes the weekly review harder. Skipping the weekly review because the week “went fine” is how an unpaid invoice sits unnoticed.

Do not invoice a task the client declined. Do not change the due date in a reminder without saying so. Do not post unpaid client names anywhere public. Do not keep a cash payment only in your head.

Another mistake is using a different invoice cycle for every recurring client with no note of which cycle applies. A further mistake is treating the weekly review as a marketing meeting and never looking at unpaid invoices. Money that was earned and not recorded is still unfinished business.

## Business scenario

A recurring client has received four weekly invoices of $140. Two are paid. Two are 10 days past the due date. The client still expects tomorrow’s visit. Your welcome note says invoices are due in seven days. It does not mention a late fee, because you have not had fee language reviewed.

You send a polite reminder with the two invoice numbers and the $280 total. You do not add a $25 late fee in the reminder. You do not threaten court. You ask when payment will arrive. The client replies that a transfer will go out Friday and asks you to keep tomorrow’s visit.

You decide, in writing, that tomorrow’s visit will happen and that you will pause further visits if the two invoices are still unpaid after Friday. You keep the tone factual. If Friday passes with no payment, you pause the account and get professional review before any stronger collection step. You do not keep cleaning indefinitely on hope.

If tax might apply to these invoices, you do not add a guessed tax line on the reminder. You ask a tax preparer or the state revenue office how cleaning services are treated where you work, then correct future invoices if needed. The weekly review is what made the two unpaid invoices visible before a fifth visit was added to the unpaid pile.

## Close

Create a simple invoice template with the fields in this lesson. Send or practice-send an invoice the same day as the next finished job. Put a weekly review on your calendar and run it once, even if the week was quiet. Mark sales tax, late fees, and unpaid-account steps for professional review. Invoicing and a weekly rhythm turn finished cleaning into a business you can see and steer.`,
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
  {
    id: "m08-l04",
    moduleId: "m08",
    slug: "key-control-and-access-notes",
    title: "Key control and access notes",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 4,
    body: `## Learning objectives

- Record an access method for every client who will not be home to let you in.
- Store keys and codes in a locked, labeled system that does not show the street address on the tag.
- Write arrival and departure steps, including alarms, pets, and lock checks.
- Use a lost-key or failed-code path that starts with telling the client quickly.
- Keep access details out of group chats, unlabeled envelopes, and public photos.

Keys, codes, lockboxes, and alarm steps are part of the cleaning job. If access fails, the visit fails, even when your cleaning skill is fine. Key control is the habit of knowing which key or code belongs to which client, where it is stored, who may use it, and what you will do if it is lost. Access notes are the written steps that let you enter and leave the way the client asked. Together they protect the client’s home and your ability to keep working.

## Practical explanation

Many recurring clients will not be home. They may leave a key, a garage code, a lockbox, or a building desk instruction. That trust is easy to lose. A key left on a hook with a full address tag can identify the home if the bag is stolen. A code saved only in a text thread can disappear when you change phones. An alarm step remembered “well enough” can become a false alarm and an upset client.

Treat access as a written process. For each client, record the method, the backup method, the contact person, and the leave-behind steps. Record whether you may enter if nobody is home. Record whether a neighbor or building desk must see identification. If the client changes a code, update the note the same day.

Do not accept a key until you can store it safely. If you cannot, ask the client to use a lockbox they control, or schedule visits when someone can let you in. A key you cannot protect is a risk you should not take.

If you are unsure how local rules treat key custody, alarm response, or written access terms, pause and get professional review. An insurer can also tell you what your policy expects if a key is lost or a home is left unsecured. This lesson is operating guidance, not legal advice.

Use labels that identify the client file, not the street. A code such as “Client 14” on a tag is safer than “12 Oak Street” if the key leaves your control. Keep a separate written list that matches Client 14 to the name and address. Store that list with your client records, not on the key ring.

Keep keys in a locked box at home or in another secure place when you are not on the route. Do not leave the week’s keys in an unlocked vehicle overnight. Take only the keys you need for that day’s jobs. Count them out in the morning and count them back at the end of the day.

Codes and alarm steps belong in the client file, not in a shared note that other people can open. If you must text a code on the day of a visit, delete the message after you have stored the code in the file, and ask the client to change the code if the message may have been exposed. Prefer a method the client can update without sending the code through a long chat history.

Write departure steps as carefully as arrival steps. Lock the door the way the client asked. Reset the alarm if that was the arrangement. Return the key to the lockbox. Check that a pet gate is closed. Send a short “visit complete, door locked” note if the client asked for that confirmation.

If a helper later joins the route, decide who may carry keys. At the start, that person is you. Do not hand a client key to someone who is not authorized to enter that home.

## Worked example

These numbers are hypothetical. They show a control habit, not a required fleet size.

You have 6 recurring clients who leave access. Four use keys. Two use codes. You label the four keys Client 3, Client 7, Client 9, and Client 12. The matching list lives in your client records. On Tuesday you have three of those clients. You take only those three keys, plus the two codes you need, written on the day’s job sheet.

At 8:10 a.m. the lockbox at Client 7 is empty. You do not wait on the porch and hope. You call the client contact. They are in a meeting and ask a neighbor to bring a spare. The neighbor arrives at 8:35. You start late, message the next client that the window may shift, and write the failed lockbox in the access note. That evening you ask Client 7 to confirm who is responsible for putting the key back after each visit.

At the end of the day you count three keys back into the locked box. One key is missing from the count. You retrace the last home, find the key in a jacket pocket, and still write the near-miss. The count caught the problem before the key sat in a laundry basket overnight. The hypothetical route had six access clients. The habit that mattered was the daily count, not the number six.

## Common mistakes

Labeling keys with the full address is a common and serious shortcut. Storing codes only in a text thread is another. Leaving keys in the vehicle “just for today” becomes a habit. Entering a home when the alarm is sounding, without the client’s written steps, can make a bad situation worse. Copying a key without permission is not a backup plan. It is a trust breach.

Another mistake is keeping a former client’s key “in case they come back.” Return it and note the date. A third is sharing a door code in a group chat that includes people who do not work that job. A fourth is photographing a keypad or a key and leaving the photo in a camera roll that syncs to a shared album.

Do not hide a lost key and hope it turns up. Tell the client the same day. Do not tell a neighbor the alarm code unless the client authorized that neighbor. Do not prop a door open and leave the home unsecured while you carry supplies from the vehicle, unless the client agreed to that method and the setting is safe.

## Business scenario

A recurring client texts at 9 p.m.: “We changed the garage code. The new code is 4481. Please use it tomorrow.” You save the code in the client file, confirm receipt, and delete the text if that is your practice. You do not forward the code to anyone.

The next morning the new code fails. You try once more, then stop. You call the client. They realize they sent last month’s new code, not yesterday’s. They send the current code by phone. You enter, complete the visit, and lock up. You update the file. You do not leave a note with the code on the garage door.

If you had guessed, forced the door, or asked a neighbor for a spare without authorization, the access problem would have become a larger one. The written path was: try the recorded method, contact the client, wait for a safe backup, and update the note. The visit started late. The home stayed secure. That is a successful access recovery.

## Close

Make an access sheet for every client who will not be home: method, backup, contact, alarm steps, pet notes, and lock-up steps. Label keys without street addresses. Count keys out and back on workdays. Write your lost-key and failed-code steps, including same-day notice to the client. Mark insurance or legal questions for professional review. Access control is working when you can enter, clean, and leave without guessing, and when a missing key is noticed the same day.`,
    assignment:
      "Create an access sheet template with method, backup method, client contact, alarm steps, pet notes, and lock-up steps. Describe how you will label keys without putting the street address on the tag, and where keys will be stored overnight. Write your same-day steps for a lost key or a failed code, including when you would contact the client and, if needed, your insurer. Mark any legal or insurance question for professional review.",
    knowledgeCheck: [
      {
        prompt: "What is a safer way to label a client key?",
        choices: [
          "Write the full street address on the tag so any finder can return it",
          "Use a client-file code on the tag and keep the address in a separate record",
          "Leave the key unlabeled in an unlocked vehicle so it is easy to grab",
          "Tape the alarm code to the key so you never have to look it up",
        ],
        answer: 1,
      },
      {
        prompt: "You arrive and the recorded door code does not work. What should you do?",
        choices: [
          "Force the door so the visit still starts on time",
          "Ask a neighbor for a spare key even if the client never authorized that",
          "Stop, contact the client, and wait for a safe authorized backup",
          "Leave without telling anyone and mark the visit complete",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m08-l05",
    moduleId: "m08",
    slug: "simple-quality-log-after-each-visit",
    title: "A simple quality log after each visit",
    minutes: 15,
    accessTier: "essentials",
    sortOrder: 5,
    body: `## Learning objectives

- Write a short quality log entry after every visit, while the details are fresh.
- Record scope, time, access, misses, and client comments in the same format each time.
- Separate a one-time surprise from a repeating problem.
- Use the log in the weekly review to choose one fix.
- Keep client details private and free of blame language.

A quality log is a short written record of what happened on a visit: what was finished, what was skipped, what ran long, and what the client said. It is not a novel and not a performance review of yourself. For a solo cleaning business, a few lines after each job turn memory into a pattern you can fix. Without a log, the same missed baseboard or late arrival can repeat for a month before you notice.

## Practical explanation

Checklists tell you what to do during the visit. The quality log tells you what actually happened. Those are different records. A checklist can be fully checked and the client can still say the shower door was streaked. A visit can run 40 minutes long even when every room was finished. The log captures the gap between the plan and the result.

The log also supports later conversations. If a client reports a miss two days later, you can see what you noted on the day. If a home regularly takes longer than the booked block, the log shows the pattern. If access failed, the log sits next to the access note and reminds you to fix the method.

Write the entry the same day. Memory fades by the next morning, especially after several homes. A phone note is enough if you will actually use it. A paper sheet in the job folder is enough if that is your system. Choose one place.

Use the same fields every time.

Date and client file name. Arrival window and actual start. Expected length and actual length. Scope finished: yes, or list what was skipped. Add-ons done, if any. Access: worked, or describe the problem. Supplies: anything that ran out. Client comment: a sentence, or “none.” Your note: one miss, one win, or one thing to change. Follow-up needed: yes or no.

Keep the language factual. “Guest bath floor not mopped; door was closed and I skipped it” is useful. “The house was a disaster and they are picky” is not. Do not write insults. Do not write private family details that the next visit does not need.

If you took job-note photos with permission, note that they exist and where they are stored. Do not paste photos into a shared log that other people can open.

If a visit involved damage, injury, or a serious complaint, the log is a starting record, not the whole response. Follow the complaint path from the client-care module, and contact your insurer or get professional review when the situation calls for it.

## Worked example

These numbers are hypothetical. They show how a log reveals a pattern.

You complete 12 visits in two weeks. After each visit you write the short entry. At the weekly review you read the 12 lines. Ten visits finished inside the booked time. Two visits ran long. One of those was a first visit with extra reset work, which you expected. The other was a recurring home that has now run long three times. The log shows the extra time is in the playroom floor, which was added verbally and never priced.

The log also shows two skipped guest baths in different homes. Both notes say the door was closed. That is a repeating miss, not a one-time surprise. You change the checklist rule: a closed door still gets a knock and a look unless the client asked you to skip the room.

You message the recurring client about the playroom: the extra floor time needs to be added to the scope and the price, or left out. They choose to add it. The next visit is booked for 30 minutes longer. The hypothetical 12 entries took a few minutes each. The review turned scattered annoyance into two specific fixes.

If you had relied on memory, you might have remembered that “some visits run long” without seeing that the playroom and the closed doors were the causes.

## Common mistakes

Writing the log only when something goes wrong hides the normal visits that show what “good” looks like. Writing a long diary entry means you will skip the habit on busy days. Checking the boxes on the checklist and calling that a quality log misses client comments and time overruns. Waiting until Sunday to reconstruct five visits from memory produces vague notes.

Another mistake is using the log to argue with a client instead of to fix the work. A third is recording a helper’s name next to a miss in a file the client can see, which turns a private operating note into blame. A fourth is never reading the log. A log that is never reviewed is a pile of sentences.

Do not put the quality log on a public page. Do not include door codes or alarm steps in a log field that you might screenshot for someone else. Do not skip the log on a friend’s visit. Friends’ homes still produce patterns.

## Business scenario

Two days after a visit, a client says the kitchen was not cleaned. You open the quality log. The entry says the kitchen was finished, the oven add-on was declined, and the client was home and said the counters looked good. The entry also says you ran 20 minutes late and skipped the inside of the microwave because the visit was already over the window.

You do not reply with “my log says you are wrong.” You reply that you want to check the kitchen and that the microwave was not in the standard list. You offer a return visit to look at the counters and sink. On the return visit the counters are fine. The microwave, which the client thought was included, is not. You explain the scope, offer to add the microwave next time for the add-on price, and update the client note so the next confirmation repeats that exclusion.

The log did not win an argument. It helped you separate a possible miss from a scope mismatch. Without the entry, you might have recleaned the whole kitchen, left the microwave question unanswered, and repeated the same confusion next month.

## Close

Choose one place for the quality log. Write the fields on a template. After the next visit, fill the template before you start the following job or at the end of the day. At the weekly review, read the entries and choose one repeating problem to fix. Keep the language factual and private. A quality log is working when you can see why a visit missed the plan and what you will change before the next one.

## Module summary

This module covered the operating habits that keep a small cleaning week reliable. Scheduling puts every visit on one calendar with travel time, access notes, and a change rule. Checklists and supply routines make “done” visible and keep the caddy ready. Invoicing and a weekly rhythm turn finished work into recorded payment and a short review of the coming week. Key control and access notes protect entry, lock-up, and the client’s trust when nobody is home. A quality log after each visit records time, scope, misses, and comments so repeating problems become visible.

Run these habits as one system. A calendar without access notes sends you to a locked door. A checklist without a quality log can hide a closed room that was never opened. An invoice without a note of skipped work invites a dispute. Keep the records simple enough to finish on a workday. Reliability is less about a perfect week and more about writing down what happened and fixing the same miss twice.`,
    assignment:
      "Create a quality-log template with date, client file name, planned and actual time, scope finished or skipped, add-ons, access, supplies, client comment, your factual note, and follow-up needed. Fill the template for one real or practice visit. Then write how you will use a week of entries to choose one repeating problem to fix. Keep the sample entry free of blame, door codes, and private family details.",
    knowledgeCheck: [
      {
        prompt: "What is the main purpose of a quality log after each visit?",
        choices: [
          "To replace the checklist so you no longer need a task list",
          "To record what actually happened so repeating problems become visible",
          "To create public marketing posts about every client home",
          "To store door codes in the same note as the client’s comments",
        ],
        answer: 1,
      },
      {
        prompt: "A client says the kitchen was not cleaned. Your log says the kitchen was finished and a microwave add-on was declined. What should you do?",
        choices: [
          "Reply that the log proves the client is wrong and refuse to return",
          "Ignore the message because the checklist was fully checked",
          "Offer to check the kitchen, separate a possible miss from a scope question, and clarify what was included",
          "Post the log entry publicly so other clients can see the dispute",
        ],
        answer: 2,
      },
    ],
  },
];
