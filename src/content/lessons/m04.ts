import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m04-l01",
    moduleId: "m04",
    slug: "methods-and-products",
    title: "Methods and products that match the surface",
    minutes: 14,
    accessTier: "essentials",
    sortOrder: 1,
    body: `Cleaning quality starts with matching the method to the surface. A product that works on a sealed floor can damage stone, unfinished wood, or a specialty coating. This lesson is a working habit, not a chemistry course. Always read the label, follow dwell time, and keep products in labeled bottles.

## Start with soil, then surface
Ask what is on the surface: dust, grease, soap film, or mineral scale. Then ask what the surface is. The same gray film on a shower door and on a painted wall may need different tools. Dry soil usually comes off with vacuuming or dusting before any wet work. Wetting dust first turns it into mud and spreads it.

## Worked example
A small office kitchen has greasy cabinet fronts and a stainless sink. You use a degreaser rated for the cabinet finish, give it the labeled dwell time, wipe with a clean cloth, then rinse if the label requires it. The sink gets a non-abrasive pad. You do not use the degreaser on the floor unless the floor product list allows it. Time on site stays predictable because the method was chosen before you started.

## Common mistakes
Mixing products to "make them stronger" can create unsafe fumes. Using one cloth for restrooms and kitchens spreads contamination. Skipping dwell time and scrubbing harder wastes labor and can scratch finishes.

## Close
Write a one-page product list for the services you sell: surface, product, tool, and a caution. Update it when a client has a finish you have not cleaned before.`,
    assignment: "Create a product list for three surfaces you expect to clean. Note one product you will not use on each surface.",
    knowledgeCheck: [
      { prompt: "What should you usually do with dry dust before wet cleaning?", choices: ["Spray water first", "Remove it dry", "Mix two chemicals", "Skip it if the client is watching"], answer: 1 },
      { prompt: "Why read the product label?", choices: ["It replaces training", "It states use, dwell time, and cautions", "It sets your price", "It is optional for familiar brands"], answer: 1 },
    ],
  },
  {
    id: "m04-l02",
    moduleId: "m04",
    slug: "inspection-after-the-clean",
    title: "Inspect the work before you leave",
    minutes: 12,
    accessTier: "essentials",
    sortOrder: 2,
    body: `An inspection is a short, repeatable check against the scope. It is not a second full clean. The point is to catch misses while you are still on site, when a two-minute fix is cheaper than a complaint the next morning.

## Use the scope as the checklist
If the scope says kitchen, restroom, floors, and trash, those are the inspection stations. Look at edges, behind doors, and high-touch points. In a home, ask whether the client wants a walkthrough. In a commercial site, follow the contact's inspection method.

## Worked example
You finish a two-hour apartment clean. The checklist shows the stovetop done, but the range hood filter was in scope and still greasy. You clean it before leaving and note the extra eight minutes. Next time you put the filter on the task list instead of discovering it at the end.

## Common mistakes
Inspecting only the rooms that look finished. Leaving lights on or alarms unset when the scope included close-up. Promising "hotel perfect" when the scope was a maintenance clean.

## Close
Add a five-minute inspection block to every job. Record misses for two weeks and turn the repeats into checklist lines.`,
    assignment: "Write an inspection list for your main service with at least eight check points.",
    knowledgeCheck: [
      { prompt: "What should an inspection follow?", choices: ["Whatever looks shiny", "The agreed scope", "The client's mood only", "A competitor's checklist"], answer: 1 },
      { prompt: "When is the cheapest time to fix a missed task?", choices: ["After the invoice", "While still on site", "Next month", "Never, if the client did not notice"], answer: 1 },
    ],
  },
  {
    id: "m04-l03",
    moduleId: "m04",
    slug: "specialty-jobs-without-shortcuts",
    title: "Specialty jobs without shortcuts",
    minutes: 13,
    accessTier: "essentials",
    sortOrder: 3,
    body: `Specialty work — move-out, post-construction dust, heavy grease, or a first clean after neglect — takes longer and carries more risk. The shortcut is to quote it like a maintenance clean. The professional move is to inspect, price the extra labor, and decline work you cannot do safely.

## Price the condition, not the label
Two "deep cleans" can be completely different. One is a tidy home that wants inside the oven. The other has months of buildup. Walk the space or review detailed photos. Add hours for detail work and for haul-away if trash is part of the job.

## Worked example
A move-out is listed as 900 square feet. The cabinets are sticky, the oven is heavy, and the client wants the job tomorrow. You estimate six labor hours instead of the three a maintenance clean would take, add oven and cabinet detail, and say you cannot promise same-day if the soil is worse than the photos. The price follows the hours.

## Safety and limits
Do not take on mold remediation, biohazard, or chemical work outside your training. Refer those jobs. Wear the protection the product label requires.

## Close
Create a specialty intake list: photos, access, utilities on or off, parking, and a minimum price that reflects detail time.`,
    assignment: "Write intake questions for one specialty service you might offer, and one type of job you will refer out.",
    knowledgeCheck: [
      { prompt: "Why not price every deep clean like a maintenance visit?", choices: ["Clients prefer higher prices", "Soil and detail time vary widely", "Deep cleans need no inspection", "Square footage never matters"], answer: 1 },
      { prompt: "What should you do with work outside your training?", choices: ["Learn on the client's property", "Refer it", "Use a stronger unlabelled mix", "Skip safety gear to save time"], answer: 1 },
    ],
  },
];
