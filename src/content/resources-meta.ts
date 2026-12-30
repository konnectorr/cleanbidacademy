import { RESOURCES_WAVE2 } from "./resources-wave2";

export type ResourceMeta = {
  id: string;
  slug: string;
  title: string;
  description: string;
  tier: "free" | "premium";
  format: "md" | "csv" | "pdf" | "xlsx";
  filename: string;
  legalDraft: boolean;
  body: string;
};

const RESOURCES_WAVE1: ResourceMeta[] = [
  {
    id: "res-01",
    slug: "startup-checklist",
    title: "Cleaning Business Startup Checklist",
    description:
      "A free checklist of decisions, accounts, insurance questions, equipment, and first-job preparations to complete before taking paid cleaning work.",
    tier: "free",
    format: "md",
    filename: "cleaning-business-startup-checklist.md",
    legalDraft: false,
    body: `# Cleaning Business Startup Checklist

Use this list before the first paid job. Check local rules for registration, tax, and licensing. This checklist is an operating aid, not legal, tax, or insurance advice.

## Decide the offer
- [ ] Choose a starting niche (for example recurring homes, move-out cleans, or small offices).
- [ ] Write the services you will sell this month.
- [ ] Write the services you will decline for now.
- [ ] Define the service area and travel limit.
- [ ] Write a one-sentence offer a client can understand.

## Set up the business basics
- [ ] Confirm what registration or licenses apply where you will work.
- [ ] Choose a business name and check that you can use it.
- [ ] Open a business bank account before client payments arrive.
- [ ] Choose a simple way to record income, expenses, and receipts.
- [ ] Set up a phone number or booking method you will actually answer.
- [ ] Write cancellation, lockout, payment, and complaint policies.

## Insurance and safety
- [ ] List the work you will perform, including keys, after-hours access, and ladders.
- [ ] Speak with a licensed insurance professional before taking paid jobs.
- [ ] Ask what the policy covers, excludes, and requires you to report.
- [ ] Buy or assemble gloves and any protective equipment product labels require.
- [ ] Plan labeled chemical storage and a spill response.
- [ ] Decline tasks you cannot do safely, including unsafe high work.

## Equipment and supplies
- [ ] Vacuum suited to the floors you will clean.
- [ ] Mop, bucket or flat-mop system, and spare heads.
- [ ] Color-coded or otherwise separated cloths for restrooms and other areas.
- [ ] Labeled spray bottles and the chemicals you will use as directed.
- [ ] Trash liners, dusters, scrub pads, and a caddy.
- [ ] Wet-floor awareness plan for entries and restrooms.
- [ ] Backup of the supplies you would need if a bottle runs out mid-job.

## Pricing and money
- [ ] List one-time startup costs and monthly fixed costs.
- [ ] Estimate hours for a sample first clean and a sample recurring visit.
- [ ] Set a cost floor that covers labor, supplies, travel, and overhead.
- [ ] Decide hourly or flat pricing and write how extras are approved.
- [ ] Prepare a simple quote format and a simple invoice format.
- [ ] Keep a cash reserve for late payment, illness, or equipment failure.

## First-job readiness
- [ ] Write a standard scope with inclusions and exclusions.
- [ ] Prepare an onboarding question list: access, pets, alarms, priorities, off-limits items.
- [ ] Prepare a completion note and a lock-up process.
- [ ] Tell a personal contact list what you clean and how to book.
- [ ] Complete local listings with service area and a working contact method.
- [ ] Schedule a practice clean and time it.

## After the first jobs
- [ ] Compare estimated hours with actual hours.
- [ ] Record supply use and travel time.
- [ ] Ask for feedback after the client has seen the result.
- [ ] Update the checklist with anything the first jobs revealed.
`,
  },
  {
    id: "res-02",
    slug: "pricing-worksheet-notes",
    title: "Pricing Worksheet Notes",
    description:
      "Free notes for completing a cleaning price worksheet: time estimate, labor, supplies, travel, overhead, cost floor, margin, and how to present the quote.",
    tier: "free",
    format: "md",
    filename: "pricing-worksheet-notes.md",
    legalDraft: false,
    body: `# Pricing Worksheet Notes

These notes explain how to fill a cleaning price worksheet. They do not set a market rate. Use your own hours, wages, and costs.

## 1. Job facts
Record:
- Client or site name
- Address or service area
- Residential or commercial
- First clean, recurring visit, or one-time specialty visit
- Approximate size and room or restroom counts
- Pets, occupancy, parking, stairs, and access limits
- Requested extras

If facts are missing, do not finish the price. Ask questions or walk the site.

## 2. Time estimate
Estimate labor hours from tasks, not from a hoped-for speed.
- Setup and pack-out
- Kitchen or break room
- Bathrooms or restrooms
- Floors
- Dusting and detail
- Trash
- Final check

A first clean often takes longer than a maintained recurring visit. Write both times if you sell both.

For commercial area work, labor hours ≈ cleanable sq ft ÷ production rate. Crew size changes visit duration, not the labor hours required at that rate. Add restroom and detail time if the area rate does not include them.

## 3. Direct costs
- Labor hours × labor rate
- If you hire, use the cost of labor, including burden where it applies, not only take-home wage
- Supplies and laundry
- Travel time, fuel, and parking
- Equipment rental or specialty tools for this job

## 4. Overhead
Add a share of costs that continue between jobs: insurance, phone, software, unpaid admin, and vehicle costs not already counted. Use a consistent method. Do not skip overhead because a job "felt small."

## 5. Cost floor
Cost floor = direct costs + overhead.

If a proposed price is at or below this floor, the job does not support the business. Change scope, timing, or decline.

## 6. Margin or markup
Choose one method and write it on the worksheet.

- Margin: price = cost ÷ (1 − margin). A 25% margin on a cost of 80 is 80 ÷ 0.75 = 106.67.
- Markup: price = cost × (1 + markup). A 25% markup on a cost of 80 is 100.

These percentages are not interchangeable. After you calculate price, write both the resulting margin and the resulting markup so a later discount can be checked.

## 7. Quote presentation
The client-facing quote should include:
- Date and validity period
- Scope inclusions
- Exclusions
- First-clean price and recurring price, if both apply
- Arrival window
- Payment timing
- How extras are approved

Do not send a number without the scope.

## 8. After the job
Record actual hours, actual supply cost, and any callback. If the estimate was short, change the next similar worksheet. Pricing improves when finished jobs correct the assumptions.

## Sample worksheet lines
| Line | Amount or note |
| --- | --- |
| Estimated labor hours | |
| Labor rate | |
| Labor cost | |
| Supplies | |
| Travel and parking | |
| Other direct costs | |
| Overhead | |
| Total cost / cost floor | |
| Pricing method (margin or markup) | |
| Target percent | |
| Selling price | |
| Resulting margin | |
| Resulting markup | |
| Scope notes | |
`,
  },
  {
    id: "res-03",
    slug: "walkthrough-checklist",
    title: "Cleaning Walkthrough Checklist",
    description:
      "A free walkthrough checklist for residential and commercial cleans, covering access, condition, measurements, exclusions, and notes needed before quoting.",
    tier: "free",
    format: "md",
    filename: "cleaning-walkthrough-checklist.md",
    legalDraft: false,
    body: `# Cleaning Walkthrough Checklist

Complete this before quoting whenever the job is new, large, or unclear. Follow site safety rules. Ask before photographing private areas.

## Before arrival
- [ ] Confirm appointment, contact name, and who will walk with you.
- [ ] Read any scope, frequency, or insurance request already sent.
- [ ] Note whether the visit is residential, office, retail, clinic, or another site type.
- [ ] Bring a way to record notes and confirm measurements.

## Access and logistics
- [ ] Parking, loading, stairs, and elevator limits
- [ ] Keys, codes, badges, alarms, and escort rules
- [ ] Cleaning window and whether occupants will be present
- [ ] Water source, storage, and trash or dumpster access
- [ ] Pets, security systems, and off-limits rooms

## Condition
- [ ] Last professional clean, if known
- [ ] Clutter, pet hair, grease, soap film, or construction dust
- [ ] Floor types and visible damage
- [ ] Restroom or bathroom count and fixture count
- [ ] Kitchen or break-room condition
- [ ] Interior glass, stairs, and entry mats
- [ ] Pre-existing damage worth noting with the client's knowledge

## Measurements and counts
- [ ] Approximate or confirmed cleanable area
- [ ] Area by floor type when it changes the work
- [ ] Rooms, offices, or suites in scope
- [ ] Trash and recycling points if included
- [ ] High dusting or other detail that area alone will miss

## Scope questions
- [ ] What must be done on every visit?
- [ ] What is periodic rather than every visit?
- [ ] Are dishes, laundry, desks, or exterior windows included?
- [ ] Who supplies paper goods, soap, and liners?
- [ ] What is excluded?
- [ ] Who inspects the work and how are misses reported?

## Commercial extras
- [ ] Occupancy and public traffic
- [ ] After-hours rules and what to do if entry fails
- [ ] Other vendors on site
- [ ] Product, fragrance, or quiet-hour restrictions
- [ ] Invoice terms, start date, and insurance requirements
- [ ] Startup or initial clean needs versus recurring needs

## After the walkthrough
- [ ] Write inclusions, exclusions, and assumptions.
- [ ] Estimate hours from the notes.
- [ ] Flag unsafe or out-of-training tasks and decline them.
- [ ] Send the quote with the scope, not a number alone.
- [ ] Keep the walkthrough notes with the job file.
`,
  },
  {
    id: "res-04",
    slug: "supply-list",
    title: "Cleaning Supply List",
    description:
      "A free starter supply list for residential and light commercial cleaning, with quantities to adjust for your route and a restock column.",
    tier: "free",
    format: "csv",
    filename: "cleaning-supply-list.csv",
    legalDraft: false,
    body: `category,item,starter_qty,unit,restock_when,notes
Equipment,Vacuum for planned floor types,1,each,When performance drops,Match the machine to carpet or hard floor
Equipment,Vacuum bags or filters,2,pack,When spare is opened,Keep one spare on the route
Equipment,Mop handle and spare heads,1 set,set,When heads wear,Wash or replace heads on a schedule
Equipment,Bucket or flat-mop system,1,set,When damaged,Do not use a dirty mop on a clean floor
Equipment,Caddy or tote,1,each,When cracked,Keep chemicals upright
Equipment,Microfiber cloths for general surfaces,12,each,When stained or thin,Launder separately from restroom cloths
Equipment,Restroom cloths or color-coded cloths,8,each,When stained or thin,Do not reuse in kitchens
Equipment,Dusters,2,each,When worn,Include a high duster only if you can use it safely
Equipment,Scrub pads non-scratch,6,each,When worn,Match pad to surface
Equipment,Small brush for grout or tracks,1,each,When worn,Use only where the surface allows
Chemicals,All-purpose cleaner concentrate or ready-to-use,1,bottle,When below one job,Follow the label dilution
Chemicals,Glass cleaner,1,bottle,When below one job,Test on specialty glass if unsure
Chemicals,Bathroom cleaner suitable for the surfaces you service,1,bottle,When below one job,Do not mix with other chemicals unless the label directs it
Chemicals,Neutral floor cleaner for the floors you service,1,bottle,When below one job,Wrong chemistry can damage finish
Chemicals,Disinfectant you are trained and permitted to use,1,bottle,When below one job,Use only as labeled
Supplies,Labeled empty spray bottles,4,each,When unlabeled or leaking,Never store chemicals in drink bottles
Supplies,Trash liners small,1,box,When one box remains,Confirm size with the client if they supply liners
Supplies,Trash liners large,1,box,When one box remains,Commercial sites may use a different size
Supplies,Paper towels or equivalent,2,rolls,When one roll remains,Some clients supply these
Supplies,Nitrile or other task gloves,1,box,When one pair type runs low,Replace torn gloves
Supplies,Safety glasses if a product label requires them,1,pair,When scratched,Keep with the chemical kit
Supplies,Wet-floor sign if you service entries or restrooms,1,each,When missing,Use when floors remain slippery
Admin,Job checklist copies or digital checklist,1,set,Weekly,Update after misses
Admin,Spare labeled key pouch,1,each,When worn,Do not label pouches with full client addresses in public view
`,
  },
  {
    id: "res-05",
    slug: "quality-inspection-checklist",
    title: "Quality Inspection Checklist",
    description:
      "A free inspection checklist for residential and commercial cleans, scored against the agreed scope rather than a vague impression.",
    tier: "free",
    format: "md",
    filename: "quality-inspection-checklist.md",
    legalDraft: false,
    body: `# Quality Inspection Checklist

Inspect against the written scope for this visit. Mark each line Pass, Miss, or N/A. A miss needs a correction or a client note, not a silent skip.

Site or client: _______________
Date: _______________
Cleaner or crew: _______________
Inspector: _______________
Visit type: first clean / recurring / startup

## Arrival and close
- [ ] Arrived in the agreed window or notified the client of a delay
- [ ] Used the agreed access method
- [ ] Left the site secured as agreed
- [ ] Completion note sent if that is the process

## Kitchen or break room
- [ ] Counters wiped
- [ ] Sink and faucet cleaned
- [ ] Exterior of appliances wiped if in scope
- [ ] Stovetop cleaned
- [ ] Microwave interior or exterior as scoped
- [ ] Floor cleaned
- [ ] Trash emptied and liner replaced if in scope
- [ ] Interior oven or fridge only if scoped

## Bathrooms or restrooms
- [ ] Toilets cleaned
- [ ] Sinks and counters cleaned
- [ ] Mirrors cleaned
- [ ] Showers, tubs, or partitions cleaned as scoped
- [ ] Floors cleaned
- [ ] Restroom cloths kept separate from other areas
- [ ] Consumables restocked only if the contract includes restocking

## Floors and traffic areas
- [ ] Visible debris removed
- [ ] Vacuum or dust-mop completed
- [ ] Hard floors damp-mopped as scoped
- [ ] Edges and corners checked
- [ ] Entry treated with wet-floor care if still slippery

## Dusting and detail
- [ ] Reachable horizontal surfaces dusted
- [ ] Switches and handles wiped if in scope
- [ ] Baseboards completed if this visit includes them
- [ ] Spot cleaning completed if in scope

## Commercial extras
- [ ] Frequency chart tasks for this visit completed
- [ ] Conference rooms and shared areas completed
- [ ] Stairwells or elevators completed if on tonight's route
- [ ] Alarm and lighting steps completed

## Safety and conduct
- [ ] Chemicals used from labeled bottles
- [ ] No unapproved mixing
- [ ] Client property left in agreed order
- [ ] Damage or missing-item concern reported

## Result
Misses found: _______________
Corrections completed before leaving: yes / no
Client notified: yes / no
Follow-up date: _______________

Inspector notes:
`,
  },
  {
    id: "res-06",
    slug: "client-onboarding-checklist",
    title: "Client Onboarding Checklist",
    description:
      "A free onboarding checklist for new cleaning clients: access, preferences, scope confirmation, payment, and first-visit communication.",
    tier: "free",
    format: "md",
    filename: "client-onboarding-checklist.md",
    legalDraft: false,
    body: `# Client Onboarding Checklist

Use this after a client accepts a quote and before the first visit.

## Confirm the job
- [ ] Client name, service address, and best contact method
- [ ] Accepted scope, price, and date
- [ ] First-clean versus recurring frequency
- [ ] Exclusions restated
- [ ] Extra tasks approved in writing, if any

## Access
- [ ] Who will be present
- [ ] Key, code, lockbox, or escort plan
- [ ] Alarm steps
- [ ] Parking instructions
- [ ] What to do if access fails
- [ ] Lock-up steps at the end of the visit

## Site notes
- [ ] Pets and pet instructions
- [ ] Children or other occupants
- [ ] Off-limits rooms or items
- [ ] Product preferences or restrictions
- [ ] Fragile, valuable, or do-not-move items
- [ ] Trash and recycling instructions
- [ ] Known damage already present

## Service preferences
- [ ] Priority rooms
- [ ] Bed-making or laundry only if scoped
- [ ] Where to leave used cloths or notes
- [ ] Fragrance or product limits
- [ ] Photo permission, if any

## Money and communication
- [ ] Invoice method and due date
- [ ] Accepted payment methods
- [ ] Cancellation and lockout policy acknowledged
- [ ] How complaints should be reported
- [ ] How schedule changes are requested

## First visit
- [ ] Cleaner assigned and briefed
- [ ] Checklist matches the sold scope
- [ ] Supplies packed for this site
- [ ] Completion note template ready
- [ ] Follow-up scheduled after the first visit

Onboarding notes:
`,
  },
  {
    id: "res-07",
    slug: "bid-no-bid-scorecard",
    title: "Bid or No-Bid Scorecard",
    description:
      "A premium scorecard for deciding whether to pursue a cleaning contract, with fit, requirements, capacity, estimating quality, and a written decision.",
    tier: "premium",
    format: "csv",
    filename: "bid-no-bid-scorecard.csv",
    legalDraft: false,
    body: `criterion,question,score_1_to_5,notes,fail_if
Fit,Does the work match services we already know how to deliver?,,,Score 1 if the site type is outside current training
Fit,Is the site inside a service area we can staff without harming current clients?,,,Score 1 if travel makes the route unreliable
Requirements,Can we meet mandatory licenses, insurance limits, and bonding by the required date?,,,Any unmet mandatory requirement is a no-bid
Requirements,Did we attend a mandatory walkthrough or obtain a written exception?,,,Missed mandatory walkthrough is a no-bid unless the buyer changes the rule in writing
Requirements,Can we submit in the required format by the due date?,,,If not, no-bid
Capacity,Can we staff the hours, nights, and backup coverage?,,,If winning would break current promises, no-bid
Capacity,Is the start date realistic for hiring, training, and site setup?,,,If not, ask for a change or no-bid
Information,Do we have cleanable area, floor types, restrooms, frequency, and access notes?,,,If information is too thin to estimate, no-bid or bid only with written assumptions and a risk review
Information,Are consumables, exclusions, and inspection rules clear or stated as assumptions?,,,Silent scope is a risk note, not a reason to guess
Price,Can we estimate labor, burden, supplies, insurance, and overhead from the notes?,,,If not, no-bid
Price,Does a responsible price cover cost and the required margin?,,,If the only winning price is below the cost floor, no-bid
Pursuit cost,Is the unpaid proposal time justified by fit and chance of a fair award?,,,If documents are incomplete and time is too short, no-bid
Decision,Bid or no-bid?,,,Write the decision
Decision,Reason in one or two sentences?,,,Keep this with the opportunity file
Decision,Owner and date?,,,
`,
  },
  {
    id: "res-08",
    slug: "invoice-template-notes",
    title: "Invoice Template Notes",
    description:
      "Premium notes for building a cleaning invoice: required fields, scope references, extras, payment terms, and records to keep after payment.",
    tier: "premium",
    format: "md",
    filename: "invoice-template-notes.md",
    legalDraft: false,
    body: `# Invoice Template Notes

These notes describe a usable cleaning invoice. They are not tax advice. Confirm any local invoice or tax requirements that apply to your business.

## Header
- Business name and contact details
- Invoice number
- Invoice date
- Client name and billing contact
- Service address if different from billing address

## Job reference
- Service date or billing period
- Quote or agreement reference
- Visit type: first clean, recurring, extra visit, or commercial monthly period
- Purchase order or site code if the client requires one

## Line items
Each line should be understandable without a phone call.
- Description of the scoped service
- Quantity or period
- Rate
- Line total

Examples:
- Recurring home clean, standard scope, 12 March
- First-clean reset, written scope dated 1 March
- Approved extra: interior oven
- Monthly office clean, March, per agreement

Do not add extras that were never approved. Do not hide a price change inside a vague line.

## Totals
- Subtotal
- Any tax line required in your location
- Credits or deposits applied
- Amount due
- Due date
- Accepted payment methods

## Notes
- Thank-you line is optional
- Remit-to instructions
- Late-payment language only if your policy and local rules allow it
- A short reminder of the scope name, not a rewrite of the whole agreement

## What not to put on an invoice
- Full payment card numbers
- Alarm codes or key locations
- Other clients' information
- Unapproved charges

## After sending
- [ ] Invoice saved with the job file
- [ ] Due date on the collection list
- [ ] Payment recorded when received
- [ ] Partial payment noted
- [ ] Past-due follow-up dated

## Sample plain-text invoice

INVOICE 1042
Date: 2026-04-02
Bill to: Jordan Hale
Service address: 18 Cedar Street

Description | Qty | Rate | Amount
Recurring home clean, standard scope, 1 April | 1 | 140.00 | 140.00
Approved extra: interior fridge | 1 | 35.00 | 35.00

Amount due: 175.00
Due: 2026-04-09
Pay by the method confirmed at booking.

Questions: reply to this invoice or call the business number on file.
`,
  },
  {
    id: "res-09",
    slug: "service-agreement-draft",
    title: "Cleaning Service Agreement Draft",
    description:
      "A premium draft service agreement for cleaning work. DRAFT — requires professional review before use.",
    tier: "premium",
    format: "md",
    filename: "cleaning-service-agreement-draft.md",
    legalDraft: true,
    body: `# Cleaning Service Agreement Draft

DRAFT — requires professional review.

This document is a training draft for discussion. It is not a finished contract, not legal advice, and not approved for use as-is. Have a qualified lawyer review and adapt it for your location, services, and client type before anyone signs.

## Parties
This draft agreement is between:

Service provider: ___________________________
Client: ___________________________
Service address: ___________________________

## 1. Scope
The provider will perform the cleaning services described in the attached scope dated ________.
Included tasks: ___________________________
Excluded tasks: ___________________________
Frequency: ___________________________
Cleaning window: ___________________________

Work outside the scope requires written approval and may change the price.

## 2. Price and payment
Price: ___________________________
First-clean or startup price, if different: ___________________________
Invoice timing: ___________________________
Due date: ___________________________
Accepted payment methods: ___________________________

The draft should state whether consumables, parking, or specialty equipment are included.

## 3. Access
The client will provide the agreed access method. The provider will use keys, codes, and alarm information only to perform the services. If access fails, the provider will follow the notice process written here: ___________________________

## 4. Client responsibilities
The client will disclose known hazards, pets, alarm instructions, and off-limits areas. The client will secure valuables and personal documents according to the onboarding notes.

## 5. Provider responsibilities
The provider will perform the scoped work with reasonable care, use labeled products as directed, and report damage or access problems promptly.

## 6. Quality concerns
The client should report a missed scoped task within _____ hours or days. The provider will inspect and, if the miss is confirmed, return to correct the scoped task or offer another remedy stated here: ___________________________

## 7. Cancellation and lockout
Notice required to cancel or reschedule: ___________________________
Lockout or failed-access fee, if any: ___________________________
These terms must be reviewed for local consumer rules before use.

## 8. Term and ending the agreement
Start date: ___________________________
Either party may end recurring service with _____ days' written notice, subject to professional review of local rules.

## 9. Insurance
The provider will maintain insurance described as: ___________________________
Proof will be provided as: ___________________________
This clause must match an actual policy conversation, not a placeholder.

## 10. Limitation and other legal terms
Any limitation of liability, indemnity, dispute, or governing-law clause must be written or approved by a qualified lawyer. Do not copy a clause from another contract without review.

## Signatures
Provider: ___________________________ Date: ________
Client: ___________________________ Date: ________

DRAFT — requires professional review.
`,
  },
  {
    id: "res-10",
    slug: "independent-contractor-checklist",
    title: "Independent Contractor Checklist",
    description:
      "A premium checklist of questions to review before treating a cleaner as an independent contractor. DRAFT — requires professional review.",
    tier: "premium",
    format: "md",
    filename: "independent-contractor-checklist.md",
    legalDraft: true,
    body: `# Independent Contractor Checklist

DRAFT — requires professional review.

This checklist helps an owner prepare questions. It does not decide worker classification. Employee versus contractor rules depend on the facts and on local law. Get advice from a qualified professional before you rely on a contractor arrangement.

## Before you offer the arrangement
- [ ] Describe the actual working relationship, not the label you prefer.
- [ ] Ask a qualified advisor which classification tests apply where the work is done.
- [ ] Ask your insurance professional how the arrangement affects coverage.
- [ ] Ask a tax professional what records and forms may be required.

## Control questions
- [ ] Who decides how the cleaning is performed?
- [ ] Who sets the schedule and the route?
- [ ] Who sets the price charged to the client?
- [ ] Can the person send a substitute, and under what conditions?
- [ ] Does the person work for other clients or companies?
- [ ] Who provides the main equipment and chemicals?
- [ ] Must the person wear your uniform or follow your detailed methods?
- [ ] Can the person refuse jobs without penalty beyond the agreed contract?

If you control how, when, and where the work is done, a contractor label may not match the facts. Stop and get advice.

## Business independence questions
- [ ] Does the person have their own business name and contact details?
- [ ] Does the person invoice you, or do you run payroll?
- [ ] Does the person carry insurance appropriate to the work?
- [ ] Does the person supply tools beyond incidental items?
- [ ] Is payment by the job or by the hour under your direction?

## Documents to review with a professional
- [ ] Written agreement describing services, payment, and term
- [ ] Insurance certificates, if required
- [ ] Tax forms required in your location
- [ ] Confidentiality and key-handling rules
- [ ] Site safety expectations

## Operating cautions
- [ ] Do not use a contractor label only to avoid payroll cost.
- [ ] Do not skip training and safety rules because of a label.
- [ ] Do not share client keys or codes without a written process.
- [ ] Do not assume a signed "contractor" sentence overrides how the work is actually controlled.

## Decision record
Advisor consulted: ___________________________
Date: ___________________________
Arrangement chosen: ___________________________
Open questions: ___________________________

DRAFT — requires professional review.
`,
  },
  {
    id: "res-11",
    slug: "complaint-reclean-policy",
    title: "Complaint and Re-Clean Policy Template",
    description:
      "A premium template for handling cleaning complaints: how clients report issues, response times, re-clean rules, and records to keep.",
    tier: "premium",
    format: "md",
    filename: "complaint-reclean-policy-template.md",
    legalDraft: false,
    body: `# Complaint and Re-Clean Policy Template

Adapt this template to your services and local consumer rules. It is an operating template, not legal advice.

## Purpose
This policy explains how a client reports a quality concern and how the business responds. It applies to scoped tasks that were paid for and not completed to the agreed standard.

## How to report
Clients should report a concern by ________ (phone, email, or form) within ________ hours or days of the visit. The report should include the date of service, the rooms or tasks involved, and photos if the client is willing to send them.

## What happens next
1. Acknowledge the report within ________ business hours.
2. Review the job notes, checklist, and scope.
3. Decide whether the reported item was in scope.
4. If it was in scope and missed, offer a return visit to correct the scoped task, or another remedy stated here: ________.
5. If it was out of scope, explain that and offer a priced extra if the client wants the additional work.

## Re-clean rules
- A re-clean covers scoped tasks that were missed.
- A re-clean does not add new rooms or extras without a new price.
- The client should provide access for the return visit.
- If access fails, the visit is rescheduled under the lockout policy.

## What this policy does not cover
- Pre-existing damage
- Tasks listed as exclusions
- Normal wear
- Requests to redo work because preferences changed after the visit
- Unsafe or specialty work the business does not perform

## Records
Keep the original report, photos, job notes, remedy offered, and completion of the return visit.

## Internal review
After a confirmed miss, update the checklist or training note so the same task is less likely to be skipped.

Policy owner: ________
Effective date: ________
`,
  },
  {
    id: "res-12",
    slug: "monthly-contract-cash-flow-notes",
    title: "Monthly Contract Cash-Flow Notes",
    description:
      "Premium notes and a simple worksheet for tracking cash timing on monthly cleaning contracts, separate from profit.",
    tier: "premium",
    format: "md",
    filename: "monthly-contract-cash-flow-notes.md",
    legalDraft: false,
    body: `# Monthly Contract Cash-Flow Notes

Profit and cash are different. A contract can earn a margin and still leave the account short if wages and supplies are paid before the client pays.

## Contract facts
- Client or site: ________
- Monthly price: ________
- Invoice date: ________
- Payment terms: ________
- Actual payment habit: ________
- Payroll frequency: ________
- Supply purchase timing: ________

## Monthly cost reminder
- Labor and burden: ________
- Supplies and equipment: ________
- Transport: ________
- Allocated insurance and overhead: ________
- Total monthly cost: ________
- Expected profit: ________

Expected profit does not tell you whether cash is available on payday.

## Weekly cash worksheet
| Week | Opening cash | Money in | Payroll | Supplies | Other | Closing cash |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |

If closing cash goes negative before the client pays, you need a reserve, a different term, or a decision not to add similar work.

## Collection checklist
- [ ] Invoice sent on the agreed day
- [ ] Required site name or purchase order included
- [ ] Due date on the follow-up list
- [ ] Payment recorded when received
- [ ] Late payment followed up on a dated note

## Warning signs
- [ ] Tax set-asides used for payroll
- [ ] One client's payment used to cover another site's wages
- [ ] Supplies skipped to make payroll
- [ ] New delayed-pay work taken to cover old delayed-pay work
- [ ] Owner draw taken before the contract cash has arrived

## Actions
- Reserve target for this contract: ________
- Next invoice date: ________
- Next payroll date: ________
- Decision if payment is late again: ________

Review this sheet weekly while the contract is active.
`,
  },
];

export const RESOURCES: ResourceMeta[] = [...RESOURCES_WAVE1, ...RESOURCES_WAVE2];
