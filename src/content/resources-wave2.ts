import type { ResourceMeta } from "./resources-meta";

export const RESOURCES_WAVE2: ResourceMeta[] = [
  {
    id: "res-13",
    slug: "first-clean-quote-worksheet",
    title: "First-Clean Quote Worksheet",
    description:
      "A free worksheet for pricing a first clean from estimated hours, labor, supplies, travel, overhead, and a target margin using price = cost / (1 - margin).",
    tier: "free",
    format: "xlsx",
    filename: "first-clean-quote-worksheet.xlsx",
    legalDraft: false,
    body: `# First-Clean Quote Worksheet

Use this sheet before you send a first-clean price. A first clean is usually slower than a maintained recurring visit because of buildup, clutter, and extra detail. Record your own hours and costs. These notes do not set a market rate. They are an operating aid, not tax or accounting advice.

The downloadable workbook uses the same lines. Replace the sample inputs. Leave a line blank until you have a real number. Do not finish the price if access, size, or condition is still unknown.

## Job facts

Client or site name:

Service address or area:

Residential or commercial:

Walkthrough date:

Who walked the site:

Approximate size, rooms, or restrooms:

Pets, stairs, parking, or access limits:

Requested extras:

Last professional clean, if known:

If facts are missing, stop and ask questions or walk the site. A guessed first-clean price is how callbacks and unpaid hours start.

## Inputs on the worksheet

Estimated hours:

Write the labor hours you expect this first clean to take. Count setup, pack-out, kitchen or break room, bathrooms or restrooms, floors, dusting, trash, and a final check. Do not copy a recurring-visit time onto a first clean.

Labor rate:

Use the hourly cost of the person doing the work. If you hire, use the cost of labor, including burden where it applies, not only take-home wage. If you do the work yourself, still put a rate on the sheet so the job is not priced as if your time were free.

Labor cost:

Labor cost = estimated hours × labor rate. On the workbook this is calculated from the two lines above.

Supplies:

Estimate chemicals, cloths, liners, and other consumables this first clean will use. First cleans often use more than a routine visit.

Travel and overhead:

Include travel time, fuel, parking, and a share of costs that continue between jobs, such as insurance, phone, software, and unpaid admin. Use a consistent method. Do not skip overhead because the job felt small.

Total cost:

Total cost = labor cost + supplies + travel and overhead. This is the cost floor for the quote. If a proposed price sits at or below this floor, the job does not support the business. Change the scope, the timing, or decline.

Target margin:

Enter the margin as a decimal. A 30% target is 0.30. Margin is the share of the selling price left after cost. It is not the same as markup.

Price at target margin:

Price = cost / (1 - margin)

The workbook uses that formula. If total cost is 80 and the target margin is 0.25, price = 80 / (1 - 0.25) = 80 / 0.75 = 106.67.

A 25% markup is a different calculation: price = cost × (1 + markup). On a cost of 80, a 25% markup is 100. Do not treat those percentages as interchangeable. After you calculate price, write the resulting margin so a later discount can be checked.

## Quote presentation

The client-facing quote should include the date, a validity period, inclusions, exclusions, the first-clean price, any later recurring price, the arrival window, payment timing, and how extras are approved. Do not send a number without the scope.

First-clean price:

Recurring price, if you sell one:

Exclusions to restate:

Validity date:

## After the job

Actual hours:

Actual supply cost:

Callback needed: yes / no

What the estimate missed:

If the first clean ran long, change the next similar worksheet. Pricing improves when finished jobs correct the assumptions.

## Checks before you send

- Hours came from tasks and site condition, not from a hoped-for speed.
- Labor rate is a real cost, not a leftover number from another job.
- Supplies and travel are on the sheet.
- Overhead is included.
- Price uses cost / (1 - margin), and the margin is a decimal below 1.
- The quote lists inclusions and exclusions.
`,
  },
  {
    id: "res-14",
    slug: "recurring-visit-checklist",
    title: "Recurring Visit Checklist",
    description:
      "A free checklist for a maintained recurring clean: arrival, scoped rooms, restrooms, floors, close-out, and notes for the next visit.",
    tier: "free",
    format: "pdf",
    filename: "recurring-visit-checklist.pdf",
    legalDraft: false,
    body: `# Recurring Visit Checklist

Use this on a maintained recurring visit. It is not a first-clean reset and not a move-out clean. Work only the sold scope. Mark each line Done, Miss, or N/A. A miss needs a correction before you leave or a note to the client.

Client or site:

Service address:

Visit date:

Cleaner or crew:

Arrival window:

Scope name or visit type:

## Before you leave the shop or vehicle

- [ ] Checklist matches the sold scope for this client.
- [ ] Cloths, chemicals, liners, and tools packed for this site.
- [ ] Restroom cloths kept separate from kitchen or break-room cloths.
- [ ] Keys, codes, or badges stored so they are not labeled with a full address in public view.
- [ ] Client notes from the last visit read, including pets, alarms, and off-limits items.

## Arrival

- [ ] Arrived in the agreed window, or the client was told of a delay.
- [ ] Used the agreed access method.
- [ ] Confirmed pets, occupants, and any rooms that are off limits today.
- [ ] Noted new damage, leaks, or hazards before starting.
- [ ] Put on gloves or other protection the product labels require.

Access problem or delay:

New damage or hazard:

## Kitchen or break room

- [ ] Counters wiped.
- [ ] Sink and faucet cleaned.
- [ ] Exterior of appliances wiped if in scope.
- [ ] Stovetop cleaned if in scope.
- [ ] Microwave interior or exterior as scoped.
- [ ] Floor cleaned.
- [ ] Trash emptied and liner replaced if in scope.
- [ ] Interior oven or fridge only if this visit includes them.

## Bathrooms or restrooms

- [ ] Toilets cleaned.
- [ ] Sinks and counters cleaned.
- [ ] Mirrors cleaned.
- [ ] Showers, tubs, or partitions cleaned as scoped.
- [ ] Floors cleaned.
- [ ] Restroom cloths not reused in other rooms.
- [ ] Paper goods or soap restocked only if the agreement includes restocking.

## Living areas, offices, or shared rooms

- [ ] Visible debris removed.
- [ ] Reachable horizontal surfaces dusted.
- [ ] Switches and handles wiped if in scope.
- [ ] Spot cleaning completed if in scope.
- [ ] Client items left in the agreed order.
- [ ] Desks, dishes, or laundry done only if scoped.

## Floors and traffic areas

- [ ] Vacuum or dust-mop completed on the floor types in scope.
- [ ] Hard floors damp-mopped as scoped.
- [ ] Edges and corners checked.
- [ ] Entry treated with wet-floor care if still slippery.
- [ ] Stairs or mats completed if on this visit.

## Periodic tasks due this visit

Write the periodic tasks that fall on this date, such as baseboards, interior glass, or high dusting you can do safely.

Periodic task 1:

Periodic task 2:

Periodic task 3:

- [ ] Each due periodic task completed or marked N/A with a reason.

## Close-out

- [ ] Final walk of scoped rooms completed.
- [ ] Misses corrected or written down.
- [ ] Chemicals stored upright in labeled bottles.
- [ ] Site secured as agreed: lock, alarm, lights, keys.
- [ ] Completion note sent if that is the process.
- [ ] Time on site recorded for the job file.

Time in:

Time out:

Misses found:

Client notified: yes / no

Notes for the next visit:

## After the visit

- [ ] Hours compared with the estimate for this recurring scope.
- [ ] Supply use noted if a bottle or liner ran low.
- [ ] Any complaint or access issue dated in the client file.
`,
  },
  {
    id: "res-15",
    slug: "move-out-cleaning-checklist",
    title: "Move-Out Cleaning Checklist",
    description:
      "A free move-out cleaning checklist for empty homes or units: condition notes, rooms, appliances, cabinets, floors, and a close-out record.",
    tier: "free",
    format: "pdf",
    filename: "move-out-cleaning-checklist.pdf",
    legalDraft: false,
    body: `# Move-Out Cleaning Checklist

Use this for an empty home, apartment, or similar unit after occupants have left. A move-out clean is not a recurring visit. Confirm the sold scope, the access plan, and what "empty" means before you start. This checklist is an operating aid, not a lease, deposit, or inspection ruling.

Client or property manager:

Service address:

Unit or suite:

Visit date:

Cleaner or crew:

Keys, lockbox, or escort:

Utilities on: yes / no

Water and power must be available for the scoped work. If they are not, stop and tell the client.

## Before you start

- [ ] Quote and scope reread, including exclusions.
- [ ] Confirmed the unit is empty enough to clean, or leftover items are listed.
- [ ] Photographed pre-existing damage only with permission.
- [ ] Noted pests, mold-like staining, sewage, or other conditions you will not treat.
- [ ] Packed extra cloths, liners, and the products the surfaces require.
- [ ] Declined unsafe high work, biohazard work, or repairs outside cleaning.

Leftover items:

Conditions you will not treat:

## Kitchen

- [ ] Counters, backsplash, and sink cleaned.
- [ ] Cabinet exteriors wiped.
- [ ] Cabinet interiors wiped if empty and in scope.
- [ ] Drawers wiped if empty and in scope.
- [ ] Stovetop and hood exterior cleaned.
- [ ] Oven interior cleaned if in scope.
- [ ] Refrigerator interior and exterior cleaned if in scope and empty.
- [ ] Dishwasher exterior cleaned; interior only if scoped.
- [ ] Microwave interior and exterior cleaned if in scope.
- [ ] Floor cleaned, including under movable appliances if safe and scoped.

## Bathrooms

- [ ] Toilet cleaned, including base and nearby floor.
- [ ] Sink, faucet, and counter cleaned.
- [ ] Mirror cleaned.
- [ ] Tub, shower, door, and tracks cleaned as scoped.
- [ ] Cabinet and drawer interiors cleaned if empty and in scope.
- [ ] Exhaust cover dusted if reachable and in scope.
- [ ] Floor cleaned.

## Bedrooms, living areas, and closets

- [ ] Floors vacuumed or mopped by type.
- [ ] Closet floors, shelves, and rods cleaned if empty and in scope.
- [ ] Window sills and reachable tracks cleaned if in scope.
- [ ] Interior glass cleaned if in scope.
- [ ] Switches, handles, and doors wiped if in scope.
- [ ] Baseboards completed if in scope.
- [ ] Ceiling fans or high dusting only if you can do them safely and they are scoped.

## Laundry, entry, and other rooms

- [ ] Laundry room surfaces and floor cleaned if in scope.
- [ ] Washer and dryer exteriors wiped if in scope.
- [ ] Entry, stairs, and mats completed if in scope.
- [ ] Balcony or patio swept only if scoped and safe.
- [ ] Garage cleaned only if scoped.

## Trash and close-out

- [ ] Cleaning trash bagged and removed as agreed.
- [ ] No client belongings discarded unless the client gave written instruction.
- [ ] Final walk completed against the scope.
- [ ] Misses corrected or listed.
- [ ] Windows and doors left as the access plan requires.
- [ ] Keys returned or lockbox reset as agreed.
- [ ] Completion note sent with any out-of-scope findings.

Misses or out-of-scope findings:

Time in:

Time out:

Keys returned to:

## After the job

- [ ] Actual hours recorded against the move-out estimate.
- [ ] Extra work, if any, approved and invoiced separately.
- [ ] Photos or notes stored with the job file if the client asked for them.
`,
  },
  {
    id: "res-16",
    slug: "chemical-labeling-sheet",
    title: "Chemical Labeling Sheet",
    description:
      "A free safety sheet for labeling cleaning chemicals, storing them, and following product labels. Do not mix chemicals.",
    tier: "free",
    format: "pdf",
    filename: "chemical-labeling-sheet.pdf",
    legalDraft: false,
    body: `# Chemical Labeling Sheet

This sheet covers labeling and handling habits for cleaning products. It is not a substitute for the product label, the safety data sheet, or required training. Follow the product label every time. Do not mix chemicals. If a label, a site rule, or your training conflicts with a habit on this sheet, follow the stricter safety instruction and stop using the product until you know how to use it.

Business name:

Date this sheet was last reviewed:

Person responsible for chemical storage:

## Label every working bottle

A working spray bottle or secondary container needs a label before it is used. Never store a chemical in a drink bottle, food jar, or unmarked container.

For each working bottle, write:

Product name as printed on the original label:

Hazard words or pictograms copied from the original label, if present:

Dilution or ready-to-use, as the label directs:

Date filled:

Filled by:

- [ ] Label is readable.
- [ ] Label matches the product inside the bottle.
- [ ] Bottle is the correct type for that product.
- [ ] Trigger or cap closes fully.
- [ ] Bottle is not leaking.

If a label is missing, damaged, or does not match the contents, do not use the bottle. Empty it according to the product label and local disposal rules, then relabel a clean bottle from the original container.

## Read the original label before use

- [ ] Product name checked.
- [ ] Surfaces the product may be used on checked.
- [ ] Dilution checked. Do not guess a stronger mix.
- [ ] Dwell time or rinse steps checked if the label requires them.
- [ ] Gloves, eye protection, or ventilation required by the label gathered.
- [ ] First-aid steps on the label known before the job starts.
- [ ] Incompatible products or surfaces noted.

Product in use today:

Surfaces allowed:

Protection the label requires:

## Do not mix chemicals

- [ ] One product per bottle.
- [ ] No combining leftovers from two bottles.
- [ ] No adding a second cleaner to a toilet, drain, or bucket that already holds another product unless the label of each product directs that exact use.
- [ ] No mixing bleach-type products with acids, ammonia-type products, or other cleaners.
- [ ] Rinse or change cloths and buckets when switching products if the labels require it.
- [ ] If a mix happens by accident, leave the area, follow the labels and emergency guidance, and do not try to "neutralize" it with another chemical.

## Storage habits

- [ ] Original containers kept closed and labeled.
- [ ] Products stored upright.
- [ ] Chemicals stored away from food, drink, and client belongings.
- [ ] Incompatible products stored as the labels direct.
- [ ] Working bottles stored so they cannot tip in a vehicle.
- [ ] Products kept away from children, pets, and unauthorized people.
- [ ] Damaged containers removed from the kit.

Storage location:

Vehicle kit location:

## On the job

- [ ] Only labeled bottles taken into the site.
- [ ] Products used only on allowed surfaces.
- [ ] Wet-floor care used if a floor remains slippery.
- [ ] Cloths used with restroom chemicals kept out of kitchens.
- [ ] Spills handled as the label directs.
- [ ] Unused diluted product handled as the label directs. Do not pour leftovers into a different product bottle.

## Spill or exposure

If a product contacts skin, eyes, or clothing, follow the first-aid steps on that product label and get medical help when the label or the situation requires it. Record what happened.

Date and time:

Product name:

What happened:

Label first-aid steps followed:

Who was told:

## Bottle inventory

Bottle or container:

Product:

Date labeled:

Condition:

Bottle or container:

Product:

Date labeled:

Condition:

Bottle or container:

Product:

Date labeled:

Condition:

Replace this sheet when labels fade or the product list changes. Train anyone who fills bottles to follow the original label and to refuse unlabeled or mixed products.
`,
  },
  {
    id: "res-17",
    slug: "client-intake-form",
    title: "Client Intake Form",
    description:
      "A free intake form for new cleaning clients: contact details, site facts, access, pets, priorities, exclusions, and payment preferences.",
    tier: "free",
    format: "md",
    filename: "client-intake-form.md",
    legalDraft: false,
    body: `# Client Intake Form

Send this form after a client asks for service and before you finalize a quote or schedule the first visit. Answers help you scope the work. This form is an operating record, not a contract. Do not ask for full payment-card numbers, alarm codes in an unsecured message, or information you do not need to clean the site.

## Client contact

Client name:

Best phone number:

Best email:

Preferred contact method:

Billing name, if different:

Billing address, if different:

## Service location

Service address:

Residential, office, retail, or other:

Approximate size, bedrooms, or restrooms:

Floor types, if known:

Parking instructions:

Stairs, elevator, or loading notes:

## Requested service

First clean, recurring, move-out, or other:

Requested start date:

Preferred day and arrival window:

Frequency, if recurring:

Rooms or areas to include:

Rooms or areas to exclude:

Extras requested, such as interior oven, interior fridge, or interior windows:

## Access

Who will be present:

Key, code, lockbox, escort, or other access method:

Alarm or entry notes the client will share through the agreed secure method:

What we should do if access fails:

Lock-up steps at the end of the visit:

## Household or site notes

Pets and pet instructions:

Children or other occupants:

Off-limits rooms, closets, or items:

Fragile, valuable, or do-not-move items:

Known damage already present:

Product preferences or restrictions:

Fragrance limits:

Trash and recycling instructions:

Photo permission, if any:

## Priorities

What must look right at the end of every visit:

What can wait for a later or periodic visit:

Any deadline, such as a guest arrival or inspection date:

## Money and policies

Invoice email, if different:

Preferred payment timing:

Cancellation or reschedule notice the client understands:

How quality concerns should be reported:

## Office use

Date received:

Walkthrough needed: yes / no

Quote sent date:

Scope name:

First-clean price:

Recurring price, if offered:

Open questions:

Intake completed by:

Keep this form with the job file. If an answer is blank and it affects time, safety, or access, ask before you quote.
`,
  },
  {
    id: "res-18",
    slug: "weekly-schedule-planner",
    title: "Weekly Schedule Planner",
    description:
      "A free weekly planner for booked cleaning hours, travel gaps, open capacity, and jobs that should not be stacked past the hours you can staff.",
    tier: "free",
    format: "xlsx",
    filename: "weekly-schedule-planner.xlsx",
    legalDraft: false,
    body: `# Weekly Schedule Planner

Use this planner before you confirm new work for the coming week. A full calendar is useful only if the hours, travel, and rest still fit. The downloadable workbook totals booked hours by day and subtracts them from available hours. Replace the sample inputs. These notes are an operating aid, not a staffing or payroll system.

Week starting:

Planner completed by:

## Available hours

Write the hours you or the crew can actually work this week after planned days off, training, and admin.

Available hours this week:

The workbook sample uses a single available-hours line. If you plan by person, copy the sheet or keep a line for each cleaner.

Cleaner or crew 1 available hours:

Cleaner or crew 2 available hours:

Cleaner or crew 3 available hours:

## Daily booked hours

For each day, add the on-site hours of confirmed jobs. Do not count a maybe. Travel between sites is not free time. If travel is long, add it to booked hours or keep a separate travel line and subtract it from open hours.

Monday booked hours:

Monday jobs and arrival windows:

Tuesday booked hours:

Tuesday jobs and arrival windows:

Wednesday booked hours:

Wednesday jobs and arrival windows:

Thursday booked hours:

Thursday jobs and arrival windows:

Friday booked hours:

Friday jobs and arrival windows:

Saturday booked hours:

Saturday jobs and arrival windows:

Sunday booked hours:

Sunday jobs and arrival windows:

Booked hours for the week:

On the workbook, booked hours = the sum of the daily booked-hour cells.

## Open hours

Open hours = available hours - booked hours

If open hours are negative, the week is overbooked. Move a job, add staff you actually have, or decline new work. Do not close the gap by shortening a sold scope without the client's agreement.

Open hours:

Travel hours not already in booked hours:

Open hours after travel:

## Job list for the week

Job or client:

Day:

Arrival window:

Estimated hours:

Cleaner assigned:

Access notes:

Job or client:

Day:

Arrival window:

Estimated hours:

Cleaner assigned:

Access notes:

Job or client:

Day:

Arrival window:

Estimated hours:

Cleaner assigned:

Access notes:

## Checks before you lock the week

- [ ] Every confirmed job has a day, window, hours, and assigned cleaner.
- [ ] First cleans and move-out cleans are not given recurring-visit times.
- [ ] Recurring clients still have their usual slot, or a change was agreed.
- [ ] Keys, codes, and supplies are planned for each site.
- [ ] A backup person or a client-notice plan exists if someone is ill.
- [ ] Admin time for quotes, invoices, and callbacks is not treated as open cleaning time.
- [ ] No day depends on unpaid overtime that the crew has not agreed to.

## Changes during the week

Date:

Job changed:

Reason:

Client notified: yes / no

Hours added or removed:

Open hours after the change:

Review this planner at the start of the week and again if a job runs long. The next week's estimate should use actual hours, not the hoped-for hours.
`,
  },
  {
    id: "res-19",
    slug: "equipment-maintenance-log",
    title: "Equipment Maintenance Log",
    description:
      "A free CSV log for vacuums, mops, and other cleaning equipment: inspection date, hours or uses, issues, action taken, and next due date.",
    tier: "free",
    format: "csv",
    filename: "equipment-maintenance-log.csv",
    legalDraft: false,
    body: `date,equipment_id,equipment_name,location,hours_or_uses,inspection_result,issue_found,action_taken,parts_or_supplies_replaced,out_of_service,next_due_date,performed_by,notes
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
,,,,,,,,,,
# How to use this log
# Record one row each time you inspect, clean, repair, or retire a piece of equipment.
# date: the day the check or repair happened.
# equipment_id: a short ID you assign, such as VAC-01. Do not put a client address in the ID.
# equipment_name: vacuum, mop system, caddy, wet-floor sign, or other tool.
# location: shop, vehicle, or site kit. Use a kit name rather than a full client address if the file may be shared.
# hours_or_uses: hours on a machine meter, or a simple use count if you do not track hours.
# inspection_result: pass, needs_attention, or fail.
# issue_found: worn belt, clogged filter, cracked handle, weak suction, leaking bottle rack, or none.
# action_taken: cleaned, replaced part, sent for repair, or removed from service.
# parts_or_supplies_replaced: bags, filters, mop heads, pads, or other parts.
# out_of_service: yes or no. If yes, do not send the item on a route.
# next_due_date: the next planned check.
# performed_by: the person who did the check.
# notes: anything the next person needs, including unusual noise, odor, or damage.
# Follow the manufacturer instructions for each machine. This log is an operating record, not a safety certification.
# Keep spare bags, filters, and mop heads with the kit so a failed part does not cancel a visit.
# Review the log weekly. Any fail or out_of_service row needs a repair or replacement date before the next scheduled use.
`,
  },
  {
    id: "res-20",
    slug: "referral-request-notes",
    title: "Referral Request Notes",
    description:
      "Free notes for asking current clients for referrals or honest reviews, without invented praise or pressure scripts.",
    tier: "free",
    format: "md",
    filename: "referral-request-notes.md",
    legalDraft: false,
    body: `# Referral Request Notes

Use these notes when you ask a current or past client for a referral or an honest review. Ask only after the client has seen the work and has had a fair chance to raise a concern. Do not write a review for the client. Do not supply sentences that invent praise. Do not offer a reward that local rules or the review platform forbid. These notes are an operating aid, not a marketing guarantee.

## When to ask

Ask when:

- The scoped visit is complete.
- Any reported miss has been handled.
- The client has paid or the invoice is not in dispute.
- You can accept a no without changing the service.

Do not ask when:

- The client has an open complaint.
- Access, damage, or payment is unresolved.
- You have not finished the sold scope.
- The client has asked you not to contact them for marketing.

## Facts to have ready

Client name:

Last visit date:

Service type:

Any open issue: yes / no

Preferred contact method:

Permission already given for follow-up: yes / no

## Referral request

A referral request should say who you are, what service you provided, and that the client may share your contact details if they choose. Leave room for the client to decline.

Client name:

Date sent:

Channel: phone / email / text / in person

Message you actually sent:

Keep the message factual. Example structure, not a script to copy word for word:

- Thank the client for the recent visit.
- Say you take new clients in the service area you actually cover.
- Ask whether they know anyone who may want a quote.
- Say they can ignore the note if they prefer.
- Give the booking contact you actually answer.

Do not promise a result you cannot control. Do not claim awards, ratings, or client counts you cannot document.

## Review request

If you ask for a review, ask for an honest account of the client's own experience. Do not tell the client what to write. Do not draft praise such as "best cleaner in the city" for them to paste.

Review platform or method:

Date asked:

What you asked, in your words:

Client response:

If the client asks what to mention, you may point to facts they can judge, such as whether the scoped rooms were completed, whether arrival matched the window, and whether communication was clear. The client decides the wording.

## After a referral or review

Referral name, if the client shared one:

Date the referred person contacted you:

Quote sent: yes / no

Review posted by the client: yes / no / unknown

Thank-you sent: yes / no

Do not publish a client's words, photo, or address without permission. Do not edit a client's review to make it stronger.

## Record

- [ ] Request sent only after the work was complete.
- [ ] No invented praise supplied.
- [ ] No pressure after a no or no reply.
- [ ] Contact preference respected.
- [ ] Outcome noted in the client file.

Notes:
`,
  },
  {
    id: "res-21",
    slug: "commercial-labor-estimate",
    title: "Commercial Labor Estimate",
    description:
      "A premium estimate sheet for commercial cleaning labor: hours = cleanable sq ft / production rate, and loaded rate = wage * (1 + burden).",
    tier: "premium",
    format: "xlsx",
    filename: "commercial-labor-estimate.xlsx",
    legalDraft: false,
    body: `# Commercial Labor Estimate

Use this sheet to estimate labor for area-based commercial cleaning. It does not set a bid price by itself. Supplies, supervision, insurance, overhead, and margin still belong on the full estimate. Record measured or confirmed cleanable area and a production rate you can defend from your own logs or a documented site trial. Do not invent a rate to make a bid fit. These notes are an operating aid, not wage, tax, or legal advice.

The downloadable workbook uses the lines below. Replace the sample inputs.

## Site facts

Client or site:

Address:

Walkthrough date:

Cleanable square feet:

Floor types:

Restroom count:

Frequency and visits per month:

Cleaning window:

Access or escort limits:

If cleanable area is unknown, do not finish the labor estimate. Walk the site or get a written area figure and state it as an assumption.

## Production hours

Cleanable square feet:

Production rate (sq ft per hour):

Labor hours per visit = cleanable sq ft / production rate

The workbook calculates hours per visit from those two inputs. Crew size changes how long the visit lasts. It does not reduce the labor hours required at that rate. Two people working two hours is still four labor hours.

Example with sample inputs only: 12,000 cleanable sq ft at 3,000 sq ft per hour = 4 labor hours per visit. Those sample numbers are placeholders on the sheet, not a recommended rate.

If the area rate does not include restrooms, trash detail, or other counted tasks, add those hours separately and write them in the notes. Do not hide extra work inside a faster rate.

Restroom or detail hours to add, if any:

Total labor hours per visit after extras:

## Monthly hours

Visits per month:

Monthly labor hours = labor hours per visit × visits per month

On the workbook, monthly labor hours uses the calculated visit hours and the visits-per-month input.

## Loaded labor rate

Hourly wage:

Burden percent:

Enter burden as a decimal. A 22% burden is 0.22. Burden is the extra cost of employing labor, such as payroll taxes and other employment costs that apply to your business. Use figures from your own payroll records or advisor, not a guessed industry average.

Loaded rate = wage * (1 + burden)

The workbook calculates loaded hourly cost with that formula. If wage is 18 and burden is 0.22, loaded rate = 18 * 1.22 = 21.96.

Do not price employed labor at take-home wage alone if burden applies.

## Monthly labor cost

Monthly labor cost = monthly labor hours × loaded hourly cost

This is labor cost only. It is not the selling price.

## Notes and checks

Assumptions:

Tasks excluded from the area rate:

Supervision or lead time not included above:

- [ ] Cleanable area is measured, confirmed, or clearly marked as an assumption.
- [ ] Production rate comes from a log, a trial, or a written estimating note.
- [ ] Labor hours = cleanable sq ft / production rate.
- [ ] Crew size was not used to shrink labor hours.
- [ ] Loaded rate = wage * (1 + burden).
- [ ] Monthly hours and monthly labor cost are calculated before margin is applied.
- [ ] The bid file keeps this sheet with the walkthrough notes.

After the first month, compare estimated hours with actual hours and update the production rate log before the next similar bid.
`,
  },
  {
    id: "res-22",
    slug: "production-rate-log",
    title: "Production Rate Log",
    description:
      "A premium log for recording cleanable area, labor hours, and sq ft per hour so later commercial estimates use rates from finished work.",
    tier: "premium",
    format: "xlsx",
    filename: "production-rate-log.xlsx",
    legalDraft: false,
    body: `# Production Rate Log

Use this log after commercial visits so the next estimate uses rates from work you actually finished. A production rate is cleanable square feet divided by labor hours. It is not a slogan and not a rate copied from another company. The downloadable workbook calculates sq ft per hour for each sample row and an average of those rates. Replace the sample sites with your own. These notes are an operating aid, not a guarantee of future speed.

## What to record

Record a row only when you know the cleanable area and the labor hours. If the crew cleaned extra areas, waited on access, or stopped for a site problem, write that in the notes. A distorted visit should not silently become the new standard rate.

Site:

Visit date:

Visit type: startup / recurring / other

Cleanable sq ft:

Labor hours:

Labor hours are people × time on the counted work. Two cleaners for three hours is six labor hours.

Sq ft per hour = cleanable sq ft / labor hours

If labor hours are zero, the rate is not usable. The workbook uses that guard.

Crew size:

Visit duration:

Floor types:

Restrooms included in the hours: yes / no

Access delay or other exception:

## Workbook rows

The workbook has sample rows for five sites. For each row, enter:

Site name:

Cleanable sq ft:

Labor hours:

Sq ft per hour is calculated. Do not type over the formula unless you are rebuilding the sheet.

Average rate:

The workbook averages the calculated rates. Use the average only when the sites are similar enough to compare. A clinic restroom route and an open warehouse floor should not share one rate without a note.

## How to use the rate later

On a later estimate:

Labor hours = cleanable sq ft / production rate

Choose a rate from sites with similar floors, restroom load, occupancy, and frequency. If the new site is dirtier, more divided, or harder to access, do not keep the faster rate without a written reason.

Rate chosen for the next estimate:

Why that rate fits:

Hours the rate produces:

Extras not included in the rate:

## Quality check

A faster rate is useful only if the scoped work still passes inspection. If hours drop and misses rise, the rate is not ready for bidding.

Inspection result for the logged visit:

Misses found:

Rate accepted for future estimates: yes / no

## Log review

- [ ] Area figures match the walkthrough or a confirmed measurement.
- [ ] Hours are labor hours, not visit duration alone.
- [ ] Startup visits are not mixed with maintained recurring visits without a label.
- [ ] Exception visits are noted and can be excluded from the average.
- [ ] The average is not treated as a promise to a client.
- [ ] The next commercial labor estimate cites this log or a newer trial.

Reviewer:

Review date:

Notes for the next bid:
`,
  },
  {
    id: "res-23",
    slug: "employee-onboarding-checklist",
    title: "Employee Onboarding Checklist",
    description:
      "A premium checklist for bringing a cleaning employee onto the job: paperwork handoff, safety, site rules, shadowing, and first-week checks. Not legal advice.",
    tier: "premium",
    format: "md",
    filename: "employee-onboarding-checklist.md",
    legalDraft: false,
    body: `# Employee Onboarding Checklist

Use this when a person starts cleaning work as your employee. It is an operating checklist, not legal advice, not tax advice, and not a hiring decision. Confirm wage, hour, break, tax, work-authorization, and recordkeeping duties with qualified advisors for your location before the person starts. Do not use this list to classify a worker. Classification depends on the facts and on local law.

Employee name:

Start date:

Role:

Supervisor:

Service area or usual sites:

## Before the first shift

- [ ] Offer details confirmed in the form your advisor requires.
- [ ] Required hiring and payroll forms collected through your normal process.
- [ ] Emergency contact recorded.
- [ ] Pay rate, pay schedule, and timekeeping method explained.
- [ ] Uniform, identification, or dress rules explained if you use them.
- [ ] Phone and schedule contact method tested.
- [ ] Keys, codes, and alarm information process explained. Do not send codes in an open group chat.

## Safety and chemicals

- [ ] Product labels and safety data sheets shown for the chemicals this person will use.
- [ ] Told to follow product labels and not to mix chemicals.
- [ ] Told never to store chemicals in drink bottles or unlabeled containers.
- [ ] Gloves and any other protection required by labels issued.
- [ ] Wet-floor and spill steps explained.
- [ ] Told to stop and report unsafe high work, biohazard conditions, or damaged equipment.
- [ ] Vehicle or kit inspection shown if the person will drive or carry chemicals.

## Site conduct

- [ ] Scope: do the sold tasks, do not add unpaid extras, do not skip scoped rooms.
- [ ] Client property left in the agreed order.
- [ ] Off-limits rooms, pets, and do-not-move items explained.
- [ ] Photo, social media, and confidentiality rules explained.
- [ ] What to do if a client asks for extra work on site.
- [ ] What to do if access fails or the client is not present as expected.
- [ ] Damage, missing-item, or injury reporting path explained.

## Tools and checklists

- [ ] Vacuum, mop, cloth system, and caddy shown.
- [ ] Restroom cloths kept separate from other cloths.
- [ ] Recurring visit or site checklist walked through.
- [ ] Time-in and time-out recording shown.
- [ ] Equipment defect reporting shown.

## Shadowing

Shadow date:

Site used for shadowing:

Trainer:

- [ ] Arrival and access observed.
- [ ] Chemical labeling and dilution observed.
- [ ] One restroom or bathroom cleaned to the checklist.
- [ ] Floors completed to the checklist.
- [ ] Close-out and lock-up observed.
- [ ] Questions recorded.

## First independent or supervised visits

First visit date:

Site:

Supervisor check completed: yes / no

Misses found:

Second visit date:

Misses found:

## First-week review

- [ ] Time records match the schedule.
- [ ] Checklists were used, not skipped.
- [ ] No unlabeled or mixed chemicals found.
- [ ] Client or site feedback reviewed.
- [ ] Training gaps written down.
- [ ] Next training date set.

Review date:

What went well, in facts:

What needs more training:

Employee questions:

Supervisor notes:

Keep this checklist with the personnel file your advisor tells you to keep. Update it when products, sites, or duties change.
`,
  },
  {
    id: "res-24",
    slug: "job-cost-sheet",
    title: "Job Cost Sheet",
    description:
      "A premium job-cost sheet for comparing actual labor, supplies, travel, and overhead with the price charged. Margin = profit / price.",
    tier: "premium",
    format: "xlsx",
    filename: "job-cost-sheet.xlsx",
    legalDraft: false,
    body: `# Job Cost Sheet

Use this sheet after a job, or after a billing period, to see whether the price covered the work. Estimate sheets look forward. This sheet looks back. Record actual hours and actual costs. These notes are an operating aid, not tax or accounting advice.

The downloadable workbook uses the lines below. Replace the sample inputs.

## Job facts

Client or site:

Visit date or billing period:

Visit type: first clean / recurring / move-out / commercial period

Quote or agreement reference:

Price charged:

Write the amount actually charged for this job or period, before you decide whether the job was worth repeating.

## Cost inputs

Actual hours:

Loaded labor rate:

Use the loaded cost of labor where burden applies, not only take-home wage.

Labor cost = actual hours × loaded labor rate

Supplies:

Travel:

Allocated overhead:

Use a consistent overhead method. Do not drop overhead because the visit felt routine.

Total cost = labor cost + supplies + travel + allocated overhead

## Profit and margin

Profit = price charged - total cost

Margin = profit / price

If price is zero, margin is not usable. The workbook guards that case.

Margin is a share of the selling price. It is not markup. Markup would compare profit with cost. After you calculate margin, you can also write markup if you use both figures in the business, but do not swap the names.

Example with sample inputs only: if price is 240 and total cost is 155, profit is 85 and margin = 85 / 240. Those sample numbers are placeholders, not a target for your jobs.

## Result

Actual hours:

Labor cost:

Supplies:

Travel:

Allocated overhead:

Total cost:

Price charged:

Profit:

Margin:

## What to do with the result

- If profit is negative, the price did not cover cost. Find whether hours, supplies, travel, or the price itself caused the loss.
- If margin is thinner than the margin you used when quoting, compare estimated hours with actual hours.
- If a callback was required, add those hours and costs before you judge the job.
- If extras were done without approval, record them. Do not hide unpaid extras inside a "successful" visit.

Callback hours:

Callback cost:

Unapproved extras:

Estimated hours from the quote:

Hours difference:

## Decision

Keep the price: yes / no

Change the next estimate: yes / no

Change the scope: yes / no

Decline similar work: yes / no

Reason:

## Checks

- [ ] Hours are actual, including setup and close-out.
- [ ] Loaded labor rate is used where it applies.
- [ ] Supplies, travel, and overhead are on the sheet.
- [ ] Profit = price - total cost.
- [ ] Margin = profit / price.
- [ ] The sheet is stored with the job file so the next quote can use it.

Completed by:

Date:
`,
  },
  {
    id: "res-25",
    slug: "commercial-proposal-outline",
    title: "Commercial Proposal Outline",
    description:
      "A premium outline for a commercial cleaning proposal: site facts, scope, staffing, price basis, startup, exclusions, and questions still open.",
    tier: "premium",
    format: "md",
    filename: "commercial-proposal-outline.md",
    legalDraft: false,
    body: `# Commercial Proposal Outline

Use this outline to assemble a commercial cleaning proposal after a walkthrough or a documented review of the buyer's request. It is a writing aid, not a contract and not legal advice. The proposal should match the scope you can staff. Do not invent client results, headcount, or savings figures. If a required walkthrough was missed, say so and do not pretend the site was inspected.

## Cover facts

Buyer or organization:

Site name and address:

Proposal date:

Proposal valid until:

Your business name and contact:

Walkthrough date, or written statement that no walkthrough occurred:

Buyer contact:

## Understanding of the site

Summarize only what you observed or what the buyer stated in writing.

Site type:

Cleanable area and how it was obtained:

Floor types:

Restroom count:

Occupancy and public traffic:

Cleaning window:

Access, escort, and after-hours rules:

Consumables: who supplies paper goods, soap, and liners:

## Proposed scope

Frequency:

Tasks on every visit:

Periodic tasks and how often:

Startup or initial clean, if required:

Inspection method the buyer described:

What is excluded:

Assumptions, such as area figures or furniture left in place:

## Staffing and supervision

Labor hours per visit and how they were estimated:

Crew size and visit duration:

Backup coverage:

Supervisor or quality check:

Start date you can actually meet:

Do not promise a start date that hiring and training cannot support.

## Price basis

Show the buyer a price they can match to the scope. Keep your internal cost sheet in the bid file.

Recurring price and billing period:

Startup or initial-clean price, if separate:

What the price includes:

What changes the price, such as added area or added frequency:

Payment timing requested:

Price validity:

Internal note, not for the buyer unless you choose to share it: labor hours, loaded rate, supplies, overhead, and margin used.

## Startup plan

- Access and key or badge process
- Supply and equipment staging
- Site orientation for the crew
- First-week inspection
- Who the buyer calls with a concern

## Insurance and documents

List only documents you can actually provide. Do not attach a certificate you do not hold.

Insurance documents available:

Other documents the buyer required:

## Open questions

Question:

Question:

Question:

## Close

State the next step, such as a scope review call or a written acceptance process. Do not tell the buyer the proposal is a signed agreement.

Prepared by:

Reviewed by:

Date sent:
`,
  },
  {
    id: "res-26",
    slug: "site-startup-checklist",
    title: "Site Startup Checklist",
    description:
      "A premium checklist for starting a new commercial cleaning site: access, supplies, crew briefing, first-week inspections, and client communication.",
    tier: "premium",
    format: "pdf",
    filename: "site-startup-checklist.pdf",
    legalDraft: false,
    body: `# Site Startup Checklist

Use this when a new commercial site is awarded and before the first recurring rhythm is stable. Startup is the period when keys, scope, storage, and crew habits are still being set. This checklist is an operating aid, not a contract amendment. If the sold scope and the site conditions differ, write the difference down and resolve it with the client before you silently change the work.

Client or site:

Service address:

Start date:

Supervisor:

Crew assigned:

Cleaning window:

Contract or proposal reference:

## Before the first visit

- [ ] Sold scope, frequency, and exclusions reread.
- [ ] Walkthrough notes and assumptions reread.
- [ ] Insurance or site documents the buyer required are ready, if you hold them.
- [ ] Start date confirmed in writing.
- [ ] After-hours contact for the client recorded.
- [ ] Invoice method, purchase order, or site code recorded if required.
- [ ] Backup cleaner named.

## Access and security

- [ ] Keys, badges, codes, or escort plan received through the agreed method.
- [ ] Alarm steps written and tested if the client allows a test.
- [ ] What to do if entry fails written down.
- [ ] Lock-up, lighting, and alarm steps written down.
- [ ] Keys stored so they are not labeled with a full address in public view.
- [ ] Crew told who may hold access items.

Access method:

Failed-entry contact:

## Site setup

- [ ] Storage closet or agreed storage area located.
- [ ] Water, trash, and dumpster access confirmed.
- [ ] Wet-floor and public-traffic risks noted.
- [ ] Product, fragrance, or quiet-hour restrictions noted.
- [ ] Off-limits rooms noted.
- [ ] Other vendors or security rules noted.
- [ ] Consumable responsibility confirmed: client-supplied or contractor-supplied.

Storage location:

Restrictions:

## Supplies and equipment

- [ ] Chemicals labeled and matched to the surfaces on this site.
- [ ] Crew reminded to follow labels and not mix chemicals.
- [ ] Restroom cloths separated from other cloths.
- [ ] Vacuum and mop suited to the floor types.
- [ ] Liners match the bins on site.
- [ ] Wet-floor signs packed if entries or restrooms need them.
- [ ] Spare bags, filters, or mop heads packed.

## Crew briefing

- [ ] Scope and exclusions explained.
- [ ] Map or room list provided.
- [ ] Periodic tasks and first-week priorities explained.
- [ ] Inspection method explained.
- [ ] Reporting path for damage, hazards, or access problems explained.
- [ ] Timekeeping method explained.

Briefing date:

People briefed:

## First visits

First visit date:

Hours planned:

Hours actual:

- [ ] Startup or initial-clean tasks completed if they were sold.
- [ ] Recurring tasks completed to the checklist.
- [ ] Misses corrected or reported.
- [ ] Client contact told that the first visit is complete, if that is the process.

Second visit date:

Hours actual:

Misses found:

## First-week inspection

Inspector:

Date:

- [ ] Inspection used the sold scope, not a vague impression.
- [ ] Restroom, floor, trash, and detail lines checked.
- [ ] Crew questions recorded.
- [ ] Client concerns recorded.
- [ ] Production hours compared with the estimate.
- [ ] Scope gaps written down for a client conversation.

Inspection notes:

Scope gaps:

## Handoff to routine service

- [ ] Recurring checklist matches the site.
- [ ] Schedule planner includes the new hours and travel.
- [ ] Job-cost or labor estimate updated with actual hours.
- [ ] Client knows how to report a concern.
- [ ] Next inspection date set.

Routine start date:

Next inspection:

Supervisor sign-off:
`,
  },
  {
    id: "res-27",
    slug: "quality-audit-score-sheet",
    title: "Quality Audit Score Sheet",
    description:
      "A premium CSV score sheet for auditing a clean against the sold scope, with area, item, score, notes, and corrective action columns.",
    tier: "premium",
    format: "csv",
    filename: "quality-audit-score-sheet.csv",
    legalDraft: false,
    body: `site,audit_date,auditor,visit_type,area,item,in_scope,score,notes,corrective_action,due_date,recheck_result
,,,,"Arrival and close","Arrived in the agreed window or delay was reported",yes,,,
,,,,"Arrival and close","Used the agreed access method",yes,,,
,,,,"Arrival and close","Left the site secured as agreed",yes,,,
,,,,"Kitchen or break room","Counters wiped",yes,,,
,,,,"Kitchen or break room","Sink and faucet cleaned",yes,,,
,,,,"Kitchen or break room","Exterior of appliances wiped if scoped",,,,
,,,,"Kitchen or break room","Floor cleaned",yes,,,
,,,,"Kitchen or break room","Trash emptied and liner replaced if scoped",,,,
,,,,"Restrooms","Toilets cleaned",yes,,,
,,,,"Restrooms","Sinks and counters cleaned",yes,,,
,,,,"Restrooms","Mirrors cleaned",yes,,,
,,,,"Restrooms","Floors cleaned",yes,,,
,,,,"Restrooms","Restroom cloths kept separate",yes,,,
,,,,"Floors and traffic","Visible debris removed",yes,,,
,,,,"Floors and traffic","Vacuum or dust-mop completed",yes,,,
,,,,"Floors and traffic","Hard floors damp-mopped as scoped",,,,
,,,,"Floors and traffic","Edges and corners checked",yes,,,
,,,,"Dusting and detail","Reachable horizontal surfaces dusted",yes,,,
,,,,"Dusting and detail","Switches and handles wiped if scoped",,,,
,,,,"Dusting and detail","Periodic task due this visit completed",,,,
,,,,"Safety and conduct","Chemicals used from labeled bottles",yes,,,
,,,,"Safety and conduct","No unapproved chemical mixing",yes,,,
,,,,"Safety and conduct","Damage or hazard reported if found",yes,,,
# How to score
# Fill site, audit_date, auditor, and visit_type on each used row, or keep those values in the job file and repeat them on every row.
# in_scope: yes, no, or na. Do not score an item that was excluded from the sold scope. Mark it na.
# score: 2 = pass, 1 = partial, 0 = miss. Leave blank if na.
# notes: what you saw, in facts. Do not write a vague impression such as "looked fine" without naming the item.
# corrective_action: reclean before leaving, reclean on a dated return, or client note if the item was out of scope.
# due_date: when the correction or recheck will happen.
# recheck_result: pass, miss, or pending.
# Audit against the written scope for this visit. A high score on out-of-scope rooms does not repair a miss on a scoped room.
# Keep restroom and chemical-safety misses visible. Do not average them away.
# After the audit, count scoped items scored 0 or 1 and confirm each has an action.
# This sheet is an operating record, not a client satisfaction survey and not a legal inspection.
`,
  },
  {
    id: "res-28",
    slug: "scope-of-work-template",
    title: "Scope of Work Template Draft",
    description:
      "A premium draft scope of work for cleaning services. DRAFT — requires professional review before use.",
    tier: "premium",
    format: "md",
    filename: "scope-of-work-template-draft.md",
    legalDraft: true,
    body: `DRAFT — requires professional review.

# Scope of Work Template Draft

This document is a training draft for discussion. It is not a finished contract, not legal advice, and not approved for use as-is. Have a qualified lawyer review and adapt it for your location, services, and client type before anyone relies on it or attaches it to an agreement.

## Parties and site

Service provider:

Client:

Service address:

Scope date:

Related quote or agreement, if any:

## 1. Purpose

This draft describes the cleaning work the provider is being asked to perform at the site named above. Work that is not listed as included is not part of this draft scope unless the parties later approve it in writing.

## 2. Service type and frequency

Residential, commercial, or other:

First clean, recurring, move-out, startup, or other:

Frequency:

Cleaning window:

Start date:

## 3. Areas in scope

List rooms, floors, restrooms, and other areas.

Area:

Area:

Area:

Approximate cleanable area, if used:

How the area was measured or stated:

## 4. Included tasks

Write the tasks that are included on a standard visit.

Task:

Task:

Task:

Periodic tasks and how often:

Startup or initial-clean tasks, if any:

## 5. Exclusions

Write the tasks that are not included.

Exclusion:

Exclusion:

Exclusion:

Examples to consider with your reviewer, only if they match the job: exterior windows, dishes, laundry, biohazard cleanup, pest treatment, repairs, and moving heavy furniture.

## 6. Client-supplied items

Paper goods, soap, liners, or other consumables supplied by:

Utilities, water, and lighting supplied by:

Storage area supplied by:

## 7. Access and site rules

Access method:

Who will be present:

Alarm or escort rules:

Off-limits rooms or items:

Pets or occupants:

Product or fragrance restrictions:

What happens if access fails:

## 8. Inspection and missed tasks

How the work will be checked:

How a missed scoped task should be reported:

Time allowed to report a concern, for reviewer discussion:

This draft does not create a remedy. Any re-clean, credit, or other remedy belongs in a reviewed agreement.

## 9. Changes

A change to areas, frequency, or tasks should be written down before the extra work is done. The draft should say who may approve a change:

Price effect of a change, if any, to be stated in the reviewed agreement:

## 10. Assumptions

Assumption:

Assumption:

If an assumption is wrong, the parties should review scope, time, and price before the work continues.

## 11. Sign-off block for discussion only

Provider name:

Client name:

Date:

Do not treat a signature on this draft as legal acceptance until a qualified lawyer has reviewed the document and any related agreement.

DRAFT — requires professional review.
`,
  },
  {
    id: "res-29",
    slug: "subcontractor-agreement-draft",
    title: "Subcontractor Agreement Draft",
    description:
      "A premium draft for discussing a possible cleaning subcontract. Classification and contract terms need qualified review. DRAFT — requires professional review.",
    tier: "premium",
    format: "md",
    filename: "subcontractor-agreement-draft.md",
    legalDraft: true,
    body: `DRAFT — requires professional review.

# Subcontractor Agreement Draft

This document is a training draft for discussion. It is not a finished contract, not legal advice, and not approved for use as-is. Worker classification and contract terms need qualified review. A heading, a label, or a signed sentence does not decide whether a person is an employee or a contractor. Get advice from a qualified lawyer, and from tax and insurance professionals as needed, before you offer or sign any arrangement.

Do not use this draft to state that a worker is legally a contractor. Describe the proposed services and the open questions. Leave classification to qualified review of the actual facts and the law that applies where the work is done.

## Parties

Business offering the work:

Person or business that may perform the work:

Draft date:

Sites or service area under discussion:

## 1. Why this draft exists

The parties want a written starting point for discussing cleaning services, payment, site rules, and records. This draft does not hire anyone, does not set employment terms, and does not confirm contractor status.

## 2. Classification review required

Before any work starts, a qualified reviewer should consider how the work would actually be controlled, including schedule, methods, pricing to the end client, tools, substitution, and whether the person operates an independent business.

Reviewer name:

Review date:

Open classification questions:

If the facts show the business would control how, when, and where the work is done, stop and get advice. Do not rely on this draft.

## 3. Services under discussion

Services that might be performed:

Sites:

Tasks excluded:

The draft should not promise work the person is not trained or insured to do.

## 4. Commercial terms for review

Proposed payment method, such as per job or another method the reviewer accepts:

Invoice timing:

Who sets the price charged to the end client:

Who supplies major equipment and chemicals:

Insurance each party would carry, to be confirmed with a licensed insurance professional:

These commercial terms need qualified review. Do not copy payment or insurance language from another contract without that review.

## 5. Site rules that may apply either way

Regardless of classification, site safety and client-property rules still need a clear process.

- Follow product labels and do not mix chemicals.
- Use keys, codes, and alarm information only for the assigned work.
- Report damage, injury, or access failure promptly.
- Do not share client information.

The reviewer should say which of these rules belong in a contractor agreement, an employment policy, or both.

## 6. Term and ending the arrangement

Proposed start date:

How either party would give notice, for reviewer discussion:

This section is incomplete until a qualified lawyer writes or approves it for your location.

## 7. Records

List records the reviewer says may be needed, such as invoices, insurance certificates, tax forms, or time records. Do not guess which forms apply.

Records to collect:

## 8. What this draft does not do

- It does not decide worker classification.
- It does not replace payroll, tax, or insurance advice.
- It does not authorize unlabeled chemicals, unsafe work, or unsupervised key handling.
- It does not become effective because someone signed a blank.

## Discussion signatures

These lines only record that a discussion draft was reviewed. They are not a finding that anyone is a contractor.

Business representative:

Other party:

Date:

DRAFT — requires professional review. Classification and contract terms need qualified review.
`,
  },
  {
    id: "res-30",
    slug: "ninety-day-cash-forecast",
    title: "Ninety-Day Cash Forecast",
    description:
      "A premium cash forecast for the next three months: opening cash, expected receipts, payroll and supplies, other costs, and closing cash.",
    tier: "premium",
    format: "xlsx",
    filename: "ninety-day-cash-forecast.xlsx",
    legalDraft: false,
    body: `# Ninety-Day Cash Forecast

Use this forecast to see whether cash will be on hand over the next three months. Profit on a job is not the same as cash in the account. Wages and supplies can leave before a client pays. The downloadable workbook has three monthly periods. Closing cash = opening cash + expected receipts - payroll and supplies - other costs. The next month's opening cash is the previous month's closing cash. Replace the sample inputs. These notes are an operating aid, not tax, accounting, or investment advice.

Forecast start date:

Forecast prepared by:

Cash in the business account today:

Do not include personal cash you will not use for the business. Do not include unpaid invoices as cash.

## How to fill each month

Opening cash:

For month 1, use cash on hand at the start. For later months, use the prior closing cash.

Expected receipts:

Count money you reasonably expect to receive in that month, based on invoices already sent, signed work, and payment habits you have actually seen. Do not count a hoped-for new contract as cash unless the start and payment timing are real.

Payroll and supplies:

Count wages, burden amounts you pay in that month, and supply purchases you expect to make.

Other costs:

Count insurance, vehicle, phone, software, loan payments, tax set-asides you will actually move, and other cash costs that are not already in payroll and supplies.

Closing cash = opening cash + expected receipts - payroll and supplies - other costs

If closing cash is negative, the month needs a reserve, a collection action, a delayed purchase, or a decision not to add more delayed-pay work.

## Month 1

Period:

Opening cash:

Expected receipts:

Which invoices or jobs those receipts depend on:

Payroll and supplies:

Other costs:

Closing cash:

## Month 2

Period:

Opening cash:

Expected receipts:

Payroll and supplies:

Other costs:

Closing cash:

## Month 3

Period:

Opening cash:

Expected receipts:

Payroll and supplies:

Other costs:

Closing cash:

## Collection and timing notes

Client or site with slow payment:

Usual days from invoice to payment:

Next invoice date:

Next payroll date:

Reserve target:

A contract can show a margin and still leave payroll short if the client pays after wages are due.

## Warning signs

- [ ] Tax set-asides planned for operating costs.
- [ ] One client's expected payment used to cover another site's wages before it arrives.
- [ ] Supply purchases skipped in the forecast only to keep closing cash positive.
- [ ] New delayed-pay work added to cover old delayed-pay work.
- [ ] Owner draw included before the related receipts are in expected cash.

## Actions if a month goes short

Month:

Shortfall:

Collection step and date:

Cost that can wait:

Work that should not be added:

Person responsible:

## Review

- [ ] Opening cash matches the account, not a hoped-for balance.
- [ ] Receipts follow actual payment habits.
- [ ] Payroll dates are inside the month they will be paid.
- [ ] Closing cash formula is used for each month.
- [ ] Next opening cash equals prior closing cash.
- [ ] The forecast is updated when a payment is late or a job is added.

Next review date:
`,
  },
];
