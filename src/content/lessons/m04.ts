import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m04-l01",
    moduleId: "m04",
    slug: "methods-and-products",
    title: "Methods and products that match the surface",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 1,
    body: `## Learning objectives

- Choose a method by identifying the soil first and the surface second.
- Remove dry soil before wet work so dust does not become mud.
- Use labeled products, labeled bottles, and the dwell time on the label.
- Keep restroom tools separate from kitchen tools.
- Decline or pause when a finish, chemical, or soil needs qualified help.

Cleaning quality starts with matching the method and the product to the surface in front of you. A product that works on a sealed floor can dull stone, haze unfinished wood, or damage a specialty coating. A cloth that is right for a counter can scratch a glossy appliance if it carries grit. This lesson is a working habit for ordinary cleaning, not a chemistry course and not a license to handle hazardous materials. Read the label, follow dwell time, keep products in labeled bottles, and stop when a surface or a soil is outside what you know.

## Practical explanation

Start every task with two questions. What is on the surface: dry dust, loose grit, grease, soap film, or mineral spots? What is the surface: sealed wood, laminate, stainless, glass, painted drywall, natural stone, or a finish you cannot name? The same gray film on a shower door and on a painted wall may need different tools. If you cannot name the surface, ask the client or test a hidden spot only if the product label allows a test. Guessing is how finishes get etched.

Dry soil usually comes off with vacuuming, dusting, or a dry microfiber before any wet work. Wetting dust first turns it into mud and spreads it into corners. After dry soil is gone, use the least aggressive wet method that will do the job: water and a suitable cloth, then a product labeled for that surface if needed. Give the product the dwell time on the label. Scrubbing harder to skip dwell time wastes labor and can scratch.

Keep products in the original container or in a bottle labeled with the product name and any required caution. Never mix products to “make them stronger.” Mixing can create unsafe fumes or a useless slurry. Do not pour leftovers into an unlabeled drink bottle. Ventilate as the label requires. Wear the gloves or eye protection the label requires.

Color or bag separation is a practical control. Restroom cloths and brushes stay with restrooms. Kitchen cloths stay with kitchens. A cloth that wiped a toilet does not later wipe a dining table. Change cloths when they are loaded with soil. A dirty cloth moves grease around.

Floors need the same matching. A wet mop on a floor that should only be damp can swell seams. An abrasive pad on a glossy finish can leave permanent marks. Vacuum or dust-mop first, then damp-clean with a product labeled for that floor.

If you meet an unknown chemical, a strong solvent smell you cannot identify, suspected mold growth, sewage, needles, or other hazardous material, do not invent a method. Ordinary cleaning products are not a remediation plan. Stop and get qualified help for regulated or hazardous work.

Write a one-page product list for the services you sell: surface, soil, product, tool, and a caution. Update it when a client has a finish you have not cleaned before. The list is a memory aid. The label still wins if the two disagree.

## Worked example

The times and prices below are hypothetical. They show how method choice protects both the finish and the clock.

You have a small office kitchen on a 2-hour visit priced at $110 in this sketch. Cabinet fronts are greasy. The sink is stainless. The floor is sealed vinyl. You planned 25 minutes for the kitchen.

You vacuum crumbs first, 4 minutes. You apply a degreaser labeled for the cabinet finish, wait the labeled dwell time of 5 minutes, and wipe with a clean cloth, 10 minutes. The sink gets a non-abrasive pad and a product labeled for stainless, 6 minutes. The floor is damp-mopped with a floor product, not with leftover degreaser, 8 minutes. Kitchen total: 4 + 5 + 10 + 6 + 8 = 33 minutes. You ran 8 minutes over the kitchen block because the first cloth loaded with grease and you had to change it. Next time the kit includes two kitchen cloths for this site.

If you had sprayed degreaser on the vinyl without checking the floor list, you might have left a dull path and a complaint worth more than the $110 visit. If you had mixed the degreaser with a restroom disinfectant to save a bottle, you would have created an unlabeled mix with unknown fumes. The extra minutes for the right method were cheaper than a damaged floor.

## Common mistakes

The first mistake is using one “all-purpose” bottle on every surface because it is familiar. Familiar is not the same as labeled for stone, unfinished wood, or a specialty coating.

The second mistake is wetting dust first, then chasing muddy streaks.

The third mistake is skipping dwell time and scrubbing harder. The label time is part of the method.

A fourth mistake is one cloth for the whole job. Restroom-to-kitchen transfer is a quality failure even if the room looks shiny.

People also top off unlabeled bottles, store products in a hot car until they separate, or use a client’s mystery spray because it is already under the sink. If you did not bring it and cannot read the label, do not use it.

Another mistake is treating a damaged or unknown finish as a chance to experiment. Ask, skip, or get qualified advice. A free test on a visible panel is not a professional method.

## Business scenario

Riley arrives at a home clean. The client asks Riley to “use whatever works” on cloudy spots on a stone vanity. Riley does not recognize the stone and does not see a care note. Riley does not apply a bathroom acid product from the caddy. Riley wipes loose soil with a damp cloth, tells the client the cloudy spots need a product confirmed for that stone, and leaves the spots rather than etch the surface. Riley notes the issue on the completion message and asks the client for the stone type or the maker’s care guidance before the next visit.

The client is briefly disappointed. The vanity is intact. If Riley had guessed, the visit might have ended with a repair bill. Matching the method to the surface sometimes means leaving a task unfinished and saying so.

If the vanity area had shown suspected mold inside a closed cabinet, Riley would not have treated that as a product-choice problem. That condition needs qualified help, not a stronger spray.

## Close

Before the next job, write the product list for your main surfaces. Pack labeled bottles, separate cloths, and the tools those surfaces need. On site, name the soil, name the surface, remove dry soil first, follow the label, and inspect the finish before you leave the room. When the surface or the soil is outside ordinary cleaning, stop. Quality is repeatable method, not a stronger mix and a faster scrub.

This lesson is general operating guidance. It is not chemical safety certification, and it is not instruction for mold remediation, biohazard cleanup, or other regulated work.`,
    assignment:
      "Create a product list for at least five surfaces you expect to clean. For each surface, note the usual soil, the product and tool you will use, one product or tool you will not use, and the cloth group (kitchen, restroom, or general). Add one sentence on what you will do if you cannot identify the surface or the soil.",
    knowledgeCheck: [
      {
        prompt: "What should you usually do with dry dust before wet cleaning?",
        choices: [
          "Spray water first so the dust sticks to the cloth.",
          "Remove it dry with vacuuming or dusting.",
          "Mix two chemicals so the dust dissolves.",
          "Skip it if the client is watching.",
        ],
        answer: 1,
      },
      {
        prompt: "Why keep products in labeled bottles and follow the label dwell time?",
        choices: [
          "Because a label replaces the need to identify the surface.",
          "Because the label states use, dwell time, and cautions for that product.",
          "Because unlabeled mixes are stronger and always safer.",
          "Because dwell time is optional for familiar brands.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m04-l02",
    moduleId: "m04",
    slug: "inspection-after-the-clean",
    title: "Inspect the work before you leave",
    minutes: 15,
    accessTier: "essentials",
    sortOrder: 2,
    body: `## Learning objectives

- Use the written scope as the inspection checklist.
- Check edges, high-touch points, and rooms that are easy to rush.
- Fix misses before you leave, or disclose what you could not finish.
- Keep inspection time inside the job plan instead of hoping the work looks done.
- Record repeat misses so the next checklist improves.

An inspection is a short, repeatable check against the agreed scope. It is not a second full clean, and it is not a hunt for tasks the client never bought. The point is to catch misses while you are still on site, when a two-minute fix is cheaper than a complaint the next morning. Inspection also protects you: you leave knowing what was finished, what was skipped, and what you need to tell the client.

## Practical explanation

Inspect against the list the client bought. If the scope says kitchen, restroom, floors, and trash, those are the inspection stations. If interior windows were not in scope, they are not a fail. Promising “hotel perfect” when the scope was a maintenance clean creates a standard you did not price.

Walk the job in a set order so you do not skip a room because it “looked fine” from the door. A useful order is the reverse of cleaning or a simple loop: kitchen, baths, living areas, bedrooms, floors, trash, then entry. In each room, look at the surfaces named on the list. Check edges, behind doors, around faucets, the floor under a chair you moved, and high-touch points such as switches and handles if those were in scope.

Use light. Turn on the room light. Look across a counter, not only down at it. A streak on glass shows from an angle. A floor shows missed corners when you stand at the doorway.

Fix misses immediately if they are inside the scope and you still have a few minutes. If a miss needs more time than the visit allows, tell the client what remains and whether you can return. Do not hide an unfinished oven behind a closed door.

Inspection includes the close-up items that are easy to forget: trash out if that was the job, lights as the client requested, windows latched if you opened them, and supplies packed so nothing is left on a counter. Lock-up and client handoff are covered later in this module. For this lesson, notice that leaving the site is part of finishing the work.

In a home, ask whether the client wants a walkthrough. Some clients do. Some prefer a short note. Do not force a tour. In a commercial site, follow the contact’s inspection method if they have one, and still run your own list first.

Keep inspection to a planned block, often about five minutes on a small job and longer on a larger one. If inspection regularly finds the same miss, the miss belongs on the task list, not only on the exit check.

Record misses for a couple of weeks. Patterns teach you more than a vague feeling that the job went well.

## Worked example

The minutes and prices are hypothetical.

You finish a two-hour apartment clean priced at $150. The checklist shows kitchen, one bath, floors, dusting, and trash. You budget 6 minutes for inspection.

- Kitchen: stovetop done, but the range hood filter was in scope and still greasy. Fix: 8 minutes.
- Bath: mirror streaked at the edge. Fix: 1 minute.
- Floors: grit left behind the bedroom door. Fix: 2 minutes.
- Trash: bag replaced. Pass.
- Entry: caddy packed. Pass.

Inspection plus fixes: 6 + 8 + 1 + 2 = 17 minutes. The visit runs long. You still leave with the scoped work done. You note the hood filter and add it as its own checklist line so the next visit does not discover it at the end.

If you had skipped inspection, the client might have found the hood the next morning. A return trip could cost 30 minutes of travel plus the 8-minute fix, and the $150 visit would feel unfinished. The 17 minutes on site were the cheaper path.

If the hood had been out of scope, inspection would not require you to clean it. You might mention it as an optional extra for a later visit, with a price, rather than doing unpaid work.

## Common mistakes

The first mistake is inspecting only the rooms that already look finished. The rushed room is the one that needs the check.

The second mistake is inspecting from memory instead of from the scope. Memory favors the tasks you enjoy.

The third mistake is treating inspection as optional when you are late. Late is exactly when misses happen.

A fourth mistake is promising a standard you did not sell, then failing your own inflated inspection. Inspect the agreement.

People also leave lights on, tools in a tub, or a wet-floor sign missing when the site uses one. Those are inspection items too.

Another mistake is arguing with a client during a walkthrough instead of looking at the named task. If the scope item is missed, fix it. If the client is asking for out-of-scope work, quote it or schedule it.

## Business scenario

Sam cleans a small office after hours. The contact is not on site. Sam’s list includes restrooms, break room, trash, and vacuuming. Sam is tired and does a glance from the hallway. The next morning the contact writes that the restroom soap was empty and the break-room table was sticky. Sam had restocked soap on the list and missed it. The sticky table was in scope.

Sam adds a five-minute inspection with lights on, including restroom dispensers and the break-room table. The following week the same contact finds the site complete. Sam also writes a short completion note: restrooms done, soap restocked, one burned-out lamp noticed in the hall. The note is not an inspection substitute. It is how an absent client learns what Sam saw.

If inspection had found a sewage overflow or suspected mold behind a restroom panel, Sam would not have treated that as a missed wipe. That condition needs qualified help and a prompt notice to the contact.

## Close

Add a timed inspection block to every job. Use the scope as the list. Look at edges and high-touch points. Fix scoped misses before you leave, or tell the client what remains. Record repeats and turn them into checklist lines. Inspection is how a finished-looking room becomes a finished job. It is also how you leave without hoping.

This lesson is about ordinary quality control. It is not a building-code inspection and not a certification.`,
    assignment:
      "Write an inspection list for your main service with at least eight check points tied to the scope. Include edges, one high-touch point, trash or close-up, and a line for telling the client about unfinished work. Use the list on one practice or real job and note any miss you found.",
    knowledgeCheck: [
      {
        prompt: "What should an inspection follow?",
        choices: [
          "Whatever looks shiny from the doorway.",
          "The agreed scope.",
          "Only the client’s mood.",
          "A competitor’s public checklist.",
        ],
        answer: 1,
      },
      {
        prompt: "When is the cheapest time to fix a missed scoped task?",
        choices: [
          "After the invoice, if the client complains.",
          "While you are still on site.",
          "Next month, during a slower week.",
          "Never, if the client did not walk the rooms with you.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m04-l03",
    moduleId: "m04",
    slug: "specialty-jobs-without-shortcuts",
    title: "Specialty jobs without shortcuts",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 3,
    body: `## Learning objectives

- Tell a heavier ordinary clean apart from a maintenance visit.
- Gather intake facts before you price specialty work.
- Estimate hours from condition, not from a label such as “deep clean.”
- Write what is included, what is extra, and what you will not do.
- Refer regulated or hazardous work to qualified help.

Specialty work, such as a move-out, a first clean after long neglect, heavy kitchen grease, or ordinary post-move dust, takes longer and carries more risk than a maintenance visit. The shortcut is to quote it like a recurring clean and hope the hours work out. The professional move is to inspect the condition, price the extra labor, write the scope, and decline work you cannot do safely. Specialty does not mean “anything a client can name.” Some jobs are outside general cleaning entirely.

## Practical explanation

Two jobs called “deep clean” can be completely different. One is a tidy home that wants inside the oven and the fridge. The other has months of buildup, packed rooms, and appliances that need detail time. Square footage alone will not price either job. Walk the space or review detailed photos and a room list. Ask about utilities, parking, elevator access, trash haul-away, and whether anyone will be on site.

Price the condition. Add hours for detail work, for moving light clutter if that is in your offer, and for haul-away only if you actually provide it. Set a minimum price that reflects the longer visit. If you cannot see the space and the photos are incomplete, use a range or an hourly first visit rather than a hopeful flat price.

Write the specialty scope in more detail than a maintenance list. Move-out clients often expect inside cabinets, inside appliances, and marks off walls. If you do not wash walls, say so. If trash bags left behind are not your haul-away, say so. Unstated expectations become disputes on the day the tenant or the owner needs the keys back.

Safety and limits belong in the intake. Wear the protection the product label requires. Do not mix products. Do not enter a space that is structurally unsafe, full of aggressive animals, or contaminated beyond ordinary soil. Do not take on mold remediation, biohazard or crime-scene cleanup, sewage, asbestos, lead-related work, or unidentified chemical cleanup. Those categories can require training, equipment, and insurance a general cleaner should not assume. Refer them. Get qualified help for regulated or hazardous work.

Post-construction dust is a common gray area. Light dust after a small finished job may be ordinary cleaning if you have the kit and the time. Heavy dust, leftover materials, or a site that is still an active construction zone may be a different trade. If you are unsure, pause and get qualified advice rather than learning on the client’s property.

After the job, inspect against the specialty list, not against a maintenance memory. Specialty clients often check cabinets and appliances first.

## Worked example

The hours and prices are hypothetical.

A move-out is listed as 900 square feet. Photos show sticky cabinets, a heavy oven, and ordinary dirt on floors. The client wants the job tomorrow. A maintenance clean of a similar unit might take 3 hours. You estimate:

- Kitchen detail, including oven and cabinets: 2.5 hours
- Bath detail: 1.25 hours
- Floors, dusting, and interior glass on doors: 1.5 hours
- Inspection, trash bagging of ordinary debris, and pack-out: 0.75 hour

Total labor: 2.5 + 1.25 + 1.5 + 0.75 = 6.0 hours. Your floor is $52 per hour, so the floor is $312. You quote $340 for the written move-out list. You say you cannot promise same-day if the soil is worse than the photos. You exclude wall washing and furniture haul-away.

If you had quoted the maintenance price of $165, you would have been $147 below the floor before any surprise soil. The specialty label “move-out” was not the price. The six hours were the price.

If the photos had shown suspected mold on the bath ceiling, you would have removed that condition from the quote and told the client to get qualified help. You would not have added a “mold extra” to a general move-out.

## Common mistakes

The first mistake is pricing every specialty job from square footage or from the maintenance rate.

The second mistake is accepting “deep clean” without defining the list.

The third mistake is promising a same-day finish when the condition is unknown.

A fourth mistake is taking hazardous work because the client is in a hurry or because the fee looks high. A high fee does not create training.

People also skip intake questions about parking, water, and power. A move-out with utilities already off can change the method and the time. Ask before you arrive.

Another mistake is using harsher products to make up for missing hours. The label and the surface still apply. Speed is not a reason to damage a finish or create unsafe fumes.

## Business scenario

Elena is asked to clean a vacant unit after tenants left. The manager says it is “just a turnover” and offers her usual apartment rate. Elena asks for photos. The photos show a packed fridge, grease on the range, and bags of ordinary household trash. Elena quotes a turnover scope at a higher price based on hours, and she says bagged trash can be placed at the pickup point but she does not haul furniture.

On arrival she finds a back closet with a strong unknown chemical odor and unlabeled jugs. She does not open or combine the jugs. She stops that part of the job, tells the manager, and asks them to have the materials identified and handled by qualified help. She can still complete the ordinary rooms if the rest of the unit is safe. The shortcut would have been to dump the jugs and finish for the original low rate. The professional path protected Elena and kept the ordinary work separate from a hazardous unknown.

## Close

Build a specialty intake list: photos, access, utilities, parking, trash, and a minimum price tied to detail time. Walk or review the space. Write the scope. Quote the hours. Decline what you cannot do safely. Specialty work can be good work when it is inspected and priced. It becomes a shortcut when the label replaces the facts.

This lesson does not train you for remediation, abatement, or biohazard response. If a job needs those skills, refer it.`,
    assignment:
      "Write intake questions for one specialty service you might offer, such as move-out or a first clean after neglect. Include condition, access, utilities, trash, and a minimum-price note tied to hours. Name one type of job you will refer out, and write the sentence you will use when you decline it.",
    knowledgeCheck: [
      {
        prompt: "Why not price every deep clean like a maintenance visit?",
        choices: [
          "Because clients always prefer higher prices.",
          "Because soil and detail time vary widely.",
          "Because deep cleans need no inspection.",
          "Because square footage never matters at all.",
        ],
        answer: 1,
      },
      {
        prompt: "What should you do with work outside your training, such as mold remediation or biohazard cleanup?",
        choices: [
          "Learn the method on the client’s property.",
          "Refer it to qualified help.",
          "Use a stronger unlabeled mix to finish faster.",
          "Skip protective gear to save time.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m04-l04",
    moduleId: "m04",
    slug: "restroom-and-kitchen-routines",
    title: "Restroom and kitchen routines",
    minutes: 17,
    accessTier: "essentials",
    sortOrder: 4,
    body: `## Learning objectives

- Follow a repeatable restroom sequence with dedicated tools.
- Follow a repeatable kitchen sequence that starts with dry soil and grease control.
- Keep restroom and kitchen cloths, brushes, and gloves from crossing.
- Restock only what the scope includes, and note shortages.
- Stop and get qualified help if a restroom or kitchen shows hazardous or regulated conditions.

Restrooms and kitchens decide many cleaning visits. They hold grease, soap film, food soil, and high-touch fixtures. They also hold the highest risk of cross-use if tools wander from a toilet to a counter. A routine is a set order you can repeat: dry soil first, fixtures and surfaces in a planned sequence, separate tools, and a last check. This lesson covers ordinary restroom and kitchen cleaning for homes and small workplaces. It is not a food-safety license, not a medical protocol, and not a method for hazardous contamination.

## Practical explanation

Pack two groups before you enter. Restroom group: toilet brush, restroom cloths, a non-abrasive pad, gloves, and products labeled for the fixtures you will clean. Kitchen group: kitchen cloths, a scraper or non-scratch pad as appropriate, and products labeled for counters, appliances, and sinks. If you use color, keep the colors consistent and still read labels.

Restroom routine, ordinary soil:

1. Put on gloves. Ventilate as needed.
2. Remove trash and dry debris. Pick up hair with a dry tool or vacuum if that is your method.
3. Apply product to the bowl and other labeled fixtures. Give dwell time. Do not leave a product on a surface longer than the label allows if the label sets a limit.
4. While dwell time runs, clean the mirror, then the sink and counter, then high-touch points such as handles and the flush lever if they are in scope.
5. Clean the bowl and seat with the dedicated brush and cloth. Never take that cloth to the sink.
6. Clean the tub or shower, working from higher surfaces down if that fits the space, and rinse if the product requires it.
7. Damp-clean the floor last.
8. Restock paper or soap only if the scope says you restock and supplies are provided.
9. Inspect, then wash or bag used cloths. Remove gloves without touching clean surfaces with soiled gloves.

Kitchen routine, ordinary soil:

1. Clear loose trash and scrape dry crumbs. Vacuum or dry-wipe first.
2. Load or note dishes only if dishes are in scope. Do not start a sink of dishes the client did not buy.
3. Clean the stovetop and hood exterior if in scope. Use a degreaser labeled for those surfaces and give dwell time.
4. Wipe counters, backsplash, and the outside of appliances. Clean the sink and faucet.
5. Clean appliance interiors only if they are on the list, such as microwave or oven extras.
6. Damp-clean the floor last.
7. Inspect edges, the sink drain area, and the stovetop. Reset items you moved, with care for the client’s belongings.

Do not mix restroom disinfectant and kitchen degreaser in one bottle. Do not use a toilet brush on a tub without a plan for where that brush goes next. Change gloves when you move from restroom work to kitchen work if your routine uses one pair for the whole visit.

Ordinary cleaning is not the same as handling blood, vomit from an unknown illness, needles, sewage backup, or suspected mold. Those conditions can be hazardous. Do not invent a cleanup method. Stop, keep people away if you can do so safely, notify the client or site contact, and get qualified help.

In a workplace kitchen or restroom, follow any site rule that is stricter than your routine, such as a required restock list or a log. Ask for that rule before the first visit.

## Worked example

The minutes are hypothetical.

A home visit includes one restroom and one kitchen. You budget 28 minutes for the restroom and 36 minutes for the kitchen.

Restroom actual:

- Trash, dry debris, gloves: 3 minutes
- Product and dwell on bowl and fixtures: 5 minutes
- Mirror, sink, counter, handles during dwell: 8 minutes
- Bowl and seat with dedicated tools: 5 minutes
- Shower: 9 minutes
- Floor: 4 minutes
- Inspection: 2 minutes

Restroom total: 3 + 5 + 8 + 5 + 9 + 4 + 2 = 36 minutes. You ran 8 minutes over because the shower door had heavy soap film and you skipped dry hair removal, so hair stuck to the wet floor.

Kitchen actual:

- Dry crumbs and trash: 4 minutes
- Stovetop with dwell: 10 minutes
- Counters and appliance exteriors: 8 minutes
- Sink: 5 minutes
- Floor: 6 minutes
- Inspection: 2 minutes

Kitchen total: 4 + 10 + 8 + 5 + 6 + 2 = 35 minutes. The kitchen held the budget because dry soil came first and the cloths stayed in the kitchen group.

Next visit you add dry hair pickup to the restroom list and keep a second restroom cloth for the shower. The routine gets faster because the miss became a step, not because you rushed the bowl.

If this visit were priced at $160 for the whole apartment, the 8 extra restroom minutes would still be cheaper than a complaint about hair on the floor. Time the rooms so the quote matches the routine.

## Common mistakes

The first mistake is cleaning the toilet last with whatever cloth is still in your hand, then wiping the sink.

The second mistake is starting the kitchen with a wet cloth on crumbs and grease.

The third mistake is using one sponge until it is black, then calling the room clean.

A fourth mistake is restocking a client’s products without permission, or using the client’s unlabeled spray.

People also forget the floor until they have already walked it with dirty shoes and tools. Floors come last for a reason.

Another mistake is treating a restroom with sewage overflow or a kitchen with a pest infestation as a longer version of the same routine. Those conditions may need qualified help. Ordinary routines have limits.

## Business scenario

Morgan cleans a small office with two restrooms and a break-room kitchen after hours. The scope includes restocking paper from the client’s closet. Morgan uses restroom tools in both restrooms, then changes gloves and cloths before the break room. In the second restroom the trash contains a needle in an open cup. Morgan does not pick it up with a cloth or empty the can by hand. Morgan leaves the can in place, keeps others out if staff are still present, notifies the site contact, and asks them to use qualified help for sharps. Morgan finishes the other scoped rooms that are safe to clean and notes the restroom exception on the completion message.

The routine continued where ordinary cleaning applied. The needle was not a restroom “detail step.” That is the line this lesson is meant to keep clear.

## Close

Write your restroom sequence and your kitchen sequence on one card. Pack separate tools. Time both rooms on the next practice or visit. Inspect fixtures, edges, and floors. Restock only what the scope includes. When you see hazardous or regulated conditions, stop and get qualified help. A calm routine is what makes these rooms repeatable. Improvising under time pressure is what spreads soil and misses the sink after the bowl.

This lesson is ordinary cleaning practice. It does not certify you in food safety, infection control, or hazardous-waste handling.`,
    assignment:
      "Write a restroom sequence and a kitchen sequence for your main service, each with at least seven steps. Mark which tools stay in each room group. Time both rooms on one practice clean. Note one restock rule and one condition that would make you stop and get qualified help.",
    knowledgeCheck: [
      {
        prompt: "Why keep restroom cloths and brushes separate from kitchen tools?",
        choices: [
          "Because kitchen tools are always more expensive.",
          "Because cross-use can spread restroom soil onto food-contact or dining surfaces.",
          "Because labels forbid using any cloth twice.",
          "Because restrooms never need dwell time.",
        ],
        answer: 1,
      },
      {
        prompt: "You find a needle in an office restroom trash can. What should you do?",
        choices: [
          "Empty the can by hand and continue the routine.",
          "Treat it as ordinary trash and compact it.",
          "Stop that task, notify the contact, and get qualified help for sharps.",
          "Rinse the needle in the sink and finish the kitchen.",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m04-l05",
    moduleId: "m04",
    slug: "closing-the-job-lock-up-notes-and-handoff",
    title: "Closing the job with lock-up, notes, and client handoff",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 5,
    body: `## Learning objectives

- Run a close-up sequence: pack-out, site reset, lock-up, and a last look at the entry.
- Follow the client’s written access and alarm instructions.
- Write a short completion note that matches the scope and any exceptions.
- Hand off keys, codes, and findings without oversharing or losing control of access.
- Record the close so the next visit starts from facts.

The last ten minutes of a job decide whether the client experiences a finished visit or a loose end. Closing the job means locking up the way the client instructed, leaving a short factual note, and handing the work back without leftover tools, open windows, or unanswered questions. Cleaning skill can be undone by an unlocked door or a missing key. This lesson is the exit routine that follows inspection.

## Practical explanation

Start the close after inspection, not instead of it. Then pack every tool, cloth, and bottle you brought. Walk the rooms once for items you moved: chairs, bins, pet gates, and products. Reset lights, fans, and thermostats to the setting the client requested. If the client gave no setting, leave occupied homes as you found them unless a note says otherwise.

Lock-up is client-specific. Some homes want the deadbolt set. Some offices want an alarm armed within a timed window. Some buildings want a key returned to a desk. Follow the written instruction. If the instruction is missing, ask before the first visit, not from the parking lot after you have already left. Test the lock if the client asked you to confirm it. Do not invent an alarm sequence. A wrong code can lock out staff or trigger a response you cannot explain.

If you used a lockbox, return the key to the box and scramble or close it as instructed. Do not leave a key under a mat unless that was the agreed method, and even then treat it as a weak method you should discourage. Count keys at the start and at the end.

Write a completion note the same day. Keep it short:

- Date and time you finished
- Scope completed
- Approved extras completed
- Anything you could not finish, and why
- Anything you noticed that the client should know, such as a leak you saw or a burned-out lamp
- Next visit date if one is booked

Do not diagnose mold, illness, or structural failure in the note. If you saw a condition that may be hazardous, say what you observed in plain words, say you stopped that task, and tell the client to get qualified help. Do not attach photos of private rooms unless the client asked for photos and you have a safe place to send them. Photos can capture mail, screens, or family details.

Handoff can be a text, an email, or a conversation if the client is present. Match the channel the client prefers. If the client is home, a one-minute spoken recap plus the note is enough. Do not linger for a long sales talk. If you want to offer a future extra, one sentence is enough.

File the note with the job record from the setup module. The next visit should not depend on memory of a lockbox code or a skipped room.

If lock-up fails, such as a key that will not turn or an alarm that will not arm, stay or call the contact. Do not leave a site unsecured and hope. Tell the client what you tried and what you need.

## Worked example

The times are hypothetical.

You finish a 3-hour office visit at 8:40 p.m. Inspection takes 7 minutes and ends at 8:47. Close-up:

- Pack-out and room reset: 6 minutes, ending 8:53
- Lights and thermostat to the posted setting: 2 minutes, ending 8:55
- Alarm arm and door lock per the written card: 3 minutes, ending 8:58
- Completion note from the car: 4 minutes, sent at 9:02

The note says: “Finished 8:58 p.m. Restrooms, break room, trash, and vacuuming completed. Soap restocked in both restrooms. Could not clean the storage closet; door was locked. Noticed a slow drip under the break-room sink. Next visit Thursday.”

The drip is an observation, not a plumbing diagnosis. The locked closet is an exception, not a silent skip. The alarm time is recorded in case the contact asks.

If you had left at 8:40 with no note, the contact would not know about the closet or the drip. If you had guessed the alarm steps, you might have left the suite unarmed. The 15 minutes of close-up were part of the job, not unpaid courtesy after the “real” work.

## Common mistakes

The first mistake is treating lock-up as optional because the neighborhood feels quiet.

The second mistake is leaving tools, a wet cloth, or a trash bag in the unit.

The third mistake is sending a vague note: “All done!” That note cannot settle a later question about a skipped room.

A fourth mistake is putting alarm codes in a group chat or on a key tag with the street address.

People also reset a thermostat to their own comfort, open windows and forget them, or leave a client’s product on a stove. Close-up includes the site, not only your caddy.

Another mistake is arguing in the handoff about a complaint before you have looked at the room. If the client is present and names a scoped miss, inspect it. If the client is asking for new work, quote it.

## Business scenario

Avery finishes a home clean while the client is at work. The instruction says: lock the deadbolt, leave the spare key in the lockbox, and text when leaving. Avery packs out, finds a cloth left on the tub, retrieves it, locks the deadbolt, and tests the handle. The lockbox lid does not latch. Avery does not leave the key in an open box. Avery texts the client, waits for a reply, and follows the client’s new instruction to return the key through the building desk. The completion note mentions the lockbox latch.

The delay is 18 minutes. The client still has a secured home. If Avery had left the key in the open box, the visit could have ended with a lost key and a lock change. Close-up includes noticing when the agreed method failed.

If Avery had seen sewage backing up in the tub during pack-out, the note would report the observation and the stop, and Avery would tell the client to get qualified help. Avery would not attempt a hazardous cleanup as part of lock-up.

## Close

Add a written close-up to every job: pack-out, reset, lock-up, key count, and a factual note. Follow the client’s access card. File the note. If lock-up fails, contact the client before you leave the problem behind. The clean is not finished when the last floor dries. It is finished when the site is reset, secured, and handed back with a clear record.

## Module summary

This standards module was about doing ordinary cleaning work in a repeatable way. You matched methods and products to soil and surface, removed dry soil first, and kept products labeled. You inspected against the agreed scope before leaving and fixed misses on site. You treated specialty jobs as condition-based work with intake questions, longer hours, and a hard stop on hazardous or regulated tasks. You built restroom and kitchen routines with separate tools and a clear limit when ordinary cleaning is not enough. You closed each job with pack-out, lock-up, notes, and a client handoff.

These lessons do not certify cleaning skill, and they do not authorize mold remediation, biohazard cleanup, or other regulated work. Get qualified help for those conditions. Product labels and site instructions still govern the visit.

Leave with a product list, an inspection list, a specialty intake, two room routines, and a close-up card. Standards are habits you can show a client, not slogans you print on a flyer.`,
    assignment:
      "Write a close-up card with pack-out, site reset, lock-up, key count, and completion-note lines. Draft one sample completion note that includes a finished scope, one exception, and one observation. List where you store alarm or lockbox instructions, and what you will do if lock-up fails.",
    knowledgeCheck: [
      {
        prompt: "What belongs in a short completion note?",
        choices: [
          "A diagnosis of any stain you cannot explain.",
          "The finished scope, any exception, and a factual observation if needed.",
          "The client’s alarm code so they can confirm it.",
          "A promise that every future visit will be perfect.",
        ],
        answer: 1,
      },
      {
        prompt: "The lockbox will not latch and the spare key would be unsecured. What should you do?",
        choices: [
          "Leave the key in the open box to stay on schedule.",
          "Hide the key under a mat without telling the client.",
          "Contact the client and follow a secure handoff instruction.",
          "Keep the key and skip the note.",
        ],
        answer: 2,
      },
    ],
  },
];
