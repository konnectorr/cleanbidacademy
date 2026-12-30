import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m12-l01",
    moduleId: "m12",
    slug: "production-rates-and-labor-hours",
    title: "Production rates and labor hours",
    minutes: 15,
    accessTier: "professional",
    sortOrder: 1,
    body: `A production rate is how many cleanable square feet one trained person can complete in an hour for a defined task level. Labor hours are person-hours. Crew size changes how long the visit lasts. It does not erase the hours of work.

## Convert area to hours
Labor hours per visit = cleanable square feet / production rate. If 12,000 square feet is cleaned at 3,000 square feet per hour, the visit needs 4 labor hours. A crew of two can finish in about 2 hours if both work the whole time, and you still pay for 4 labor hours.

## Worked example
An office is 12,000 cleanable square feet. Nightly production is 3,000 square feet per hour. Visits are 20 per month. Labor hours per visit are 4. Monthly labor hours are 80. If the loaded labor cost is $22 per hour, monthly labor is $1,760 before supplies and overhead. Use the cleaning time estimator to check the arithmetic, then adjust the rate if restrooms or detail work are heavier than the open floor.

## Common mistakes
Using building square feet instead of cleanable area. Using a residential production rate on a cluttered office. Dividing hours by crew size and then forgetting to pay both people.

## Close
Keep a small log of actual hours on similar sites. Your own production rate is more useful than a number copied from a forum.`,
    assignment: "Estimate labor hours for one sample site using cleanable area and a production rate you can defend.",
    knowledgeCheck: [
      { prompt: "If area is 6,000 sq ft and the rate is 3,000 sq ft per hour, labor hours are:", choices: ["1", "2", "3", "6"], answer: 1 },
      { prompt: "A larger crew usually changes:", choices: ["Total labor hours to zero", "Visit duration", "The need to pay wages", "Cleanable area"], answer: 1 },
    ],
  },
  {
    id: "m12-l02",
    moduleId: "m12",
    slug: "payroll-burden-in-a-bid",
    title: "Payroll burden in a bid",
    minutes: 14,
    accessTier: "professional",
    sortOrder: 2,
    body: `Wage is what the worker sees. Burden is the employer cost on top of wage: payroll taxes, workers' compensation, and benefits you actually provide. A bid that uses wage alone understates labor.

## Loaded rate
Loaded hourly cost = wage × (1 + burden percent). If wage is $18 and burden is 22%, loaded cost is $21.96. Confirm the burden percentage with your payroll provider or accountant. Do not copy a national average into a live bid.

## Worked example
Four labor hours at $18 with 22% burden cost $87.84 per visit. Twenty visits cost $1,756.80 in labor. If you had used $18 with no burden, you would have understated monthly labor by about $316. That gap can erase a thin margin.

## Common mistakes
Treating burden as optional because the first jobs are owner-operated. Owner labor still has a cost if the business is to survive hiring later. Forgetting overtime rules that may apply.

## Close
Put wage, burden, and loaded rate on every commercial worksheet. Update them when insurance or payroll costs change.`,
    assignment: "Calculate a loaded hourly rate from a wage and a burden percentage you will verify with a professional.",
    knowledgeCheck: [
      { prompt: "Loaded cost includes:", choices: ["Wage only", "Wage plus employer burden", "Profit only", "The client's budget"], answer: 1 },
      { prompt: "Where should a burden rate come from?", choices: ["A guess", "Your payroll or insurance figures, confirmed professionally", "A competitor's ad", "The production rate"], answer: 1 },
    ],
  },
  {
    id: "m12-l03",
    moduleId: "m12",
    slug: "margin-versus-markup-on-a-bid",
    title: "Margin versus markup on a bid",
    minutes: 16,
    accessTier: "professional",
    sortOrder: 3,
    body: `Margin and markup answer different questions. Margin asks what share of the price is profit. Markup asks how much you added on top of cost. A 20% margin is not a 20% markup.

## The two formulas
If monthly cost is $2,000 and you want a 20% margin, price = 2,000 / (1 - 0.20) = $2,500. Profit is $500, and $500 / $2,500 = 20%. If you instead add a 20% markup, price = 2,000 × 1.20 = $2,400. Profit is $400, and margin is 400 / 2,400 = 16.7%.

## Worked example
Use the commercial bid calculator with monthly cost near $2,000. Switch the mode from margin to markup and keep the percentage at 20. The recommended bid changes. Write both the resulting margin and the resulting markup on the printed summary so a partner cannot misread the number.

## Break-even and annual value
Break-even is the monthly cost. Annual contract value is the monthly bid times 12, unless the solicitation uses a different term. Operating profit is bid minus cost.

## Close
Choose one pricing method, label it, and do not switch silently after the walkthrough. If the buyer requires a specific price form, map your worksheet to that form without hiding cost.`,
    assignment: "Price one sample monthly cost at both a 20% margin and a 20% markup. Write both prices and the resulting margin of the markup price.",
    knowledgeCheck: [
      { prompt: "Price at a 25% margin equals:", choices: ["cost × 1.25", "cost / 0.75", "cost + 25", "cost / 1.25"], answer: 1 },
      { prompt: "A 20% markup on $100 is:", choices: ["$125", "$120", "$80", "$20"], answer: 1 },
    ],
  },
];
