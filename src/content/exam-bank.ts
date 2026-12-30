import type { ExamBankItem } from "./types";
import { EXAM_BANK_WAVE2 } from "./exam-bank-wave2";
import { EXAM_GUIDANCE } from "./exam-guidance";

const EXAM_BANK_WAVE1: ExamBankItem[] = [
  // --- Essentials MCQ (modules 1-8) ---
  {
    id: "ess-mcq-01",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A new owner is choosing a first niche. Which approach is the most practical starting point?",
    choices: [
      "Offer every cleaning service in the region so no lead is turned away.",
      "Pick a service type and customer group you can deliver consistently, then expand after the work is repeatable.",
      "Copy a competitor's full menu and undercut their posted prices.",
      "Wait until you have commercial contracts before deciding what you clean.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 1,
  },
  {
    id: "ess-mcq-02",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Which statement best describes a useful difference between typical residential and commercial cleaning work?",
    choices: [
      "Residential work never needs a written scope, while commercial work always does.",
      "Commercial work is always more profitable than residential work.",
      "Residential jobs are often priced per visit with homeowner communication; commercial work more often uses a recurring scope, access rules, and a monthly invoice.",
      "Safety rules apply only on commercial sites.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 1,
  },
  {
    id: "ess-mcq-03",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Before spending on branding or ads, what belongs in a realistic startup picture?",
    choices: [
      "A list of one-time setup costs, monthly fixed costs, and how many paid jobs you need to cover them.",
      "A promise that the first month will replace a full-time wage.",
      "Only the price of a vacuum and a business name.",
      "A plan to delay insurance until the first complaint.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 1,
  },
  {
    id: "ess-mcq-04",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Why should client payments land in a business bank account rather than a personal account?",
    choices: [
      "Personal accounts cannot receive electronic payments.",
      "A separate account makes income, expenses, and owner draws easier to track and explain.",
      "Banks require a separate account before you can buy supplies.",
      "It automatically reduces income tax.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 2,
  },
  {
    id: "ess-mcq-05",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Which item is a written operating policy a small cleaning business should have before the first paid job?",
    choices: [
      "A cancellation, lockout, and payment policy the client can read before booking.",
      "A verbal understanding that the owner will 'figure it out' if a client is unhappy.",
      "A policy that every job is priced after the work is finished.",
      "A rule that keys may be copied without the client's knowledge.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 2,
  },
  {
    id: "ess-mcq-06",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What is the main purpose of simple bookkeeping in the first months of operation?",
    choices: [
      "To produce a glossy annual report for social media.",
      "To record money in and out so you can see whether jobs cover costs and taxes can be prepared later.",
      "To hide owner spending inside supply receipts.",
      "To replace the need for invoices.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 2,
  },
  {
    id: "ess-mcq-07",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A job takes 3 hours. Labor is $22 per hour and supplies are $9. Direct cost is $75. If you want a 25% margin on price, what should the price be closest to?",
    choices: ["$75", "$94", "$100", "$125"],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 3,
  },
  {
    id: "ess-mcq-08",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Cost is $80. A 25% markup and a 25% margin produce different prices. Which pair is correct?",
    choices: [
      "Markup price $100; margin price $106.67",
      "Markup price $106.67; margin price $100",
      "Both prices are $100",
      "Both prices are $105",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 3,
  },
  {
    id: "ess-mcq-09",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "When is hourly pricing most useful for a residential clean?",
    choices: [
      "When the condition of the home is unknown and the client agrees that time will be billed as worked, with a clear rate and any minimum.",
      "When you want to hide how long the job took.",
      "When the client has already been given a firm flat price for a defined scope.",
      "When you plan to skip a walkthrough and guess.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 3,
  },
  {
    id: "ess-mcq-10",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A recurring client asks for a lower price. What is the soundest first response?",
    choices: [
      "Match any number they name so the job is not lost.",
      "Review the scope, frequency, and your cost floor, then offer a change in scope or frequency if a lower price is needed.",
      "Drop the price and quietly skip tasks.",
      "Refuse to discuss the request at all.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 3,
  },
  {
    id: "ess-mcq-11",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Why should cleaning chemicals be diluted and used according to the product label?",
    choices: [
      "Stronger mixes always clean faster and are safer.",
      "Labels are optional marketing text.",
      "The labeled dilution is the intended use for effectiveness and for limiting residue, fumes, and surface damage.",
      "Dilution is only required for commercial jobs.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 4,
  },
  {
    id: "ess-mcq-12",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Which practice reduces cross-contamination between a restroom and a kitchen?",
    choices: [
      "Use the same cloth for both rooms if it still looks damp.",
      "Assign separate cloths or color codes for restrooms and food areas, and launder them separately.",
      "Rinse one cloth in the kitchen sink between rooms.",
      "Skip restrooms on recurring visits to save time.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 4,
  },
  {
    id: "ess-mcq-13",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What is the purpose of a post-clean inspection against the agreed checklist?",
    choices: [
      "To find extra work you can bill without telling the client.",
      "To confirm the scoped tasks were completed to the agreed standard before you leave or invoice.",
      "To delay payment until the next month.",
      "To replace the need for a written scope.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 4,
  },
  {
    id: "ess-mcq-14",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A client asks you to clean a natural stone counter with a product you have not used on that surface. What should you do first?",
    choices: [
      "Use the strongest available acid cleaner to prove thoroughness.",
      "Check the product label and the surface guidance, test a small hidden area if appropriate, and decline if the product is unsuitable.",
      "Apply the product and leave before it dries so damage is not visible.",
      "Tell the client all cleaners are interchangeable.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 4,
  },
  {
    id: "ess-mcq-15",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What should a first-visit onboarding conversation cover?",
    choices: [
      "Access, pets, alarms, priority rooms, off-limits items, product preferences, and how the client wants issues reported.",
      "Only the price, because details can wait until a complaint.",
      "A request for the client's online banking login.",
      "A promise that every personal belonging will be moved and replaced exactly.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 5,
  },
  {
    id: "ess-mcq-16",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A client reports that the bathroom mirror was streaked after a visit. What is the best first operational response?",
    choices: [
      "Argue that the client is mistaken.",
      "Acknowledge the report, check the job notes, and offer a prompt return visit or another fair remedy that matches your written policy.",
      "Ignore the message until the next scheduled clean.",
      "Offer a permanent discount without looking at the work.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 5,
  },
  {
    id: "ess-mcq-17",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Which habit most directly supports retention on recurring residential work?",
    choices: [
      "Changing the cleaner and the task list without notice each visit.",
      "Showing up in the agreed window, completing the same written scope, and confirming any change before doing extra work.",
      "Leaving early if the home looks 'good enough' from the doorway.",
      "Asking for a five-star review before the first visit is finished.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 5,
  },
  {
    id: "ess-mcq-18",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You have capacity for four new recurring clients. Which launch action is most useful in the first week?",
    choices: [
      "Wait for a paid ad campaign to be designed.",
      "Tell a defined list of people what you clean, where you work, how to book, and what the first visit includes.",
      "Print a thousand flyers with no service area or contact method.",
      "Offer unlimited free cleans with no end date.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 6,
  },
  {
    id: "ess-mcq-19",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "An introductory offer can help a first booking if it is written clearly. Which offer is the most responsible?",
    choices: [
      "A dated first-visit price for a defined scope, with the recurring price stated before the client books.",
      "A lifetime half-price promise with no scope.",
      "A free deep clean that later becomes a surprise invoice.",
      "A discount that applies only if the client never asks questions.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 6,
  },
  {
    id: "ess-mcq-20",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Which outreach message is most likely to produce a useful reply?",
    choices: [
      "A short note that names the service, the area you cover, a simple way to request a quote, and that you are taking a limited number of new clients.",
      "A long message that lists every chemical you own.",
      "A message that criticizes other local cleaners by name.",
      "A blank message with only a logo.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 6,
  },
  {
    id: "ess-mcq-21",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What should a simple service page on a small cleaning website include?",
    choices: [
      "Services offered, service area, how pricing is quoted, and a clear contact or booking method.",
      "Only a stock photo and the word 'quality'.",
      "Unverified claims of government accreditation.",
      "A price for every possible home without any scope notes.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 7,
  },
  {
    id: "ess-mcq-22",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A local realtor agrees to mention your move-out cleaning to sellers. What should you confirm before relying on that partnership?",
    choices: [
      "That you can complete the work in the promised window, what the referral conversation will say, and how you will follow up on leads.",
      "That the realtor will guarantee a monthly income.",
      "That you never need to send a written quote.",
      "That reviews are unnecessary if a partner refers you.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 7,
  },
  {
    id: "ess-mcq-23",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You have a small marketing budget. Which spend is usually more useful before paid ads?",
    choices: [
      "A complete local listing, a working phone or form, and a one-page description of services and area.",
      "A national brand campaign.",
      "Buying follower counts.",
      "Printing coupons with no expiry and no service limits.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 7,
  },
  {
    id: "ess-mcq-24",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Why should travel time and parking be considered when you build a day's schedule?",
    choices: [
      "They do not affect cost or punctuality.",
      "Unplanned travel can make you late, shrink the time left to clean, and erase the margin on a job.",
      "Clients prefer cleaners who arrive whenever traffic allows.",
      "Travel time should be billed only on commercial jobs.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 8,
  },
  {
    id: "ess-mcq-25",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What belongs on a basic invoice for a completed residential clean?",
    choices: [
      "Client name, service date, scope or package name, amount due, payment method, and due date.",
      "Only a total, with no date or service description.",
      "The client's full payment card number.",
      "A list of other clients' addresses.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 8,
  },
  {
    id: "ess-mcq-26",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "How should a solo operator manage cleaning supplies between jobs?",
    choices: [
      "Buy products only after a bottle is empty in the client's home.",
      "Keep a short restock list, check levels before the week starts, and carry labeled backups for the day's jobs.",
      "Store unlabeled mixed chemicals in drink bottles.",
      "Leave leftover chemicals at the client's home without asking.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 8,
  },
  {
    id: "ess-mcq-27",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Which weekly operating rhythm is most useful for a small cleaning business?",
    choices: [
      "Review the coming schedule, confirm access, restock, send invoices, and note any quality issues.",
      "Wait until a client complains before looking at the calendar.",
      "Change prices every morning based on mood.",
      "Skip records if the week felt busy.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 8,
  },
  {
    id: "ess-mcq-28",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You finish mopping a client's entry. What safety step should happen before you leave the area?",
    choices: [
      "Leave the floor wet so it can air-dry unattended.",
      "Place a wet-floor warning if the surface is still slippery, and keep walkways as clear as the job allows.",
      "Turn off all lights so the wet floor is less visible.",
      "Ask the client to walk the wet floor to test dryness.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 4,
  },
  {
    id: "ess-mcq-29",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A cost floor is best described as:",
    choices: [
      "The lowest price that still covers labor, supplies, travel, overhead, and the profit you need to stay in business.",
      "The lowest price a competitor posted online.",
      "The price you charge friends.",
      "Zero, if the job might lead to a review.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 3,
  },
  {
    id: "ess-mcq-30",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Why keep a Safety Data Sheet or product label information available for the chemicals you use?",
    choices: [
      "It is only needed if a government inspector is booked.",
      "It tells you hazards, protective equipment, first aid, and what not to mix, which you need before an incident, not after.",
      "It replaces training.",
      "It is only for manufacturing plants.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 4,
  },

  // --- Essentials scenarios ---
  {
    id: "ess-sc-01",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "A homeowner wants a first clean of a three-bedroom house. They say 'just make it look nice' and will not describe pets, clutter, or last professional clean. You have not seen the home. What is the best next step?",
    choices: [
      "Quote a low flat price immediately so you do not lose the lead.",
      "Ask structured questions or schedule a walkthrough or video review, then quote a scope with inclusions, exclusions, and a price method.",
      "Arrive on the day and decide the price after you start.",
      "Refuse all first-time cleans unless the home is empty.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 3,
  },
  {
    id: "ess-sc-02",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "You priced a recurring clean at $140 based on 3 hours of labor. On the third visit the home regularly takes 4.5 hours because of added dishes, pet hair, and laundry the client now expects. What should you do?",
    choices: [
      "Keep the price and skip rooms to finish on time.",
      "Document the extra time, talk with the client, and either restore the original scope or reprice the added work.",
      "Stop showing up without notice.",
      "Raise the price on the invoice with no conversation.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 5,
  },
  {
    id: "ess-sc-03",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "You arrive at a new client's home. A bottle under the sink is unlabeled, and the client asks you to 'use whatever is strongest' on the shower glass. What is the safest response?",
    choices: [
      "Mix the unlabeled product with your own bathroom cleaner to save time.",
      "Do not use unlabeled chemicals. Use a product you can identify, follow its label, and tell the client why.",
      "Pour the unlabeled product into a spray bottle and guess the dilution.",
      "Leave the shower uncleaned and say nothing.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 4,
  },
  {
    id: "ess-sc-04",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "A neighbor asks you to clean their home this Saturday. You already have two jobs that day with tight travel. They offer cash if you 'squeeze it in.' What is the best decision?",
    choices: [
      "Accept, shorten the other jobs, and hope nobody notices.",
      "Check the real time and travel, and accept only if you can still complete the booked scopes; otherwise offer another slot.",
      "Accept and send a friend who has never cleaned for you.",
      "Cancel the paying clients because cash is simpler.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 8,
  },
  {
    id: "ess-sc-05",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "You are building a startup budget. You have quotes for insurance, basic equipment, initial supplies, and a simple website. A friend says you can skip insurance until you 'get busy.' What should you do?",
    choices: [
      "Skip insurance and spend the money on ads.",
      "Treat insurance as a startup cost to price and obtain before taking paid work, and ask an insurer what coverage fits the services you will sell.",
      "Buy the cheapest policy without reading what it excludes.",
      "Tell clients your personal auto policy covers cleaning accidents.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 1,
  },
  {
    id: "ess-sc-06",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "A client wants a deep clean, oven interior, interior windows, and laundry. Your standard package includes kitchens and baths but excludes oven interiors and laundry. How should you quote?",
    choices: [
      "Quote the standard package and do the extras for free to be helpful.",
      "Quote the package plus the extra tasks as line items, with time and price, so the client can accept or decline each extra.",
      "Refuse the job because extras are never allowed.",
      "Do the extras and add them to the invoice after the fact.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 3,
  },
  {
    id: "ess-sc-07",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "You finish a clean and the client is not home. The agreed process is to lock up and send a completion note. You notice a cracked glass shelf that was intact when you arrived, and you did not touch that cabinet. What should you do?",
    choices: [
      "Leave and hope they do not notice.",
      "Photograph the condition if that is appropriate, notify the client promptly, and record what you observed.",
      "Repair it yourself with household glue and say nothing.",
      "Blame a previous visitor in the completion note.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 5,
  },
  {
    id: "ess-sc-08",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "You have no ad budget. A local gym owner says members often ask for home cleaners. You can take two new recurring clients. What is the most practical partnership step?",
    choices: [
      "Ask the gym to promise you ten clients this week.",
      "Give the owner a one-page description, service area, booking method, and a clear offer, and agree how referrals will be handed to you.",
      "Leave a stack of flyers with no phone number.",
      "Offer free cleans for every gym employee with no limit.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 6,
  },
  {
    id: "ess-sc-09",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "Your records show supply spending, fuel, and insurance, but you cannot tell which jobs were profitable. Invoices were paid in cash and not logged. What should you change first?",
    choices: [
      "Stop issuing invoices.",
      "Record each job's date, client, price, payment, hours, and direct costs in one place, and deposit payments to the business account.",
      "Raise every price by a random amount.",
      "Throw away receipts once a job is paid.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 2,
  },
  {
    id: "ess-sc-10",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "A client asks you to clean high exterior windows from a second-story ledge. You do not have fall protection or a safe access method. What should you do?",
    choices: [
      "Climb out because the client is waiting.",
      "Decline that task, explain the safety limit, and offer only work you can do from a safe position or with proper equipment and training.",
      "Stand on a chair stacked on a table.",
      "Ask the client to hold your ankles.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 4,
  },

  // --- Essentials written ---
  {
    id: "ess-wr-01",
    courseId: "essentials",
    kind: "written",
    prompt:
      "A first-time client asks what a standard recurring clean includes. Write the reply you would send. Include a sample scope with kitchens, bathrooms, floors, dusting, and trash; list at least four common exclusions; and explain how extras would be priced. Do not invent accreditation claims.",
    marks: 10,
    moduleNumber: 4,
  },
  {
    id: "ess-wr-02",
    courseId: "essentials",
    kind: "written",
    prompt:
      "Explain how you would set a price for a first residential clean. Cover the information you need before quoting, the cost items you would include, the difference between a cost floor and a selling price, and how you would present the price to the client.",
    marks: 10,
    moduleNumber: 3,
  },
  {
    id: "ess-wr-03",
    courseId: "essentials",
    kind: "written",
    prompt:
      "Describe a safe chemical-handling routine for a solo residential cleaner. Include labeling, dilution, storage, what you will not mix, protective equipment, and what you would do if a product splashed in your eyes.",
    marks: 10,
    moduleNumber: 4,
  },
  {
    id: "ess-wr-04",
    courseId: "essentials",
    kind: "written",
    prompt:
      "You have no advertising budget and need first clients. Write a two-week plan that uses personal outreach, local listings, and one partnership. For each action, say who you will contact, what you will say, and how you will track replies.",
    marks: 10,
    moduleNumber: 6,
  },
  {
    id: "ess-wr-05",
    courseId: "essentials",
    kind: "written",
    prompt:
      "A recurring client is unhappy that baseboards were missed. Write how you would handle the complaint from first reply through remedy and prevention. Include what you would check in your notes, what you would offer, and how you would update the checklist so the miss is less likely next time.",
    marks: 10,
    moduleNumber: 5,
  },

  // --- Professional MCQ (modules 1-16 allowed) ---
  {
    id: "pro-mcq-01",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "When comparing an employee and an independent contractor for cleaning work, which factor matters most?",
    choices: [
      "The label on the invoice is enough to decide the relationship.",
      "Control over how, when, and where the work is done, plus local legal tests, matter more than the title you prefer.",
      "Anyone paid by the job is automatically a contractor.",
      "Contractors never need insurance conversations.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 9,
  },
  {
    id: "pro-mcq-02",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A cleaner is paid $18 per hour. Payroll tax, workers' compensation, and other burden add 22%. What is the approximate labor cost per hour before overhead?",
    choices: ["$18.00", "$19.80", "$21.96", "$22.00"],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 9,
  },
  {
    id: "pro-mcq-03",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What should a commercial walkthrough capture before you price a recurring office clean?",
    choices: [
      "Only the lobby, because offices are all similar.",
      "Cleanable area, floor types, restrooms, kitchens, trash volume, frequency, access hours, consumables, and any special site rules.",
      "The building owner's favorite color.",
      "A price copied from a different building of unknown size.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 10,
  },
  {
    id: "pro-mcq-04",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A commercial scope says 'clean the office nightly.' Why is that wording a problem?",
    choices: [
      "Night work is never allowed.",
      "It does not define rooms, tasks, frequency by area, or exclusions, so quality disputes and unpaid extra work are likely.",
      "Scopes should never mention frequency.",
      "Nightly work cannot be invoiced monthly.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 10,
  },
  {
    id: "pro-mcq-05",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which situation is a strong reason to decline a bid?",
    choices: [
      "The solicitation requires licenses, insurance limits, or staffing you cannot meet by the start date.",
      "The building is in your service area and matches work you already perform.",
      "The walkthrough is scheduled with enough time to measure.",
      "The buyer asks for references from similar sites.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 11,
  },
  {
    id: "pro-mcq-06",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A cleanable area is 12,000 sq ft. Your production rate is 3,000 sq ft per labor hour. How many labor hours are needed per visit?",
    choices: ["2", "3", "4", "6"],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 12,
  },
  {
    id: "pro-mcq-07",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A visit needs 6 labor hours. If you send a crew of 3, what happens to total labor hours and visit duration, assuming the rate stays the same?",
    choices: [
      "Labor hours fall to 2; duration stays 6 hours.",
      "Labor hours stay 6; duration becomes about 2 hours.",
      "Both labor hours and duration become 3.",
      "Crew size does not affect duration.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 12,
  },
  {
    id: "pro-mcq-08",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Monthly cost for a contract is $4,000. You want a 20% operating margin on price. What monthly bid is required?",
    choices: ["$4,200", "$4,800", "$5,000", "$5,200"],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 12,
  },
  {
    id: "pro-mcq-09",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A solicitation says proposals must be submitted as one PDF, with a price form completed exactly, by 2:00 p.m. on the due date. What should you do?",
    choices: [
      "Send a marketing brochure instead if the price is competitive.",
      "Follow the format, complete every required field, and submit before the deadline in the stated method.",
      "Submit a day late if the price is lower than competitors.",
      "Email a different price than the form shows.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 13,
  },
  {
    id: "pro-mcq-10",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What is the purpose of a capability statement in a commercial proposal?",
    choices: [
      "To replace the price form.",
      "To show, briefly and factually, who you are, what work you perform, and relevant experience the buyer asked to see.",
      "To claim awards you have not received.",
      "To hide the names of supervisors.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 13,
  },
  {
    id: "pro-mcq-11",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "In the first 30 days of a new commercial site, which action is most important?",
    choices: [
      "Change the scope without telling the client once the crew is on site.",
      "Confirm access, train the crew on the written scope, inspect early visits, and set a communication path with the site contact.",
      "Reduce staffing immediately to improve margin.",
      "Wait for the first complaint before visiting the site.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 14,
  },
  {
    id: "pro-mcq-12",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A monthly contract invoices $6,000. Direct costs and allocated overhead are $5,100. What is the operating profit and approximate margin?",
    choices: [
      "$900 profit; 15% margin",
      "$900 profit; 18% margin",
      "$1,100 profit; 15% margin",
      "$5,100 profit; 15% margin",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 15,
  },
  {
    id: "pro-mcq-13",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Why can a profitable monthly contract still create a cash-flow problem?",
    choices: [
      "Profit and cash are the same thing.",
      "Wages, supplies, and insurance may be paid before the client pays the invoice, so timing can leave the account short even when the job earns a profit.",
      "Monthly contracts never have expenses.",
      "Cash flow only matters for residential one-time jobs.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 15,
  },
  {
    id: "pro-mcq-14",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "An owner-operator wants to step off daily cleaning. What has to exist before that move is realistic?",
    choices: [
      "A hope that crews will self-manage without checklists or inspection.",
      "Trained people, written scopes, a supervisor or inspection routine, and enough margin to pay for that supervision.",
      "A larger logo.",
      "A decision to stop talking to clients.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 16,
  },
  {
    id: "pro-mcq-15",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which weekly pipeline review is most useful for a growing cleaning company?",
    choices: [
      "Look at open quotes, follow-ups due, bids in progress, start dates, and capacity, then decide what to pursue.",
      "Count social media likes only.",
      "Ignore quotes older than one day.",
      "Bid every solicitation regardless of fit.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 16,
  },
  {
    id: "pro-mcq-16",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A buyer asks for proof of insurance before award. What should you provide?",
    choices: [
      "A certificate or other document from your insurer that matches the coverage the buyer requested, after you confirm the policy is in force.",
      "A screenshot of a quote you have not purchased.",
      "A statement that insurance is unnecessary for janitorial work.",
      "Another contractor's certificate.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 10,
  },
  {
    id: "pro-mcq-17",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Consumables such as liner bags, soap, and paper goods are excluded from your bid. The site later expects you to restock them. What should the contract have said?",
    choices: [
      "Nothing, because consumables are always included.",
      "Who supplies consumables, who restocks them, and how extra supply costs are approved and billed.",
      "That the crew may take supplies from neighboring tenants.",
      "That restocking is free if the client asks politely.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 10,
  },
  {
    id: "pro-mcq-18",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "You are reading a solicitation. The due date is in four days, a mandatory walkthrough was yesterday, and you did not attend. What is the usual bid decision?",
    choices: [
      "Bid anyway and estimate from satellite images.",
      "Treat a missed mandatory walkthrough as a no-bid unless the buyer issues a written change that still allows a compliant submission.",
      "Ask a competitor for their notes and copy their price.",
      "Submit a price with no scope.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 11,
  },
  {
    id: "pro-mcq-19",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Production rates should be based mainly on:",
    choices: [
      "A hopeful speed that ignores restrooms, trash, and detail work.",
      "Observed time on similar work, adjusted for floor type, density, frequency, and site constraints.",
      "The fastest cleaner you have ever watched for five minutes.",
      "The buyer's budget divided by wage.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 12,
  },
  {
    id: "pro-mcq-20",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A change order is appropriate when:",
    choices: [
      "The client asks for added area, added frequency, or tasks outside the signed scope, and both sides agree the price or time change in writing.",
      "You want to raise the price without a scope change.",
      "The crew finished early.",
      "The original scope was vague and you prefer not to discuss it.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 14,
  },
  {
    id: "pro-mcq-21",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Job costing a commercial contract means:",
    choices: [
      "Comparing the contract's actual labor, supplies, and other direct costs with the revenue and the estimate.",
      "Recording only the invoice total.",
      "Averaging all company costs with no site split.",
      "Ignoring overtime.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 15,
  },
  {
    id: "pro-mcq-22",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which hiring step reduces the risk of sending an unprepared person to a client site?",
    choices: [
      "Hire the first applicant and skip a conversation.",
      "Check work history relevant to the role, explain the real duties, and confirm the person can meet schedule, conduct, and safety expectations before a solo assignment.",
      "Ask applicants to start without discussing pay.",
      "Promise hours you cannot schedule.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 9,
  },
  {
    id: "pro-mcq-23",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "After-hours office access usually requires you to plan for:",
    choices: [
      "Keys, codes, alarm procedures, lighting, who may be on site, and what to do if access fails.",
      "Arriving whenever the crew finishes another job.",
      "Leaving doors propped open for convenience.",
      "Sharing alarm codes in a public review.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 10,
  },
  {
    id: "pro-mcq-24",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A bid uses a 25% markup on cost. Cost is $8,000. What is the bid price?",
    choices: ["$8,250", "$10,000", "$10,667", "$12,000"],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 12,
  },
  {
    id: "pro-mcq-25",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Why should past performance in a proposal be limited to work you can actually describe?",
    choices: [
      "Buyers may contact references, and invented sites damage trust and can disqualify a bid.",
      "Past performance is never read.",
      "Any similar-sounding story is acceptable.",
      "Only the price matters.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 13,
  },
  {
    id: "pro-mcq-26",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A quality inspection on a commercial site should compare the work to:",
    choices: [
      "The inspector's personal preference that day.",
      "The written scope, frequency chart, and any site-specific standards agreed with the client.",
      "A competitor's website.",
      "Whatever the crew remembers.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 14,
  },
  {
    id: "pro-mcq-27",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Owner pay should be planned as:",
    choices: [
      "Whatever cash remains after random spending.",
      "A planned amount the business can support after job costs, overhead, taxes set-asides, and reserves.",
      "The full invoice total.",
      "Zero forever, even when the company is profitable.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 15,
  },
  {
    id: "pro-mcq-28",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A supervisor's main job on a multi-site cleaning team is to:",
    choices: [
      "Replace every cleaner on every visit.",
      "Check that scopes are followed, coach the crew, handle site issues, and report problems early.",
      "Avoid the sites and rely only on client complaints.",
      "Change prices without telling the owner.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 16,
  },
  {
    id: "pro-mcq-29",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which residential pricing habit still matters when the same company starts bidding commercial work?",
    choices: [
      "Knowing your cost floor before you offer a price.",
      "Quoting every building at the same monthly number.",
      "Ignoring labor burden because commercial clients pay more.",
      "Skipping walkthroughs to save time.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 3,
  },
  {
    id: "pro-mcq-30",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Blood or other potentially infectious material is found in a restroom you service. What is the correct operational stance?",
    choices: [
      "Wipe it with a dry paper towel and continue.",
      "Follow your written exposure procedure: keep untrained people away, use the protective equipment and disinfectant method you were trained to use, and escalate if the job is outside your training.",
      "Ask an untrained office worker to clean it.",
      "Ignore it if the rest of the restroom looks clean.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 4,
  },

  // --- Professional scenarios ---
  {
    id: "pro-sc-01",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "You walk a 18,000 sq ft office. Restrooms are heavily used, the client wants five nights a week, and day porters are not requested. Your usual open-office rate will not cover restroom time. How should you estimate?",
    choices: [
      "Use the open-office rate for the whole building to stay competitive.",
      "Separate restroom and detail time from open-area production, then price labor, burden, supplies, and overhead from that total.",
      "Bid a low number and add restrooms later without notice.",
      "Decline to measure restrooms because they are a small share of square footage.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 12,
  },
  {
    id: "pro-sc-02",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "A property manager wants a price today for three buildings you have not seen. The start date is in ten days. Insurance limits in the draft agreement are higher than your current policy. What is the best response?",
    choices: [
      "Send a price based on address photos and hope the policy can be upgraded later.",
      "Explain that you need walkthroughs or complete site data, confirm whether you can meet the insurance and start-date requirements, and bid only if you can.",
      "Copy another vendor's public price.",
      "Sign the agreement first and read it after the first invoice.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 11,
  },
  {
    id: "pro-sc-03",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "You need a second cleaner. A candidate says they can work as a contractor, use your supplies, wear your shirt, follow your checklist, and work only the hours you assign. You would also set the prices. What should you do before agreeing?",
    choices: [
      "Call them a contractor because that is cheaper on paper.",
      "Get qualified advice on worker classification in your location, because the working arrangement may be employment even if both sides prefer the contractor label.",
      "Pay cash and keep no records.",
      "Let them hire helpers without telling you.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 9,
  },
  {
    id: "pro-sc-04",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "On night three of a new office contract, the crew cannot enter because the alarm code in the startup notes is wrong. The site contact does not answer. What should the crew lead do?",
    choices: [
      "Force a door or ask a neighboring tenant to let them in.",
      "Follow the access-failure procedure: do not force entry, document the attempt, keep trying the agreed contacts, and notify the owner or supervisor.",
      "Skip the visit and send the monthly invoice as usual with no note.",
      "Wait in the parking lot until morning and start then, blocking staff arrival.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 14,
  },
  {
    id: "pro-sc-05",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "Your estimate shows monthly cost of $7,200. A competitor rumor says the incumbent charges $6,400. Your walkthrough supports your hours. The buyer asks you to 'just match.' What should you do?",
    choices: [
      "Match $6,400 and cut crew time below the estimate.",
      "Keep a price that covers your estimated cost and required margin, or no-bid if the buyer will only accept a price below your floor.",
      "Match the rumor and remove insurance from the job cost.",
      "Submit two different prices and see which one is opened.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 12,
  },
  {
    id: "pro-sc-06",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "A solicitation requires three references from sites of similar size. You have two relevant sites and several residential clients. What should you submit?",
    choices: [
      "Invent a third commercial site.",
      "List only real references you are allowed to use, and if you cannot meet a mandatory requirement, ask the buyer or no-bid rather than fabricate.",
      "List residential clients as commercial towers.",
      "Leave the reference section blank and hope it is optional.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 13,
  },
  {
    id: "pro-sc-07",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "A monthly contract pays on day 30. Payroll is weekly. Supplies are bought at the start of the month. The account has little reserve. The client has paid late twice. What is the most useful management response?",
    choices: [
      "Ignore the timing because the contract is profitable on paper.",
      "Forecast cash week by week, tighten collection follow-up, and decide whether you need a reserve, a deposit, or a pause on new delayed-pay work.",
      "Delay crew wages until the client pays.",
      "Stop buying liners and soap without telling the client.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 15,
  },
  {
    id: "pro-sc-08",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "The client adds a 2,000 sq ft suite to a contracted floor and asks the crew to 'just include it' starting tonight. The signed scope lists the original rooms only. What should the supervisor do?",
    choices: [
      "Add the suite immediately and absorb the labor.",
      "Tell the crew not to expand the scope until a written change covering area, frequency, start date, and price is agreed.",
      "Clean the suite and surprise-bill a large amount at month end.",
      "Refuse all future communication with the client.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 10,
  },
  {
    id: "pro-sc-09",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "Inspection finds the same missed detail in a conference room for three visits. The cleaner says the route sheet does not list that room. What should leadership fix?",
    choices: [
      "Blame the cleaner only and leave the route sheet unchanged.",
      "Correct the route sheet and scope, retrain the task, and reinspect until the miss stops.",
      "Remove inspections so the miss is not recorded.",
      "Ask the client to stop using the room.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 14,
  },
  {
    id: "pro-sc-10",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "You now run four sites and still clean two of them yourself. Quotes are going unanswered for several days. What is the most useful operating change?",
    choices: [
      "Keep cleaning every site and answer quotes after midnight only.",
      "Assign coverage so sales follow-up and inspections have scheduled time, and stop adding sites until that capacity exists.",
      "Bid more work to force yourself to hire later.",
      "Turn off the phone during business hours.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 16,
  },

  // --- Professional written ---
  {
    id: "pro-wr-01",
    courseId: "professional",
    kind: "written",
    prompt:
      "Describe how you would run a commercial walkthrough for a recurring office clean. List the measurements and site conditions you would record, the questions you would ask the site contact, and how those notes would feed the labor estimate and the written scope.",
    marks: 10,
    moduleNumber: 10,
  },
  {
    id: "pro-wr-02",
    courseId: "professional",
    kind: "written",
    prompt:
      "A solicitation arrives for a medical office. Explain a bid or no-bid decision process. Include fit with your current services, mandatory requirements, insurance and staffing, time to prepare a compliant proposal, and the risk of underpricing. Do not claim government accreditation.",
    marks: 10,
    moduleNumber: 11,
  },
  {
    id: "pro-wr-03",
    courseId: "professional",
    kind: "written",
    prompt:
      "Show how you would estimate monthly labor for a five-night office clean. Explain cleanable area, production rate, restroom or detail allowances, crew size versus labor hours, wage, and payroll burden. Use a simple numeric example with clearly labeled assumptions.",
    marks: 10,
    moduleNumber: 12,
  },
  {
    id: "pro-wr-04",
    courseId: "professional",
    kind: "written",
    prompt:
      "Write a first-30-days startup plan for a newly awarded commercial site. Cover staffing, access, supplies, crew training on the scope, inspection cadence, client communication, and how you would handle a missed task in week one.",
    marks: 10,
    moduleNumber: 14,
  },
  {
    id: "pro-wr-05",
    courseId: "professional",
    kind: "written",
    prompt:
      "A monthly contract looks profitable but the company account is often low before the client pays. Explain the difference between margin and cash flow on this contract, what you would track each week, and two practical ways to reduce the cash gap without cutting required wages or safety supplies.",
    marks: 10,
    moduleNumber: 15,
  },
];

export const EXAM_BANK: ExamBankItem[] = [...EXAM_BANK_WAVE1, ...EXAM_BANK_WAVE2].map((question) => ({
  ...question,
  explanation: question.explanation ?? EXAM_GUIDANCE[question.id]?.explanation,
  rubric: question.rubric ?? EXAM_GUIDANCE[question.id]?.rubric,
}));
