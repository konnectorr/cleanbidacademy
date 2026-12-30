import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m10-l01",
    moduleId: "m10",
    slug: "scopes-and-cleaning-frequencies",
    title: "Scopes and cleaning frequencies",
    minutes: 28,
    accessTier: "professional",
    sortOrder: 1,
    body: `## A scope is the job, written down

A commercial cleaning price without a scope is a guess. The scope of work is the written list of areas, tasks, frequencies, and exclusions. It tells the crew what "done" means. It tells the client what the monthly invoice covers. It tells you what extra work should be quoted instead of absorbed.

If two people can read the same sentence and picture two different nights of work, the scope is not finished. "Clean the office" is not a scope. "Empty trash and replace liners in all offices and the break room, five nights per week" is closer.

## Build the scope from areas, then tasks

Start with a room or area list: lobby, corridors, private offices, open workstations, conference rooms, restrooms, break room, kitchen, storage, stairs, and exterior entry glass if you include it. For each area, list tasks. Then assign a frequency to each task.

Frequencies you will see in commercial work include:

- Each visit, such as five nights a week
- A set number of times per week, such as three visits
- Weekly
- Monthly
- Quarterly or periodic, such as high dusting or interior glass

Write the frequency next to the task. "Vacuum carpets" is incomplete. "Vacuum carpeted offices and corridors each visit" is usable. "Dust horizontal surfaces weekly" is usable. "Detail the kitchen" is not.

## Separate included work from extra work

Clients often assume that a cleaning contract includes every mess that appears. Your scope should say what is included and what is extra. Common extras include post-event cleanup, construction dust, carpet extraction, window washing above a reachable height, biohazard or trauma work, and moving furniture beyond light chairs. Extra work needs a price method: a quoted amount, or an hourly rate with a minimum. Do not leave extras as "we will figure it out."

Also name who supplies consumables: trash liners, paper products, soap, and can liners. If the client supplies paper and soap, say so. If you supply them, the cost belongs in the price. A scope that is silent on paper goods becomes an argument at the first empty dispenser.

## Day porter work is a different scope

Night cleaning and day porter work are not the same job. A porter may restock restrooms, spot-clean glass, handle spills, and keep a lobby presentable while the building is occupied. That work is measured in staffed hours, not only in square feet. If a client wants both, write two sections. Do not hide porter hours inside a night rate.

## Worked frequency example

These numbers are a teaching example for one small office, not a production standard.

The night crew visits five nights a week. Each visit, trash, restrooms, break-room wipe-down, and vacuuming of traffic lanes take 2.4 labor hours. Full vacuum of all carpet and dusting of reachable surfaces happen twice a week and add 1.1 labor hours on those nights. Interior glass and high dusting happen once a month and take 3.0 labor hours.

Use 4.33 weeks in an average month for this example.

- Nightly task hours: 2.4 × 5 × 4.33 = 51.96 hours
- Twice-weekly extra hours: 1.1 × 2 × 4.33 = 9.526 hours
- Monthly periodic hours: 3.0 hours
- Monthly labor hours: 51.96 + 9.526 + 3.0 = 64.486 hours, which rounds to 64.49 hours

If you had priced only the 2.4-hour nightly visit, you would have counted 2.4 × 5 × 4.33 = 51.96 hours and missed 12.53 hours. At a loaded labor rate of $21.00 in this example, the missed hours are 12.53 × $21.00 = $263.13 per month. That gap is a scope problem before it is a sales problem.

The same math works in reverse. If a client asks to drop from five nights to three, do not cut the price by 40 percent without rewriting the task list. Some weekly tasks may remain. Some nightly tasks may need more time per visit because soil builds up. Recalculate hours from the new frequency table.

## Write exclusions in the same document

Exclusions protect both sides. State that the crew does not wash dishes left in the sink unless the scope includes kitchen dish duty. State that the crew does not move computers. State that personal refrigerators are cleaned only on a listed periodic task, if at all. Clear exclusions reduce complaints that are really scope mismatches.

## Keep the scope attached to the price

When you send a proposal, attach the scope. When the client asks for a lower price, change the scope or the frequency, not only the number. A lower price with the same unspoken expectations is how accounts become unprofitable. The next lesson covers the walkthrough that makes the area list and the hours believable.

## Language that crews can follow

Write tasks as actions a cleaner can check off: empty, replace, wipe, vacuum, mop, restock, lock. Avoid quality adjectives that cannot be inspected, such as "sparkling" or "hotel clean," unless you also define the inspection points. A supervisor should be able to walk the site with the scope and mark each line pass or fail.

Date the scope and give it a version number. When the client adds a room or changes a frequency, issue a revised scope. A crew working from last year's list will either miss the new room or clean a room the client no longer occupies. Version control is part of operations, not paperwork for its own sake.

If the building has tenant suites with different rules, list each suite or floor as its own area block. One blended paragraph for "the building" hides the suite that needs nightly restroom service and the suite that is vacant. Price follows the blocks, not the blended paragraph.

## Review the scope with the person who will staff it

Before you send a commercial proposal, have the person who will schedule the crew read the scope. If that person cannot staff the frequencies with the hours you estimated, the document is still a draft. A scope that sales can describe and operations cannot perform is not ready for a signature.`,
    assignment: `Write a scope for a hypothetical 6,000-square-foot office cleaned three nights a week. Include an area list, at least twelve task lines with frequencies, a consumables statement, at least five exclusions, and a short extra-work rule. Then calculate monthly labor hours using your own example hours per visit and 4.33 weeks per month. Show the arithmetic.`,
    knowledgeCheck: [
      {
        prompt: "Which line is closest to a usable scope statement?",
        choices: [
          "Clean the office thoroughly and keep everyone happy.",
          "Vacuum carpeted offices and corridors each visit.",
          "Handle whatever comes up during the month.",
          "Provide janitorial services as needed.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, nightly tasks total 51.96 hours a month, twice-weekly extras total 9.526 hours, and monthly periodic work is 3.0 hours. What monthly labor-hour total does the lesson use after rounding?",
        choices: [
          "51.96 hours, because only nightly tasks count.",
          "61.49 hours, because periodic work is billed separately and dropped.",
          "64.49 hours, because 51.96 + 9.526 + 3.0 rounds to 64.49.",
          "12.53 hours, because only the missed hours matter.",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m10-l02",
    moduleId: "m10",
    slug: "commercial-walkthroughs-before-pricing",
    title: "Commercial walkthroughs before pricing",
    minutes: 27,
    accessTier: "professional",
    sortOrder: 2,
    body: `## Price the building you walked

A walkthrough is a site visit used to confirm cleanable area, layout, soil, access, and exclusions before you price the work. Photos from a listing, a floor plan with a gross square-foot number, and a client's verbal summary are starting points. They are not a substitute for walking the rooms you will be paid to clean.

Gross area often includes walls, shafts, and unoccupied storage. Cleanable area is the floor and the fixtures the scope actually covers. If you price gross area at a production rate meant for open office carpet, the hours will be wrong.

## Prepare before you arrive

Ask for the current scope if one exists, the desired frequency, the service window, and any security rules. Bring a tape or a laser measure if you will verify rooms, a flashlight, a notepad or tablet, and a camera if the client allows photos. Wear shoes that can handle a mechanical room or a loading dock. Arrive on time. A walkthrough is also a first impression of how you will run the contract.

If the visit is part of a formal solicitation, follow that solicitation's rules. Some visits are mandatory. Some forbid questions on site and require written questions later. The finding-work module covers that process. This lesson is about seeing the building clearly.

## What to record

Walk every area the client wants in the price. Record:

- Cleanable square feet by floor type: carpet, resilient tile, sealed concrete, specialty floor
- Restroom count, fixture count, and whether showers or locker rooms exist
- Break rooms and kitchens, including appliances the crew would clean
- Glass: entry doors, interior partitions, and height
- Trash points and recycling rules
- Furniture density: open floor versus packed offices and cubicles
- Current soil: construction dust, kitchen grease, neglected restrooms
- Access: alarm, elevator, loading, parking, after-hours contact
- Storage for your cart and chemicals, and whether the client requires locked storage
- Water, drains, and electrical outlets the crew may use
- Occupied hours and whether staff remain during cleaning

Note exclusions the client states on site, and note rooms the client forgot to mention. A server closet full of equipment may be "do not enter." A training room used every evening may need more trash service than the floor plan suggests.

## Soil and condition change hours

Two offices with the same square footage can need different hours. Fixture count, kitchen use, and how dirty the building is today all matter. A neglected restroom may need a startup restoration before routine service can hold the standard. Price startup work separately from the monthly routine if the first week is a different job.

Ask who currently cleans the building and what complaints exist. You are not there to criticize the prior contractor. You are there to learn whether the requested frequency can hold the requested standard.

## Worked comparison of two 8,000-square-foot offices

These figures are a teaching example. They are not published production rates.

Office A is an open professional suite: 8,000 cleanable square feet, two restrooms with four fixtures each, a small break room, light soil. In this example, routine night service takes 3.2 labor hours per visit.

Office B is also 8,000 cleanable square feet, but it has four restrooms with five fixtures each, a kitchen used for staff meals, denser furniture, and heavier soil. In this example, routine night service takes 5.1 labor hours per visit.

Both clients want five visits a week. Using 4.33 weeks per month:

- Office A monthly hours: 3.2 × 5 × 4.33 = 69.28 hours
- Office B monthly hours: 5.1 × 5 × 4.33 = 110.415 hours, which rounds to 110.42 hours
- Difference: 110.42 − 69.28 = 41.14 hours per month

At a loaded labor rate of $20.50 in this example, the monthly labor difference is 41.14 × $20.50 = $843.37. If you priced both buildings from square footage alone, you would underprice Office B or overprice Office A. The walkthrough is what makes the difference visible.

## After the visit

Write the notes the same day, while the rooms are still clear in your mind. Convert notes into the area list and the hour estimate. List questions you still need answered in writing: paper supply, holiday schedule, alarm vendor, and whether weekend events occur. Send a short confirmation of what you saw if the client expects it, especially if startup cleaning is required.

Do not promise a price in the parking lot. You still need labor cost, supplies, overhead, and a margin. The walkthrough feeds the estimate. It does not replace it.

## Safety and permission

Do not enter roofs, locked tenant suites, or mechanical spaces without permission. Do not photograph people or confidential documents. If a client asks you to walk alone in an unfamiliar building, arrange a contact who can open doors. A thorough walkthrough is part of professional work. A careless one creates both a bad price and a safety risk.

## Turn notes into an hour build-up

After the visit, convert the notes into a simple hour build-up the same week. List each area, the tasks, the minutes or hours per visit, and the frequency. Add periodic tasks on their own lines. Add travel between floors if the building is large. Add a startup line if the first service is a restoration. The walkthrough is wasted if the notes stay as photos with no hours attached.

If you cannot access a room, write "not seen" and do not invent a condition. Ask for a second visit or a written description. Pricing an unseen basement as if it were open office carpet is how surprises appear on night one.

Keep a copy of the walkthrough with the proposal file. Months later, when a client says a room was "always included," the dated notes show what was walked, what was excluded, and what the client asked you to add.

## Compare the walkthrough with the client's square-foot claim

If the client says the building is 10,000 square feet and your cleanable measure is 8,200, write both numbers and say which one you priced. Do not silently adopt the larger number to look agreeable, and do not silently adopt the smaller number without saying so. A later dispute about area is easier to settle when the proposal names the cleanable figure and the date of the walkthrough.`,
    assignment: `Complete a walkthrough worksheet for a hypothetical medical office or professional suite. Record cleanable area by floor type, restroom and fixture counts, kitchen or break-room duties, access and storage, soil notes, and exclusions. Then write two hour estimates: one that uses square footage only, and one that uses your walkthrough notes. Explain which estimate you would trust and why. Use example numbers and label them as assumptions.`,
    knowledgeCheck: [
      {
        prompt: "Why is a gross square-foot figure from a floor plan not enough to price a commercial clean?",
        choices: [
          "Because commercial clients never know their square footage.",
          "Because gross area can include space you will not clean, and hours also depend on fixtures, soil, and layout.",
          "Because walkthroughs are only required for government buildings.",
          "Because production rates ignore floor type and restrooms.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, Office A needs 69.28 monthly hours and Office B needs 110.42 monthly hours. At $20.50 loaded labor, what monthly labor difference does the lesson calculate?",
        choices: [
          "$20.50, because the rate is the difference.",
          "$843.37, because 41.14 extra hours times $20.50 is $843.37.",
          "$69.28, because Office A hours are the labor cost.",
          "$1,420.00, because both offices are 8,000 square feet.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m10-l03",
    moduleId: "m10",
    slug: "service-agreement-draft-coverage",
    title: "What a service agreement draft should cover",
    minutes: 29,
    accessTier: "professional",
    sortOrder: 3,
    body: `## A draft is a working document, not a finished contract

A commercial service agreement records who the parties are, what work will be done, what it costs, and how the relationship can change or end. This lesson lists topics a cleaning-business owner should expect to see in a draft. It is educational. It is not a contract, not legal advice, and not a form you should sign or send without review. Have a licensed attorney in your jurisdiction review any agreement before you use it. Laws on limitation of liability, automatic renewal, non-solicitation, and consumer versus commercial terms differ by place.

Buying CleanBid or finishing a lesson does not make a draft enforceable, and it does not replace that legal review.

## Parties, sites, and term

The draft should name the legal business names, not only trade names, and the service address or a list of sites. It should state the start date, the initial term, and how renewal works. If either party must give notice to stop a renewal, the draft should say how many days and how notice is delivered. Vague "month to month until someone says stop" language causes disputes. Your attorney can tell you what notice language is usable where you operate.

## Scope, frequency, and extras

Attach the scope of work as an exhibit. The agreement should say that the exhibit controls the tasks and frequencies. It should say how extra work is requested and priced. It should say who supplies consumables. It should list exclusions. If the price can change when the client adds rooms or nights, the draft should say that a written change order is required before the extra work becomes a standing duty.

A client email that says "can you also do the warehouse" is a request, not an automatic expansion of the monthly fee.

## Price, invoicing, and payment

State the monthly or per-visit price, what the price includes, when invoices are sent, and when payment is due. State what happens if payment is late, subject to what your attorney says is allowed. If sales tax applies to the service in your jurisdiction, ask a tax professional how to show it. Do not guess.

If the agreement allows a price adjustment for added area, wage changes required by a contract, or a new supply arrangement, describe the trigger and the notice. Silent price changes damage trust.

## Access, keys, and site rules

The client must provide access during the service window. The draft should cover keys, badges, and alarm codes, and the duty to return them at the end. It should cover what the crew may not do, such as disabling cameras or propping doors. It should name a client contact for after-hours problems.

## Insurance, damage, and independent responsibility

Commercial clients often require general liability insurance and proof of workers' compensation if you have employees. The draft may require certificates. Your insurance agent should confirm that your policy matches what you promise. The agreement may also describe how damage is reported and inspected. Do not copy a liability cap or an indemnity clause from the internet. Those clauses are legal work.

## Quality, complaints, and inspection

Describe how the client reports a missed task, how quickly you will respond, and whether a re-clean is the first remedy. Tie quality to the scope, not to an undefined feeling. A complaint process belongs in operations even if the attorney shortens the contract language.

## Worked numbers that belong in the draft exhibits

These figures are a teaching example for a draft exhibit, not a recommended price.

The monthly routine fee is $2,480.00 for the attached scope, five nights a week. Extra work requested in writing is $42.00 per labor hour with a two-hour minimum, so a one-hour extra call is billed as $84.00. Startup restoration, if the walkthrough found neglected restrooms, is a one-time $650.00, invoiced after that first service. Payment is due 15 days after the invoice date in this example. The client adds one conference room. The change order adds 0.4 labor hours per visit. Monthly added hours: 0.4 × 5 × 4.33 = 8.66 hours. At a loaded cost-plus price you have already calculated, the change order might add $190.00 per month. The draft should show the new monthly fee as $2,670.00 only after both parties sign the change.

The point of the example is placement. Numbers belong in the price exhibit and the change-order exhibit. They should match the scope hours you estimated. A beautiful agreement with a price that ignores twice-weekly vacuuming will still lose money.

## Ending the work

The draft should cover termination for convenience if the parties want that right, termination for unpaid invoices or material breach, and what happens to keys, unused supplies, and the final invoice. It should say whether either party may suspend work. Your attorney should review any clause that limits damages or requires arbitration.

## What not to put in a homemade draft

Do not promise that you are licensed for a trade you do not hold. Do not promise a result you cannot inspect. Do not state that you are an employee of the client. Do not copy another contractor's contract and change the names. Do not treat a proposal email as a complete agreement if the client expects a signed contract, and do not start a large site on a verbal "go ahead" if your risk requires a signed draft.

Use this lesson as a checklist for a conversation with counsel. Bring the scope, the walkthrough notes, the insurance requirements, and the price exhibit. Ask the attorney to turn those business facts into an agreement you can actually operate.

## Keep the signed set together

After legal review and signature, keep the agreement, the scope exhibit, insurance certificates, and every change order in one file. Crew leads should see the current scope, not the legal clauses they do not need. Billing should see the current price exhibit. If those copies drift apart, the company will clean to one document and invoice from another. A short internal note that names the current version date prevents that drift.

## Match the draft to how you actually operate

If your crew cannot start before 6 p.m., do not let a draft say service begins at 5 p.m. If you do not offer weekend porter coverage, do not leave a blank that a client will fill with an assumption. The agreement should describe the operation you can staff. Legal review can correct the clauses. Only you can correct a promise your team cannot keep.`,
    assignment: `Outline a service-agreement draft for the office scope you wrote in the first lesson of this module. Include parties and sites, term and renewal, scope exhibit, extras, price and payment, access and keys, insurance certificates, complaint handling, change orders, and termination topics. Mark the outline "draft for attorney review." Add a small price exhibit with example monthly fee, extra-work rate, and one sample change-order calculation. Do not present the outline as a finished contract.`,
    knowledgeCheck: [
      {
        prompt: "What should a cleaning-business owner do with a service-agreement draft before using it with a client?",
        choices: [
          "Send it immediately, because a lesson checklist is the same as legal approval.",
          "Have a licensed attorney in the relevant jurisdiction review the draft.",
          "Copy any competitor contract and change the company name.",
          "Skip a written agreement if the monthly fee is under a homemade threshold.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, extra work is $42.00 per labor hour with a two-hour minimum. How is a one-hour extra call billed in that example?",
        choices: [
          "$42.00, because only actual time is billed.",
          "$84.00, because the two-hour minimum applies.",
          "$2,480.00, because extras are included in the monthly fee.",
          "$650.00, because every extra uses the startup price.",
        ],
        answer: 1,
      },
    ],
  },
];
