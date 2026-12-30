import type { ExamBankItem } from "./types";

export const EXAM_BANK_WAVE2: ExamBankItem[] = [
  // --- Essentials MCQ (modules 1-8) ---
  {
    id: "ess-mcq-31",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A useful first niche statement should answer which set of questions?",
    choices: [
      "Which competitor to copy, which ads to buy, and which van to lease.",
      "How to offer every service in the county so no inquiry is declined.",
      "Who you serve, what a standard job includes, where you will travel, and what you will decline for now.",
      "Which government certificate the niche automatically provides.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 1,
    explanation:
      "A niche is a starting lane: who you serve, what a standard job includes, the travel area, and the work you will decline. That statement keeps quoting and quality repeatable.",
  },
  {
    id: "ess-mcq-32",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A general residential cleaner is asked to remediate visible mold after a leak. What is the sound first decision?",
    choices: [
      "Treat mold remediation as outside a standard niche unless you are specifically trained and equipped, and refer the job or get qualified help.",
      "Accept it as ordinary dusting because the rooms are in a home.",
      "Mix unlabeled chemicals to make a stronger treatment.",
      "Promise the home will be certified mold-free after one visit.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 1,
    explanation:
      "Mold remediation can require training, equipment, and insurance a general cleaner should not assume they have. Declining or referring that work protects the client and the business.",
  },
  {
    id: "ess-mcq-33",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You can work only weekday mornings. Which niche fit is the most practical?",
    choices: [
      "After-hours offices that open for cleaning only after 6 p.m.",
      "Overnight event cleanup with no set hours.",
      "Any job a caller names, regardless of when the building is available.",
      "Occupied-home cleans that can be booked inside the hours you actually have.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 1,
    explanation:
      "A niche has to fit the hours you can work. Daytime home cleans match a morning calendar; evening offices would miss the available window.",
  },
  {
    id: "ess-mcq-34",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Why should keys and alarm codes be treated as part of commercial cleaning service?",
    choices: [
      "Because commercial clients never care who enters the building.",
      "Because lost access can stop the job even when cleaning skill is fine, and a lost key can cost more than a week of profit.",
      "Because alarm codes should be posted in public reviews for convenience.",
      "Because residential homes never involve trust or access.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 1,
    explanation:
      "Commercial work often happens after hours, so entry is part of delivering the service. Access failures and lost keys are operating risks, not side details.",
  },
  {
    id: "ess-mcq-35",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A small office asks you to sign a long service agreement before the first night. What should you do?",
    choices: [
      "Sign immediately so the recurring work is not lost.",
      "Replace the agreement with a verbal promise and start that night.",
      "Read it, and have a lawyer review scope, insurance, and termination language before you sign if the paper is longer than a simple scope you fully understand.",
      "Assume every clause is standard because the office is small.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 1,
    explanation:
      "Steady commercial work is useful, but an unclear agreement is still a risk. A lawyer should review a long contract before signature. This is operating caution, not a legal conclusion about any clause.",
  },
  {
    id: "ess-mcq-36",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Why should a startup budget include a slow-month job count?",
    choices: [
      "A plan that works only when the calendar is full is not a reliable plan.",
      "Slow months are illegal and must be reported to the city.",
      "Variable costs disappear when fewer jobs are booked.",
      "Insurers require a slow-month forecast before they will quote.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 1,
    explanation:
      "The slow-month line shows whether opening costs, fixed costs, and owner pay can be carried when bookings are thin. A full-calendar hope is not a budget.",
  },
  {
    id: "ess-mcq-37",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Why should registration and tax questions go to a lawyer or accountant rather than a generic national checklist?",
    choices: [
      "Because every U.S. city uses the same cleaning-business license.",
      "Because structure, tax, and local rules depend on your facts and where you operate.",
      "Because a course certificate replaces local filings.",
      "Because accountants issue cleaning skill certifications.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 2,
    explanation:
      "Setup answers depend on city, county, state, and how you operate. A professional can apply those facts; a generic checklist cannot. This course does not issue a license.",
  },
  {
    id: "ess-mcq-38",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Which statement about forming an LLC is accurate for a new cleaning business?",
    choices: [
      "An LLC automatically finishes every tax and local registration step.",
      "An LLC is a government cleaning certification.",
      "Home cleaners never need to ask about structure or tax accounts.",
      "An LLC is one possible structure; tax treatment and local filings still need confirmation for your facts.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 2,
    explanation:
      "An LLC is one possible legal structure, not a complete setup plan. Liability, taxes, and local filings still need advice that fits the owner’s facts and location.",
  },
  {
    id: "ess-mcq-39",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You deposit $400 of your own money to open the business account. How should that deposit be treated in the records?",
    choices: [
      "As an owner contribution, separate from client revenue, so the bank balance is not mistaken for operating profit.",
      "As taxable sales, because every deposit is a cleaning invoice.",
      "As a supply expense.",
      "As proof that taxes are already paid.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 2,
    explanation:
      "Owner money used to open the business is not client revenue. Recording it separately keeps the operating result visible.",
  },
  {
    id: "ess-mcq-40",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What does it mean to reconcile the business bank account?",
    choices: [
      "To spend the remaining balance before month end.",
      "To delete small costs so the log looks simpler.",
      "To match your income-and-cost record to the bank statement so missing payments and duplicate charges show up.",
      "To move the tax set-aside into personal spending.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 2,
    explanation:
      "Reconciling compares the books with the bank statement. Differences should be found before the balance is treated as spendable.",
  },
  {
    id: "ess-mcq-41",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "When should a client see your scope, cancellation, and payment policies?",
    choices: [
      "Only after a complaint has already started.",
      "Before the first visit, in the quote or a welcome note.",
      "Only if a lawyer requests them.",
      "After the tenth visit, once trust is fully established.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 2,
    explanation:
      "Policies work when the client can read them before booking. Sharing them later turns a written rule into a surprise.",
  },
  {
    id: "ess-mcq-42",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Which safety-stop rule belongs in a simple written policy?",
    choices: [
      "The cleaner must finish every job, even if an animal is aggressive.",
      "Hazardous waste should be handled with whatever product is under the sink.",
      "Unsafe conditions are the client’s problem and should not be written down.",
      "You may stop a job when conditions are unsafe, such as an aggressive animal or a request to handle hazardous waste, and the client should know that rule in advance.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 2,
    explanation:
      "A written safety-stop rule makes leaving an unsafe situation expected rather than a surprise. Hazardous work outside training should not be improvised.",
  },
  {
    id: "ess-mcq-43",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You can sell 70 billable hours in a month, but you divide monthly costs by 120 hoped-for hours. What happens to the cost floor?",
    choices: [
      "The floor looks lower than the business can actually support.",
      "The floor automatically rises because more hours were assumed.",
      "Travel time can then be ignored.",
      "The floor becomes a government-set rate.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 3,
    explanation:
      "Dividing fixed needs by too many hours understates the hourly floor. Use hours you can actually sell, not hoped-for hours.",
  },
  {
    id: "ess-mcq-44",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A nearby standard visit has a $160 floor. The same scope 40 minutes farther away takes extra unpaid travel. What should the quote do?",
    choices: [
      "Keep $160, because travel is never part of price.",
      "Drop the price so the farther client will book.",
      "Add the extra travel time to the hours, or add a travel charge explained in advance.",
      "Quote after arrival so the client cannot compare.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 3,
    explanation:
      "Travel is part of job cost. A floor built for a nearby visit can be too low once extra driving time is real.",
  },
  {
    id: "ess-mcq-45",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "When is a flat price most reliable for recurring residential work?",
    choices: [
      "When the scope is unwritten and the client may add tasks at the door.",
      "When the visit is repeat work you understand, the scope is written, and the flat price still clears hours times your floor.",
      "When you want to hide that the job regularly runs long.",
      "When square footage from a listing is the only fact you have.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 3,
    explanation:
      "Flat pricing gives one total for a defined scope. It depends on a written list and on checking the price against actual hours and the cost floor.",
  },
  {
    id: "ess-mcq-46",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A square-foot draft for a small office comes out just under your cost floor. What should you do with that draft?",
    choices: [
      "Send it as the final price because square footage is a legal standard.",
      "Publish it as a citywide rate.",
      "Ignore restrooms and floor type so the draft stays simple.",
      "Treat it as a starting estimate, convert it back to hours and the floor, and adjust after seeing the site.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 3,
    explanation:
      "Square-foot pricing can start a commercial conversation, but restrooms, floors, clutter, and access change the hours. Convert every method back to the floor before quoting.",
  },
  {
    id: "ess-mcq-47",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Your standard visit is $180 and clears a $165 floor. A client says they only have $120 for that full list. What is the sound response?",
    choices: [
      "Offer a smaller real package that still clears the floor, or decline the full list at $120.",
      "Cut the full visit to $120 and do the same work.",
      "Agree now and add surprise fees after the visit.",
      "Claim a government rate requires the client to pay more.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 3,
    explanation:
      "Discounting the full scope below the floor trains underpricing. A smaller package with a real time estimate can meet a tighter budget without giving away the full list.",
  },
  {
    id: "ess-mcq-48",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A recurring package is truly faster than a one-time visit. Which pricing habit still applies?",
    choices: [
      "Any membership discount is allowed, even below the floor.",
      "Frequency erases supply and travel costs.",
      "A modest difference versus a one-time visit is reasonable only if the recurring work is more predictable and the price still clears the floor.",
      "Recurring clients should never see a written scope.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 3,
    explanation:
      "Frequency can justify a clearer schedule and sometimes a modest price difference. It does not erase costs or authorize a price under the floor.",
  },
  {
    id: "ess-mcq-49",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What should you usually do with dry dust before wet cleaning?",
    choices: [
      "Spray water first so the dust becomes easier to see.",
      "Remove it dry by vacuuming or dusting, because wetting dust first turns it into mud and spreads it.",
      "Mix two chemicals on the dusty surface.",
      "Skip dusting if the client is watching.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 4,
    explanation:
      "Dry soil usually comes off with vacuuming or dusting before wet work. Wetting dust first spreads it and makes the job slower.",
  },
  {
    id: "ess-mcq-50",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A degreaser label says to leave the product on the surface for the stated dwell time. Why follow that instruction?",
    choices: [
      "Dwell time is optional marketing text.",
      "Skipping dwell time and scrubbing harder is always faster and safer.",
      "Dwell time applies only on commercial sites.",
      "The labeled dwell time is part of the intended method; skipping it wastes labor and can lead to harder scrubbing that scratches finishes.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 4,
    explanation:
      "The label states use, dwell time, and cautions. Giving the product the stated time is more effective than immediately scrubbing harder.",
  },
  {
    id: "ess-mcq-51",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A cleaner wants to mix two bathroom products “to make them stronger.” What is the correct practice?",
    choices: [
      "Do not mix products unless a label specifically directs that combination; mixing can create unsafe fumes.",
      "Mix them in an unlabeled bottle so the client cannot see the brands.",
      "Mix them only in kitchens, never in restrooms.",
      "Mix them if the client asks, regardless of the labels.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 4,
    explanation:
      "Combining products to increase strength can create unsafe fumes. Use each product as its label directs.",
  },
  {
    id: "ess-mcq-52",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "When is the cheapest time to fix a missed task found on inspection?",
    choices: [
      "After the invoice has been paid.",
      "On the next monthly visit.",
      "While you are still on site, when a short correction is cheaper than a complaint the next morning.",
      "Never, if the client did not notice before you left.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 4,
    explanation:
      "Inspection is a short check against the scope so misses can be fixed before you leave. Waiting turns a two-minute fix into a callback.",
  },
  {
    id: "ess-mcq-53",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Two jobs are both called “deep cleans.” Why should they not automatically share one price?",
    choices: [
      "Because clients always prefer the higher of two prices.",
      "Because soil, detail time, and access can differ widely, so the condition should be inspected and priced, not the label.",
      "Because deep cleans never need a walkthrough.",
      "Because square footage never matters on specialty jobs.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 4,
    explanation:
      "Specialty work varies with buildup and detail. Walk the space or review detailed photos, then price the extra labor instead of quoting a maintenance visit.",
  },
  {
    id: "ess-mcq-54",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A move-out client also asks you to handle unknown chemical drums left in the garage. What should you do?",
    choices: [
      "Pour the contents into household trash bags to finish the move-out.",
      "Learn a disposal method from a video while on site.",
      "Mix the drum contents with your all-purpose cleaner.",
      "Decline that part of the job and refer chemical or hazardous work that is outside your training.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 4,
    explanation:
      "Unknown chemicals are outside ordinary move-out cleaning. Refer work you cannot do safely rather than inventing a method.",
  },
  {
    id: "ess-mcq-55",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What is the main purpose of onboarding a new cleaning client?",
    choices: [
      "To confirm scope, access, expectations, and communication before the work starts.",
      "To sell as many add-ons as possible in the first five minutes.",
      "To replace a written price with a verbal estimate after you arrive.",
      "To skip a walkthrough so the first visit finishes faster.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 5,
    explanation:
      "Onboarding turns a yes into a known scope, a safe arrival, and a first visit that matches what was promised. Guessing about pets, alarms, and rooms wastes the first hour.",
  },
  {
    id: "ess-mcq-56",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You arrive for a first visit and find extra rooms and a greasy oven that were not in the quote. What should you do first?",
    choices: [
      "Clean everything you see and add the charges without asking.",
      "Leave, even if the listed rooms are ready.",
      "Tell the client what is different and get a yes before doing extra paid work.",
      "Post photos of the extra rooms online.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 5,
    explanation:
      "Surprises should be reported before extra work starts. Extra paid work without a yes is a common source of payment disputes.",
  },
  {
    id: "ess-mcq-57",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A client reports a cracked countertop and asks you to pay for a full replacement today. What is the sound first response?",
    choices: [
      "Admit legal fault in writing and send payment immediately.",
      "Gather facts, avoid guessing about legal fault, and contact your insurer or get professional review if the loss is serious.",
      "Ignore the message because the job was small.",
      "Offer to reclean the kitchen and treat the crack as a normal quality miss.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 5,
    explanation:
      "A damage report is different from a missed wipe-down. Document the facts, stay respectful, and involve the insurer or an attorney when the loss is serious. Do not invent a legal conclusion in the first text.",
  },
  {
    id: "ess-mcq-58",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "When is the best time to ask a satisfied client for a referral?",
    choices: [
      "During the first phone call, before any work is done.",
      "On a visit the client already complained about, to change the subject.",
      "Only after you have written a five-star review in the client’s name.",
      "After you have delivered work the client was glad to receive, with an easy way to share your contact.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 5,
    explanation:
      "Referrals are earned after a good visit. Asking before the client has seen finished work feels pushy, and fake reviews are dishonest.",
  },
  {
    id: "ess-mcq-59",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You need to raise a recurring client’s price because the visit now takes longer. What should you do?",
    choices: [
      "Give notice and a reason tied to time, supplies, or scope, rather than surprising the client on the invoice.",
      "Change the invoice total with no message.",
      "Quietly drop tasks so the old price still fits.",
      "Raise the price only for clients who do not leave reviews.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 5,
    explanation:
      "Clients leave when prices change without notice. A clear reason and advance notice keep the relationship and the scope honest.",
  },
  {
    id: "ess-mcq-60",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What should be true before you start launch-week outreach?",
    choices: [
      "You have a rented office and a paid ad campaign running.",
      "You have already posted that you are fully booked, even if the calendar is empty.",
      "You can describe your area and tasks, quote or book, and supply the first jobs.",
      "You have hired a crew so you can accept unlimited bookings.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 6,
    explanation:
      "Launch week fails if people ask how much and when, and you cannot answer. Ready means a stranger can hire you without inventing the business on the spot.",
  },
  {
    id: "ess-mcq-61",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "During launch week you can clean three homes well. Four more people ask for the same days. What is the better choice?",
    choices: [
      "Book all seven and shorten each visit.",
      "Book the three you can finish well and offer later dates or a waitlist for the rest.",
      "Tell every caller you are fully booked for the month, including the three you can do.",
      "Accept the extra jobs and skip completion notes.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 6,
    explanation:
      "Early proof comes from jobs you finish well. A capacity limit protects quality; later dates are better than rushed first visits.",
  },
  {
    id: "ess-mcq-62",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Which line is appropriate on a new public listing if insurance is still being confirmed with the agent?",
    choices: [
      "“Best cleaners in the state, licensed and bonded.”",
      "“Fully insured luxury service,” even if the policy is not bound.",
      "“Background-checked staff,” with no records to support it.",
      "A plain description of the service, area, core tasks, and how to request a quote, without claims you cannot yet support.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 6,
    explanation:
      "A listing should state facts a local client can use. Do not write licensed, insured, or background-checked unless those statements are true and you can show them.",
  },
  {
    id: "ess-mcq-63",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What should you do with a sample outreach message from a lesson or template?",
    choices: [
      "Rewrite it in your own words while keeping the facts accurate.",
      "Send it unchanged so every client hears official wording.",
      "Add fake urgency such as “only two spots left” when the calendar is open.",
      "Post it as a customer review.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 6,
    explanation:
      "A copied script often sounds like a stranger wearing your name. Rewrite it so it sounds like you, and keep the service, area, and ask accurate.",
  },
  {
    id: "ess-mcq-64",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A person you contacted says they are not interested. What should you do?",
    choices: [
      "Send a daily reminder until they ask for a quote.",
      "Message their neighbors and mention that the first person declined.",
      "Thank them and stop contacting them about the service.",
      "Reply with guilt so they feel bad about saying no.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 6,
    explanation:
      "A no is a complete answer. Outreach that ignores a no becomes pressure, which is a poor start to a service relationship.",
  },
  {
    id: "ess-mcq-65",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What should a stranger be able to learn quickly from a simple cleaning website?",
    choices: [
      "Your full life story and a custom app download.",
      "What you clean, where you work, what a typical visit includes, and how to request a quote.",
      "Only a slogan, with contact details hidden until they pay.",
      "A list of competitor prices copied from other sites.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 7,
    explanation:
      "A simple site earns its keep when a visitor can tell whether you serve their town and how to ask for a quote. Extra pages are optional.",
  },
  {
    id: "ess-mcq-66",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You want to show a photo of a finished kitchen on your site. What should you do first?",
    choices: [
      "Post it immediately, including mail and a family calendar, because the room looks clean.",
      "Use a stock photo of a large crew even if you work alone.",
      "Caption the photo with the client’s name and street address.",
      "Get permission to use the photo and remove private details such as mail, faces, or medications.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 7,
    explanation:
      "Client-home photos can reveal private details. Use photos you have the right to use, and do not imply a crew or van you do not have.",
  },
  {
    id: "ess-mcq-67",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Why should you read a local listing platform’s current rules before creating a profile?",
    choices: [
      "Rules for names, addresses, and service areas can affect whether the listing is allowed.",
      "Every cleaner must publish a home address, even if clients never visit.",
      "The platform requires paid ads before a free listing can appear.",
      "Reviews must be written by the business owner to look complete.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 7,
    explanation:
      "Service-area businesses can face different address rules than storefronts. Keyword-stuffed names and fake offices can get a listing edited or suspended.",
  },
  {
    id: "ess-mcq-68",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "A client leaves a public review about a missed room. What is the better response?",
    choices: [
      "Argue in the review thread and include details about the client’s home.",
      "Offer money to delete the review.",
      "Reply briefly, invite them to contact you, and handle the fix off the public thread.",
      "Ignore the review and create a second listing under a new name.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 7,
    explanation:
      "Public replies should stay short and calm. Move the complaint offline, then correct the work. Paying for review removal or posting private job details is not appropriate.",
  },
  {
    id: "ess-mcq-69",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Where should you avoid placing cleaning flyers unless you have confirmed it is allowed?",
    choices: [
      "A community board after the manager says yes.",
      "A residential mailbox, because mailboxes are generally reserved for mail handled by the postal service.",
      "A laundromat counter after you asked and were given permission.",
      "Your own website.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 7,
    explanation:
      "Ask permission before leaving flyers on private counters or boards. Putting unstamped circulars in mailboxes can create legal trouble; confirm local rules rather than guessing.",
  },
  {
    id: "ess-mcq-70",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What is the safest place to keep cleaning appointments?",
    choices: [
      "In memory, as long as the week is not too busy.",
      "Only in client text threads.",
      "On a public social post so clients can see when you are nearby.",
      "On one calendar that includes every visit, with time, place, and access notes.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 8,
    explanation:
      "If a job is not on the one calendar, it does not exist. Scattered texts are how double-booking starts.",
  },
  {
    id: "ess-mcq-71",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Why tell clients an arrival window, such as one hour, rather than a single minute you may miss?",
    choices: [
      "A window you can keep is more honest than a minute that travel or a long job will break, and a late notice should go out before the window ends.",
      "Clients prefer cleaners who never name a time.",
      "Windows are required only on commercial jobs.",
      "A window lets you skip the visit if traffic is heavy, with no message.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 8,
    explanation:
      "A schedule is a promise about time. An arrival window you can keep, plus a message if you will miss it, is more reliable than a precise minute you cannot hold.",
  },
  {
    id: "ess-mcq-72",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "What should a standard-visit checklist be based on?",
    choices: [
      "Every task a client might imagine, even if you do not sell it.",
      "A competitor’s list copied without changes.",
      "The scope you actually sell, plus a last walk-through.",
      "Only the rooms that look dirty when you arrive.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 8,
    explanation:
      "The checklist should match the sold scope so “done” is inspectable. Add-on lists stay separate so extras are not mixed into the standard visit by accident.",
  },
  {
    id: "ess-mcq-73",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "You are opening the last spare vacuum bag. What should the supply routine tell you to do?",
    choices: [
      "Wait until the bag fails in a client’s home.",
      "Buy more because you have reached the reorder point.",
      "Borrow a bag from the next client’s closet without asking.",
      "Skip vacuuming for the rest of the week.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 8,
    explanation:
      "A reorder point, such as buying more when one spare remains, prevents a mid-route store trip. Waiting for a failure stops the job.",
  },
  {
    id: "ess-mcq-74",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "When should a cleaning invoice usually be sent?",
    choices: [
      "Several weeks later, so payment feels optional.",
      "Only if the client asks.",
      "After adding tasks the client declined, to increase the total.",
      "The same day as the visit when you can, or on the cycle promised in the welcome note, with a numbered copy kept on file.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 8,
    explanation:
      "Prompt, numbered invoices turn finished work into a clear request for payment. Waiting weeks makes collection harder.",
  },
  {
    id: "ess-mcq-75",
    courseId: "essentials",
    kind: "mcq",
    prompt:
      "Sales tax on cleaning services is not the same in every state or city. What should you do before adding or skipping a tax line on invoices?",
    choices: [
      "Get professional review from a tax preparer or the state revenue office rather than guessing.",
      "Copy the tax line from a cleaner in another state.",
      "Always add a homemade percentage so the invoice looks official.",
      "Skip tax forever if the first client did not ask.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 8,
    explanation:
      "Tax treatment of cleaning services varies by place. Do not guess; confirm with a tax advisor or the revenue office. This is not a legal conclusion about any jurisdiction.",
  },

  // --- Essentials scenarios ---
  {
    id: "ess-sc-11",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "You wrote a niche of biweekly occupied-home cleans within 10 miles. A caller wants post-construction dust, evening office work, and a same-day start outside that radius. You have never done construction cleanup. What is the best response?",
    choices: [
      "Accept all three so the week looks full.",
      "Decline the work that sits outside the niche, skill, and travel you can deliver, and offer only a job that matches what you can do well.",
      "Accept construction dust and learn the method on the client’s property.",
      "Quote a low price and decide the scope after you arrive.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 1,
    explanation:
      "A niche includes what you will decline. Construction dust and a distant evening office are different work from the home route you planned, and accepting them on day one makes quality and quoting harder.",
  },
  {
    id: "ess-sc-12",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "Your floor is $52 per hour. A recurring two-bath home regularly takes 3 hours including travel, so the floor is $156. A client offers $130 if you “just keep the same list.” What should you do?",
    choices: [
      "Accept $130 and skip dusting to finish faster.",
      "Accept $130 because recurring work does not need a floor.",
      "Keep a price at or above the floor, or offer a smaller real scope whose hours still clear the floor.",
      "Agree to $130 and add a surprise fee on the third visit.",
    ],
    correctIndex: 2,
    marks: 5,
    moduleNumber: 3,
    explanation:
      "Three hours at a $52 floor is $156. Matching $130 for the same list underprices the work. A smaller package can be offered only if that smaller scope is real and still clears the floor.",
  },
  {
    id: "ess-sc-13",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "You finish a kitchen and start the hall bath. The only cloth left in the caddy was just used on greasy stovetop soil. The client is out. What should you do?",
    choices: [
      "Use the greasy cloth on the bath fixtures to save a trip to the car.",
      "Rinse the cloth in the bathroom sink and continue.",
      "Skip the bath and invoice the full visit.",
      "Stop and get a clean cloth, and keep kitchen and bath cloths separate so soil is not carried from one area to the other.",
    ],
    correctIndex: 3,
    marks: 5,
    moduleNumber: 4,
    explanation:
      "A cloth used on kitchen grease should not clean bath fixtures. Separate cloths and a restocked caddy are basic quality and contamination controls, even when the client is not watching.",
  },
  {
    id: "ess-sc-14",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "You have no ad budget. A neighbor offers to put your flyers in every mailbox on the street tonight. What is the best response?",
    choices: [
      "Decline the mailbox drop, explain that mailboxes are generally reserved for postal mail, and ask about allowed placements such as a community board with permission.",
      "Print extra flyers and fill the mailboxes because the neighbor offered.",
      "Put flyers only in mailboxes of people who have not hired you yet.",
      "Leave stacks on car windshields instead, without checking local rules.",
    ],
    correctIndex: 0,
    marks: 5,
    moduleNumber: 7,
    explanation:
      "Mailboxes are generally for postal mail, and unstamped circulars can create legal trouble. Use placements you have confirmed are allowed, and get professional review if the rules are unclear.",
  },
  {
    id: "ess-sc-15",
    courseId: "essentials",
    kind: "scenario",
    prompt:
      "Two clients text asking for Thursday at 10 a.m. Your calendar already has a 9 a.m. home that usually runs until 12, plus travel. You almost confirm both from memory. What should you do?",
    choices: [
      "Confirm both and shorten the first job.",
      "Check the one calendar, decline the overlapping time, and offer other open windows that fit travel and the rest of the route.",
      "Confirm the higher-paying client and ignore the other message.",
      "Post both addresses in a group chat and ask the clients to wait outside.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 8,
    explanation:
      "Confirm a visit only after the calendar shows the time is free and travel fits. Offering other open times keeps the promise you can actually keep.",
  },

  // --- Essentials written ---
  {
    id: "ess-wr-06",
    courseId: "essentials",
    kind: "written",
    prompt:
      "Write a four-line niche statement for a new cleaning business: who you serve, what a standard job includes, your travel radius, and at least three jobs you will decline for now. Then sketch one sample week that shows how many standard jobs fit in realistic available hours after travel and setup. Do not claim a license or certification.",
    marks: 10,
    moduleNumber: 1,
    rubric:
      "Award up to 10 marks. Full marks require: (1) who the business serves; (2) what a standard job includes; (3) a travel radius or named service area; (4) at least three declined jobs, such as biohazard, mold remediation, or work outside current skill; (5) a sample week with available hours, on-site time, travel or setup, and a job count that fits those hours; (6) no license or government certification claim. Deduct for “I clean everything,” a week that ignores travel, or declined work that is only a slogan. The hours and prices may be examples if they are labeled as such.",
    explanation:
      "A full-mark answer states a usable niche and shows that the chosen work fits a real week after travel and setup.",
  },
  {
    id: "ess-wr-07",
    courseId: "essentials",
    kind: "written",
    prompt:
      "Create three packages for a residential niche: a standard visit, a smaller or lighter option, and one add-on or deep-clean option. For each, give a task list, a time estimate, and a price, and show a cost-floor check. Then write two short replies: one that offers the smaller package, and one that declines work below the floor.",
    marks: 10,
    moduleNumber: 3,
    rubric:
      "Award up to 10 marks. Full marks require: (1) three named packages with inclusions; (2) a time estimate for each; (3) a price for each; (4) a floor check that compares price with hours and a stated floor rate or floor total; (5) a calm reply that offers the smaller package when the full list cannot meet the client’s budget; (6) a calm reply that declines the full list below the floor. Deduct for a cheap package that still includes the full job, prices with no times, or replies that apologize by cutting below the floor. Example numbers are acceptable if labeled.",
    explanation:
      "A full-mark answer builds packages that can be timed and floor-checked, then shows how to protect the floor without arguing.",
  },
  {
    id: "ess-wr-08",
    courseId: "essentials",
    kind: "written",
    prompt:
      "Draft a one-page welcome note for a new residential client. Include arrival window, how to reach you, what the client should do before you arrive, how entry works, included rooms and tasks, two items that are not included unless booked, and how you will confirm the job is done. Then list five questions you will ask before the first visit. If the note mentions keys, insurance, or contract terms, mark those lines for professional review.",
    marks: 10,
    moduleNumber: 5,
    rubric:
      "Award up to 10 marks. Full marks require: (1) arrival window and contact method; (2) client prep, such as dishes or pets if relevant; (3) entry method; (4) included rooms and tasks; (5) at least two exclusions unless booked; (6) a completion confirmation, such as a note or walkthrough; (7) five pre-visit questions covering access, pets, priorities, products, or parking; (8) a mark for professional review on keys, insurance, or contract-like terms if those appear. Deduct for a verbal “just do the usual” with no list, or for collecting alarm codes with no storage plan. Friends still need a scope.",
    explanation:
      "A full-mark welcome note lets the client describe what they bought and lets you repeat the job without guessing.",
  },
  {
    id: "ess-wr-09",
    courseId: "essentials",
    kind: "written",
    prompt:
      "Draft homepage text for a simple cleaning website and a matching local listing. Include business name, service type, service area, typical inclusions, one or two items not included unless booked, how to request a quote, and when you reply. Note whether you work at client homes rather than a storefront, and state that listing address rules will be followed. Mark insurance, licensing, privacy, photo permission, or review-policy questions for professional review. Do not invent credentials.",
    marks: 10,
    moduleNumber: 7,
    rubric:
      "Award up to 10 marks. Full marks require: (1) homepage text a stranger can use to learn service, area, inclusions, quote method, and reply timing; (2) at least one exclusion unless booked; (3) a listing with the real business name, area, hours you answer, and a short description; (4) a note that storefront versus service-area address rules will be checked on the platform; (5) flagged claims or permissions that need proof or review; (6) no invented license, insurance, award, or “best in the city” claim. Deduct for hidden contact details, stock-crew photos presented as your team, or keyword-stuffed names.",
    explanation:
      "A full-mark answer gives a stranger the facts needed to request a quote and keeps public claims limited to what can be supported.",
  },
  {
    id: "ess-wr-10",
    courseId: "essentials",
    kind: "written",
    prompt:
      "Describe your weekly operating rhythm. Include how jobs sit on one calendar, travel buffers, a standard-visit checklist, a supply restock habit, what an invoice must show, and the weekly review of next week’s visits, invoices, payments, supplies, client notes, and one fix. Mark sales tax, late fees, and unpaid-account steps for professional review.",
    marks: 10,
    moduleNumber: 8,
    rubric:
      "Award up to 10 marks. Full marks require: (1) one calendar with time, place, and access notes; (2) travel buffers and an arrival window; (3) a checklist based on the sold scope plus a last walk-through; (4) a restock or reorder habit; (5) invoice fields including client, date, tasks or package, amount, payment method, and due date; (6) a weekly review covering calendar, invoices, payments, supplies, notes, and one fix; (7) tax, late-fee, and collection steps marked for professional review rather than guessed. Deduct for a schedule kept only in texts, invoices that are only a total, or skipping records because the week felt busy.",
    explanation:
      "A full-mark answer shows a repeatable week in which schedule, quality, supplies, and money stay in the same picture.",
  },

  // --- Professional MCQ (modules 9-16) ---
  {
    id: "pro-mcq-31",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A cleaner signs a paper that says independent contractor, but you set the nightly route, require your chemicals, and inspect to your checklist. What should you do before relying on contractor status?",
    choices: [
      "Treat the signed paper as the final classification, because the worker agreed in writing.",
      "Pay a slightly higher hourly rate so the label no longer matters.",
      "Issue a 1099 and skip time records.",
      "Have a qualified employment attorney or tax professional review the actual working arrangement.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 9,
    explanation:
      "Classification depends on how the work actually operates, not on the title in a contract. Get qualified review before treating the person as a contractor.",
  },
  {
    id: "pro-mcq-32",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Why is working alone after hours not proof that a cleaner is an independent contractor?",
    choices: [
      "Isolation is not independence if you assign the site, set the hours, require your checklist, and control the price.",
      "Anyone who drives a personal car is automatically a contractor.",
      "After-hours work is never employment.",
      "A 1099 form decides the question in every state.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 9,
    explanation:
      "Cleaning work is easy to misread because the person is often alone. Control over the route, tools, standard, and price still matters, and local tests need professional review.",
  },
  {
    id: "pro-mcq-33",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A cleaner is paid $20 per hour. In this example, employer burden is 15%. What is the loaded hourly labor cost?",
    choices: ["$20.00", "$21.50", "$23.00", "$35.00"],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 9,
    explanation:
      "Loaded cost is wage times one plus the burden percent: $20 × 1.15 = $23.00. The wage alone understates labor cost. Confirm a live burden rate with payroll or an accountant.",
  },
  {
    id: "pro-mcq-34",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "When should keys and alarm codes be issued to a new cleaner?",
    choices: [
      "On the first phone screen, to save time.",
      "After required paperwork for the reviewed classification is complete, with a record of which keys were issued.",
      "Whenever a regular cleaner calls out, even if the new person is uncleared.",
      "By leaving codes in a shared crew chat.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 9,
    explanation:
      "Keys and codes are client-site access. Issue them only after paperwork is complete, and record what was issued.",
  },
  {
    id: "pro-mcq-35",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A client contract requires a background check before anyone enters the building. A new hire is not cleared, and a regular cleaner called out. What is the sound decision?",
    choices: [
      "Send the new hire for one night, because the client will not notice.",
      "Skip the check if the interview felt trustworthy.",
      "Ask the new hire to borrow a cleared coworker’s badge.",
      "Do not place the uncleared person on that site; cover the shift another lawful way.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 9,
    explanation:
      "If the site rules require clearance, an uncleared person should not enter, even for one night. Screening consent and adverse-action steps also need professional review in your jurisdiction.",
  },
  {
    id: "pro-mcq-36",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Why should a commercial bid avoid assuming a brand-new cleaner will hit a fully trained pace on the first night?",
    choices: [
      "New cleaners are not allowed to use checklists until month two.",
      "Commercial clients always pay a separate training invoice.",
      "Training, slower early production, and supervisor time are real labor costs that a day-one pace ignores.",
      "Production rates apply only to residential work.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 9,
    explanation:
      "A new cleaner needs paid training and a slower start. If the bid assumes a trained pace on night one, the contract consumes margin. Confirm wage-and-hour treatment of required training with a professional.",
  },
  {
    id: "pro-mcq-37",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which line is closest to a usable commercial scope statement?",
    choices: [
      "Clean the office thoroughly and keep everyone happy.",
      "Vacuum carpeted offices and corridors each visit.",
      "Handle whatever comes up during the month.",
      "Provide janitorial services as needed.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 10,
    explanation:
      "A usable scope names the area, the task, and the frequency. Adjectives such as “thoroughly” cannot be inspected.",
  },
  {
    id: "pro-mcq-38",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Nightly tasks take 2.0 labor hours, four nights a week. Using 4.33 weeks in this example, about how many monthly hours are those nightly tasks?",
    choices: ["8.00", "17.32", "34.64", "52.00"],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 10,
    explanation:
      "Monthly nightly hours are 2.0 × 4 × 4.33 = 34.64. Twice-weekly or monthly periodic tasks would be added on their own lines.",
  },
  {
    id: "pro-mcq-39",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A client wants nightly cleaning and a daytime porter to restock restrooms while the building is occupied. How should the scope treat that request?",
    choices: [
      "Hide porter hours inside the night rate so the proposal stays short.",
      "Treat porter work as the same job as night cleaning, measured only in square feet.",
      "Promise porter coverage verbally and leave it off the written scope.",
      "Write night cleaning and day porter work as separate scope sections, because porter work is measured in staffed hours.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 10,
    explanation:
      "Day porter work happens while the building is occupied and is measured in staffed hours. Mixing it into a night square-foot rate hides the labor.",
  },
  {
    id: "pro-mcq-40",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Why is a gross square-foot figure from a floor plan not enough to price a commercial clean?",
    choices: [
      "Gross area can include space you will not clean, and hours also depend on fixtures, soil, and layout.",
      "Commercial clients never know their square footage.",
      "Walkthroughs are only required for government buildings.",
      "Production rates ignore floor type and restrooms.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 10,
    explanation:
      "Cleanable area is the floor and fixtures the scope covers. Gross area, fixture count, and soil change the hours.",
  },
  {
    id: "pro-mcq-41",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "You finish a commercial walkthrough and the manager asks for a price in the parking lot. What should you do?",
    choices: [
      "Name a monthly number immediately so the lead is not lost.",
      "Match whatever the previous cleaner charged, without seeing invoices.",
      "Do not promise a price yet; convert the notes into hours, then add labor cost, supplies, overhead, and margin.",
      "Quote only from the gross square footage on the lease.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 10,
    explanation:
      "The walkthrough feeds the estimate. It does not replace labor cost, supplies, overhead, and margin.",
  },
  {
    id: "pro-mcq-42",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What should a cleaning-business owner do with a service-agreement draft before using it with a client?",
    choices: [
      "Send it immediately, because a lesson checklist is legal approval.",
      "Have a licensed attorney in the relevant jurisdiction review the draft.",
      "Copy a competitor contract and change the company name.",
      "Skip a written agreement if the monthly fee is under a homemade threshold.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 10,
    explanation:
      "A draft is a working document, not a finished contract. Laws on liability, renewal, and related clauses differ by place, so an attorney should review the agreement before use.",
  },
  {
    id: "pro-mcq-43",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which statement about SAM.gov is accurate for someone pursuing federal cleaning opportunities?",
    choices: [
      "SAM.gov registration is a paid government service, and a course certificate replaces registration.",
      "A third party must register the business, because the government site cannot be used directly.",
      "Buying a training course automatically registers the business and awards federal work.",
      "SAM.gov is a government website used directly, and entity registration is free. A course certificate is a training record, not a license or an award.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 11,
    explanation:
      "Official SAM.gov entity registration is free and done on the government site. Paid look-alike offers and course certificates do not replace that registration or win work.",
  },
  {
    id: "pro-mcq-44",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "An amendment moves the offer due date later and adds two restrooms to the scope. What should the offeror do?",
    choices: [
      "Treat the latest amendment as controlling, revise hours and price for the added restrooms, and submit by the new due time.",
      "Ignore the amendment and submit to the original packet only.",
      "Skip a mandatory site visit because the due date moved.",
      "Send questions after the question deadline and assume the buyer must answer.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 11,
    explanation:
      "The latest amendment controls. A price built on the original restroom count is a price for the wrong job.",
  },
  {
    id: "pro-mcq-45",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What is the difference between a responsive offer and an attractive offer?",
    choices: [
      "An attractive price can replace a missing required form.",
      "Responsive means the lowest price, regardless of instructions.",
      "A responsive offer follows the instructions; an attractive price can still be rejected if a required signature, form, or site-visit attendance is missing.",
      "Buyers never reject incomplete packets if the cleaning plan is strong.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 11,
    explanation:
      "Buyers can set aside a non-responsive offer even when the price is good. Follow “shall” and “must” items, and ask in writing if a requirement is unclear.",
  },
  {
    id: "pro-mcq-46",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A packet requires a liability limit your insurer cannot bind before the start date. What is the sound bid decision?",
    choices: [
      "Bid anyway and hope the buyer will not check certificates.",
      "Treat the unmet requirement as a no-bid unless the buyer amends it or coverage can be bound in time.",
      "Lower the cleaning price to offset the missing insurance.",
      "Submit a certificate from a different company.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 11,
    explanation:
      "If a mandatory insurance limit cannot be met by the start date, the offer is not ready. Hoping the buyer will overlook it is not a plan. Confirm coverage with the insurer.",
  },
  {
    id: "pro-mcq-47",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A buyer answers a scope question verbally during a site visit. The written question period is still open. What should you do?",
    choices: [
      "Treat the verbal answer as a contract change and lower the price immediately.",
      "Ignore the issue, because site visits are only introductions.",
      "Ask other offerors to confirm the verbal answer after the deadline.",
      "Submit the question in writing by the deadline and rely on the buyer’s written answer or amendment.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 11,
    explanation:
      "A hallway comment is not a reliable change to the scope. Written questions and posted answers are how the buyer speaks to every offeror.",
  },
  {
    id: "pro-mcq-48",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which solicitation question is written so a contracting officer can answer it?",
    choices: [
      "“Section C.3 lists 22,000 square feet. During the visit, rooms 110 and 112 were locked and described as vacant. Are those rooms included in the cleanable area for the base period?”",
      "“The building seems big. Can you tell us more?”",
      "“What price do we need to beat?”",
      "“Can you estimate the hours for us so we do not have to walk the restrooms?”",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 11,
    explanation:
      "A useful question cites the section, asks one issue, and does not reveal price or ask the buyer to do the estimating.",
  },
  {
    id: "pro-mcq-49",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Cleanable area is 9,000 sq ft. Production rate is 2,250 sq ft per labor hour. How many labor hours are needed per visit?",
    choices: ["2", "3", "4", "5"],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 12,
    explanation:
      "Labor hours per visit equal cleanable area divided by the production rate: 9,000 / 2,250 = 4. Adjust the rate if restrooms or detail work are heavier than the open floor.",
  },
  {
    id: "pro-mcq-50",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "A visit needs 8 labor hours. A crew of 4 works the whole time at the same production rate. What happens?",
    choices: [
      "Labor hours fall to 2, and you pay for 2 hours.",
      "Labor hours stay 8; visit duration becomes about 2 hours.",
      "Both labor hours and duration become 4.",
      "Crew size does not affect duration.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 12,
    explanation:
      "Crew size changes how long the visit lasts. It does not erase the hours of work, and all four people still have to be paid.",
  },
  {
    id: "pro-mcq-51",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Wage is $16 per hour. Burden in this example is 25%. What is the loaded hourly cost?",
    choices: ["$16.00", "$18.00", "$20.00", "$25.00"],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 12,
    explanation:
      "Loaded hourly cost = $16 × 1.25 = $20.00. Confirm the burden percentage with payroll or an accountant before using it in a live bid.",
  },
  {
    id: "pro-mcq-52",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Monthly cost is $3,600. You want a 20% margin on price. What monthly bid is required?",
    choices: ["$3,720", "$4,320", "$4,500", "$4,800"],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 12,
    explanation:
      "Price at a 20% margin = $3,600 / 0.80 = $4,500. A 20% markup would be $3,600 × 1.20 = $4,320, which is a different method.",
  },
  {
    id: "pro-mcq-53",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Why should restroom time often be estimated separately from open-floor production?",
    choices: [
      "Restrooms never take labor.",
      "Fixture count, soil, and detail work can make restroom hours much higher than a square-foot open-floor rate suggests.",
      "Square footage already includes every fixture.",
      "Restrooms are billed only if the client complains.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 12,
    explanation:
      "Open-area production rates miss heavy restroom and detail time. Separate those hours, then price labor from the total.",
  },
  {
    id: "pro-mcq-54",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Where should a payroll burden rate used in a live bid come from?",
    choices: [
      "A guessed national average copied from a forum.",
      "The production rate.",
      "A competitor’s advertisement.",
      "Your payroll or insurance figures, confirmed with a payroll provider or accountant.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 12,
    explanation:
      "Burden is the employer cost on top of wage. A live bid should use figures you can defend, not a copied average.",
  },
  {
    id: "pro-mcq-55",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What is the main job of a capability statement in a cleaning bid process?",
    choices: [
      "To replace the proposal and guarantee an award.",
      "To give a buyer a short, factual snapshot of who you are, what you can staff, and how to verify the basics.",
      "To list every task you hope to offer next year.",
      "To copy a competitor’s insurance language so the page looks complete.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 13,
    explanation:
      "A capability statement is a factual identity sheet. It does not replace the proposal or justify claims you cannot document.",
  },
  {
    id: "pro-mcq-56",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "You do not yet have a Unique Entity ID that a buyer sometimes asks to see. What should the capability statement do?",
    choices: [
      "Leave the line off rather than invent a placeholder that looks official.",
      "Create a number that resembles an official ID.",
      "Copy another company’s ID.",
      "State that a course certificate is the same as the ID.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 13,
    explanation:
      "A missing identifier is a gap you can close. A wrong or invented number is a credibility problem.",
  },
  {
    id: "pro-mcq-57",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "How should private jobs be treated when a buyer asks for past performance?",
    choices: [
      "Relabel residential work as government contracts.",
      "Omit all private work because only public contracts count.",
      "Document real site type, dates, scope, and results, and use client names only with permission.",
      "Ask a friend to sign a reference for a job that never happened.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 13,
    explanation:
      "Private work can support a proposal if it is documented honestly. Names and contact details need the client’s permission.",
  },
  {
    id: "pro-mcq-58",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What should guide how you package and deliver a cleaning proposal?",
    choices: [
      "The method that worked with a different buyer last year.",
      "A site contact’s suggestion that conflicts with the written notice.",
      "Whatever format is fastest.",
      "The instructions in the current notice, including any amendments.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 13,
    explanation:
      "Submission follows the current notice. A previous buyer’s looser habit, or an informal hallway instruction, does not rewrite the packet.",
  },
  {
    id: "pro-mcq-59",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which submission habit best protects a complete proposal?",
    choices: [
      "Upload at the last minute so the price stays confidential.",
      "Finish early, follow the stated format, submit with a time buffer, and save the receipt.",
      "Add extra brochures even when the notice forbids marketing material.",
      "Assume a late package will still be read if the writing is strong.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 13,
    explanation:
      "Portals stall and offices close. A buffer and a saved confirmation show that the offer arrived in the required way.",
  },
  {
    id: "pro-mcq-60",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What is the main purpose of the first 30 days on a new cleaning contract?",
    choices: [
      "To staff the site, learn access and scope, and show that the work matches what was sold.",
      "To celebrate the award and leave the crew to figure out the building alone.",
      "To add extra unpaid tasks so missed areas are overlooked.",
      "To wait until day 30 before visiting or speaking with anyone.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 14,
    explanation:
      "Award only means the work now has to be staffed and performed. The first month is a planned startup, not a victory lap.",
  },
  {
    id: "pro-mcq-61",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "During startup, the building and the written scope disagree about a locked storage room. What should you do?",
    choices: [
      "Quietly start cleaning the room and hope nobody notices.",
      "Skip the room and say nothing.",
      "Raise the mismatch in writing and wait for direction before changing the service.",
      "Promise that every extra task is included at no cost.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 14,
    explanation:
      "A scope mismatch should be raised in writing. Extra work done as a favor can become an unpaid expectation.",
  },
  {
    id: "pro-mcq-62",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "High dusting is a monthly task. A nightly inspection fails the site because vents are dusty on a night when high dusting is not due. What is wrong?",
    choices: [
      "Nothing; every inspection should fail dusty vents.",
      "Frequency is part of quality: do not fail a nightly inspection for a monthly task, and do not ignore vents when the monthly task is due.",
      "Inspections should ignore the scope and follow the inspector’s mood.",
      "Monthly tasks should be done every night to avoid complaints.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 14,
    explanation:
      "Inspection compares the building to the written scope and frequencies. A task done on the wrong night, or skipped when due, is the miss.",
  },
  {
    id: "pro-mcq-63",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "An occupant asks the night crew for extra daily vacuuming that is not in the scope. What should the crew do?",
    choices: [
      "Agree on the spot so the occupant is happy.",
      "Argue with the occupant in the lobby.",
      "Change the monthly price themselves.",
      "Be polite, write the request down, and pass it to the supervisor, who takes it to the named site contact.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 14,
    explanation:
      "Occupants should not become unofficial managers. The site contact decides whether the scope changes.",
  },
  {
    id: "pro-mcq-64",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "After a phone call that changes tonight’s access, what should the supervisor do?",
    choices: [
      "Rely on memory, because a written note looks unfriendly.",
      "Tell the crew to ask occupants if they are unsure.",
      "Send a short written note that restates what was discussed, what will be done, and by when.",
      "Wait until the monthly invoice to mention the change.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 14,
    explanation:
      "A short written follow-up prevents two people from remembering the same call differently. Everyday notes can stay simple; language that changes contract terms needs professional review.",
  },
  {
    id: "pro-mcq-65",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Why is a company-wide monthly profit figure not enough when you operate several cleaning sites?",
    choices: [
      "One profitable job can hide another job that loses money every service.",
      "Banks forbid job-level records.",
      "Job costing is required only after fifty employees.",
      "Supplies never affect whether a contract is worth keeping.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 15,
    explanation:
      "Job costing asks what each contract consumed and brought in. A company total can hide a site that should be repaired or exited.",
  },
  {
    id: "pro-mcq-66",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "How should owner hours on a contract site be treated in job costing?",
    choices: [
      "Ignore them, because the owner does not need a wage.",
      "Count them as profit.",
      "Move them into marketing expense so the site margin stays high.",
      "Assign a wage or replacement cost so the job does not look profitable only because the labor is invisible.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 15,
    explanation:
      "If the owner still cleans the site, the job should carry a wage for that time. Otherwise profit is overstated.",
  },
  {
    id: "pro-mcq-67",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Why can a profitable cleaning contract still create a cash crisis?",
    choices: [
      "Profit always arrives in the bank the same night the work is done.",
      "Payroll and supplies are often due before the client pays the invoice.",
      "Cash planning is only needed for residential work.",
      "Job costing replaces the need to watch the bank balance.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 15,
    explanation:
      "Profit is what remains after costs. Cash is what is in the account when payroll runs. The gap between those dates is a funding problem.",
  },
  {
    id: "pro-mcq-68",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What should you do before accepting a new contract with slow payment terms?",
    choices: [
      "Assume the client will pay faster than the terms because the work is important.",
      "Start the site and worry about payroll after the first invoice is late.",
      "Add the new cash gap to the gaps you already carry and compare the total with reserve and incoming cash.",
      "Take an owner draw from the first week of billed revenue before payroll is covered.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 15,
    explanation:
      "Winning work you cannot fund is a payroll emergency with a start date. Add the new gap to current gaps before accepting.",
  },
  {
    id: "pro-mcq-69",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What should come first when deciding whether to keep a difficult cleaning contract?",
    choices: [
      "A same-day decision based on the most recent complaint.",
      "Job-cost, cash, staffing, scope, and safety facts written down over more than a single bad night.",
      "A promise to stay no matter what the numbers show.",
      "An immediate stop of service without reading the notice rules.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 15,
    explanation:
      "Keep-or-exit decisions should rest on records, not on a bad Tuesday. If exit is considered, read the agreement’s notice rules and get professional review before sending notice.",
  },
  {
    id: "pro-mcq-70",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What does getting off the tools mean for a cleaning-company owner?",
    choices: [
      "Stopping all inspection so the crew can work without oversight.",
      "Keeping every site priced so that only unpaid owner labor can make a profit.",
      "Leaving on day one with no checklist, training, or follow-up.",
      "Spending fewer hours producing the cleaning and more hours making sure the company can produce it without the owner.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 16,
    explanation:
      "Getting off the tools shifts the owner from production toward training, inspection, and decisions. The standard should stay; the owner’s mop should not be the quality system.",
  },
  {
    id: "pro-mcq-71",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which habit pulls an owner back onto the tools after an attempt to delegate?",
    choices: [
      "Grabbing the machine and finishing the job personally every time a task is missed.",
      "Writing the route and checklist, then inspecting the result.",
      "Putting hiring and estimating on the calendar as appointments.",
      "Checking job cost before replacing unpaid owner labor with a wage.",
    ],
    correctIndex: 0,
    marks: 3,
    moduleNumber: 16,
    explanation:
      "Rescue cleaning teaches the crew that the standard is optional until the owner arrives. Inspection and coaching are the replacement for doing every task yourself.",
  },
  {
    id: "pro-mcq-72",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What are the core jobs of a cleaning supervisor?",
    choices: [
      "To clean faster than everyone else and skip inspection when the crew is trusted.",
      "To change prices and rewrite scopes when a client asks after hours.",
      "To plan the work, check the work, coach the people, and report facts.",
      "To text that everything is fine without walking the building.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 16,
    explanation:
      "Supervision plans, checks, coaches, and reports. It is not a title for the fastest cleaner, and it does not include changing contract price or scope.",
  },
  {
    id: "pro-mcq-73",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Why should an owner still visit sites after appointing a supervisor?",
    choices: [
      "To take the supervisor’s production hours and clean every night.",
      "To sample the work and compare the building with the supervisor’s inspection sheets.",
      "To avoid paying for any supervision time.",
      "To promise occupants extra daily tasks outside the scope.",
    ],
    correctIndex: 1,
    marks: 3,
    moduleNumber: 16,
    explanation:
      "Owners should inspect the inspectors. If sheets are always perfect and the client is unhappy, the inspection is not real.",
  },
  {
    id: "pro-mcq-74",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "What should a weekly pipeline review look at before new sales activity?",
    choices: [
      "Only the number of inquiries.",
      "A competitor’s prices, so every estimate can be undercut.",
      "Social media comments, because they replace walkthroughs.",
      "Capacity and cash, so the company does not sell work it cannot staff or fund.",
    ],
    correctIndex: 3,
    marks: 3,
    moduleNumber: 16,
    explanation:
      "Selling a site you cannot staff or fund is how quality and payroll fail together. Capacity and cash come before new pursuits.",
  },
  {
    id: "pro-mcq-75",
    courseId: "professional",
    kind: "mcq",
    prompt:
      "Which pipeline habit keeps follow-up from stalling?",
    choices: [
      "Leaving next actions blank so the owner can decide later.",
      "Treating every submitted bid as revenue already earned.",
      "Giving each line a specific next action, an owner, and a due date.",
      "Keeping separate private lists so nobody else sees lost work.",
    ],
    correctIndex: 2,
    marks: 3,
    moduleNumber: 16,
    explanation:
      "“Follow up” is not an action. A named next step, an owner, and a date keep the pipeline moving. A submitted bid is not won work.",
  },

  // --- Professional scenarios ---
  {
    id: "pro-sc-11",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "You need night coverage on two office accounts. A candidate will wear your shirt, use your cart, follow your checklist, work only the nights you assign, and may not send a substitute. They ask to be paid on a 1099 because a friend said that is cheaper. What should you do before agreeing?",
    choices: [
      "Agree, because the candidate requested contractor status.",
      "Write the working facts, price the work from the labor cost you can defend, and get qualified classification advice before treating the person as a contractor.",
      "Pay cash and keep no time records.",
      "Call them a contractor and still forbid other clients, without any review.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 9,
    explanation:
      "The facts describe control over schedule, tools, standard, and substitution. A cheaper label is not a lawful reason to skip classification review. Get qualified advice for your location.",
  },
  {
    id: "pro-sc-12",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "The solicitation lists six restrooms. On the walkthrough you count eight. Each extra restroom adds time your open-floor rate does not include. The question deadline is tomorrow. What should you do?",
    choices: [
      "Price six restrooms and hope the extra two are rarely used.",
      "Call a competitor and copy their restroom count.",
      "Submit a written question that cites the exhibit, revise hours if the buyer confirms eight, and do not treat a verbal hallway comment as the change.",
      "Skip the question and add the two restrooms after award with no price change.",
    ],
    correctIndex: 2,
    marks: 5,
    moduleNumber: 11,
    explanation:
      "A restroom discrepancy changes labor hours. Ask in writing before the deadline, then reprice from the buyer’s written answer or amendment.",
  },
  {
    id: "pro-sc-13",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "Your worksheet shows monthly cost of $5,400. You want a 20% margin, which prices the bid at $6,750. A buyer says the job “always goes for about $5,200.” Your walkthrough supports your hours. What should you do?",
    choices: [
      "Bid $5,200 and cut crew time below the estimate.",
      "Keep a price that covers estimated cost and the required margin, or no-bid if the buyer will only accept a price below your floor.",
      "Bid $5,200 and remove insurance from the job cost.",
      "Submit $6,750 on the form and $5,200 in a side email.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 12,
    explanation:
      "A rumor is not a production study. $5,400 / 0.80 = $6,750. Bidding below cost to match a rumor loses money every month.",
  },
  {
    id: "pro-sc-14",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "On night two of a new contract, inspection finds the second-floor restrooms untouched. The crew lead says those rooms were not on the printed route sheet, though they are in the signed scope. What should leadership do?",
    choices: [
      "Blame the cleaner only and leave the route sheet unchanged.",
      "Remove inspections so the miss is not recorded.",
      "Ask the client to stop using those restrooms.",
      "Correct the route sheet to match the signed scope, reclean the restrooms, retrain the task, and reinspect the next services.",
    ],
    correctIndex: 3,
    marks: 5,
    moduleNumber: 14,
    explanation:
      "A route sheet that omits scoped rooms is a document problem. Correct the sheet, restore the missed work, and reinspect until the miss stops.",
  },
  {
    id: "pro-sc-15",
    courseId: "professional",
    kind: "scenario",
    prompt:
      "A profitable office contract pays 45 days after invoice. Payroll is weekly. You are offered two more sites with the same delay. The reserve covers current payroll but not three delayed sites at once. What is the most useful decision?",
    choices: [
      "Accept both new sites because the margins look healthy on paper.",
      "Delay or decline the new starts unless the cash gap can be funded without putting current payroll at risk, and keep invoicing and collection follow-up on a schedule.",
      "Delay crew wages on the current site until the client pays.",
      "Take an owner draw from billed-but-uncollected revenue to celebrate the wins.",
    ],
    correctIndex: 1,
    marks: 5,
    moduleNumber: 15,
    explanation:
      "Healthy margins do not pay Friday payroll if cash is still in the client’s queue. Add the new gaps to the reserve before accepting delayed-pay growth. Do not delay required wages.",
  },

  // --- Professional written ---
  {
    id: "pro-wr-06",
    courseId: "professional",
    kind: "written",
    prompt:
      "Write a classification fact sheet for a helper who would clean two office accounts, three nights a week, using your supplies and checklist. List at least eight facts an advisor would need, including who sets the schedule, who supplies tools, whether the helper may send a substitute, and how the helper would be paid. Then outline vetting steps before keys are issued. End by stating that you will obtain professional review before treating the helper as a contractor. Do not present a legal conclusion.",
    marks: 10,
    moduleNumber: 9,
    rubric:
      "Award up to 10 marks. Full marks require: (1) at least eight classification facts, including schedule control, tools and chemicals, substitution, pay method, inspection, uniform or brand, and whether the work is a regular part of the cleaning business; (2) a note that a contract title or 1099 does not decide classification; (3) vetting steps such as a written role, job-related interview, references, consent before any required check, and keys only after paperwork; (4) a statement that qualified employment or tax advice will be obtained before contractor treatment; (5) no claim that the sheet is a legal determination. Deduct for concluding “they are definitely a contractor” from the label alone, or for issuing keys before screening. Screening language should be marked for jurisdictional review.",
    explanation:
      "A full-mark answer describes the working facts an advisor needs and refuses to treat a label as a classification decision.",
  },
  {
    id: "pro-wr-07",
    courseId: "professional",
    kind: "written",
    prompt:
      "A solicitation arrives for nightly cleaning of a community center. Explain a bid or no-bid process. Include scope fit, staffing hours, travel, insurance and bonding, licenses if named, payment terms, evaluation method, preparation time, and the risk of underpricing. State that completing a course does not guarantee an award or create a government license.",
    marks: 10,
    moduleNumber: 11,
    rubric:
      "Award up to 10 marks. Full marks require: (1) whether the written scope matches services you can perform; (2) labor hours versus crew and service window; (3) travel and route fit; (4) insurance, bonding, license, or security requirements that must be met by the start date; (5) whether payment timing is survivable; (6) how the buyer will choose, such as lowest price or best value; (7) whether there is time to walk the site and submit a compliant offer; (8) underpricing risk if the price cannot cover cost and margin; (9) a written bid or no-bid reason; (10) no accreditation or award guarantee. Deduct for bidding only because revenue looks attractive, or for treating a missed mandatory visit as optional.",
    explanation:
      "A full-mark answer uses evidence to bid or no-bid and does not treat a course certificate as a license or an award.",
  },
  {
    id: "pro-wr-08",
    courseId: "professional",
    kind: "written",
    prompt:
      "Describe how you would prepare and submit a commercial cleaning proposal exactly as a notice requires. Cover reading the packet, a submission checklist, format and deadline, amendment acknowledgments, consistency between staffing and price, saving the receipt, and which pages you would send for professional review before signing. Do not invent past performance or registration numbers.",
    marks: 10,
    moduleNumber: 13,
    rubric:
      "Award up to 10 marks. Full marks require: (1) reading the whole notice, including due time, time zone, delivery method, forms, and evaluation factors; (2) a checklist built from the notice, not from memory; (3) following file type, page, signature, and delivery rules; (4) acknowledging amendments and repricing if the scope changed; (5) staffing plan and price that agree; (6) a time buffer and a saved confirmation; (7) no invented references, clients, or IDs; (8) certifications or contract clauses marked for professional review before signature. Deduct for submitting a brochure instead of required forms, or for relying on a site contact’s informal delivery instruction that conflicts with the notice.",
    explanation:
      "A full-mark answer treats submission as part of the work: complete, on time, in the stated format, and consistent with the price.",
  },
  {
    id: "pro-wr-09",
    courseId: "professional",
    kind: "written",
    prompt:
      "A monthly contract looks profitable, but cash is often low before the client pays. Explain job costing for that site, the difference between margin and cash flow, what you would track each week, and how you would decide whether to keep, repair, or exit the contract. Include notice-period caution and professional review before any termination letter. Do not recommend delaying required wages.",
    marks: 10,
    moduleNumber: 15,
    rubric:
      "Award up to 10 marks. Full marks require: (1) job-cost items such as actual labor hours, burden, supplies, supervision or rework, and a wage for owner hours; (2) comparison of actual cost with the estimate and revenue; (3) a clear margin-versus-cash distinction tied to invoice and payroll timing; (4) weekly tracking of invoices, collections, payroll dates, and reserve; (5) keep, repair, or exit criteria using cost, cash, staffing, scope, and safety over more than one bad night; (6) reading notice and renewal dates before announcing an exit; (7) professional review of termination or demand language; (8) no plan to delay crew wages or cut safety supplies to close the cash gap. Deduct if profit and cash are treated as the same number.",
    explanation:
      "A full-mark answer uses job cost and cash timing to manage the contract, and treats exit as an operating and legal step that needs the agreement and professional review.",
  },
  {
    id: "pro-wr-10",
    courseId: "professional",
    kind: "written",
    prompt:
      "Write a 90-day plan to get off daily cleaning tools on one route without dropping the standard. Include a time audit, the first site or shift to hand off, checklist and training, inspection, supervisor limits, a job-cost check that the price can carry a replacement wage, and a weekly pipeline review that starts with capacity and cash. Do not assume quality will hold without a written standard and a check.",
    marks: 10,
    moduleNumber: 16,
    rubric:
      "Award up to 10 marks. Full marks require: (1) a time audit that separates production from inspection, selling, and admin; (2) one named route or shift to hand off first; (3) a written checklist, access steps, and training with observation; (4) an inspection cadence after handoff; (5) supervisor duties and limits, including no authority to change price or scope; (6) a job-cost check that replacement wage plus inspection time fits the price; (7) a weekly pipeline review that looks at capacity and cash before new work; (8) a dated 90-day target and a day-30 or day-60 review. Deduct for disappearing with no checklist, rescue-cleaning every miss, or selling new sites the crew cannot staff. Role or pay changes should be marked for employment-compliance review.",
    explanation:
      "A full-mark plan moves production off the owner only after the standard is written, trained, inspected, and priced to carry replacement labor.",
  },
];
