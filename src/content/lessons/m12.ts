import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m12-l01",
    moduleId: "m12",
    slug: "production-rates-and-labor-hours",
    title: "Production rates and labor hours",
    minutes: 16,
    accessTier: "professional",
    sortOrder: 1,
    body: `## Learning objectives

- Define a production rate and keep it separate from visit duration and crew size.
- Convert cleanable area into labor hours for a named task level.
- Explain why building square feet and cleanable square feet are different inputs.
- Build a monthly labor-hour total from visit hours, frequency, and weeks per month.
- Check a rate against your own timed work instead of copying an unexplained figure.

A production rate is a planning number: how many cleanable square feet one trained person can complete in one hour for a named task level. Labor hours are person-hours. Crew size changes how long the visit lasts. It does not erase the hours of work you must pay. If you mix those ideas, a bid can look tidy on paper and still lose money on the first week of service.

## Practical explanation

Start with cleanable area, not with the number on a lease abstract. Gross building area can include walls, shafts, mechanical rooms, and storage you will not clean. Cleanable area is the floor and the fixtures the scope actually covers. If you divide gross area by a rate meant for open carpet, the hours will be wrong before you even add restrooms.

Next, name the task level. A nightly trash-and-traffic-lane visit is not the same rate as a full vacuum plus dusting. A rate without a task list is a slogan. Write the tasks beside the rate: empty trash, vacuum traffic lanes, spot-mop hard floors, wipe reachable surfaces. If the scope later adds full vacuuming or interior glass, that work needs its own hours. The next lessons in this module cover burden, margin, restroom allowances, and the check against actual hours after award. This lesson is the hour foundation those later numbers sit on.

The conversion is simple. Labor hours per visit equal cleanable square feet divided by the production rate. If 9,600 cleanable square feet are cleaned at 2,400 square feet per hour, the visit needs 4.0 labor hours. A crew of two can finish in about 2 hours if both people work the whole time. You still pay for 4 labor hours. Dividing 4 by 2 and then paying only one person is how bids quietly understate wage cost.

Monthly hours need a frequency and a week count. Five visits a week is not five visits a month. Use a stated weeks-per-month figure and label it as an assumption. This course often uses 4.33 weeks in an average month as a teaching convention. Your live bid should use the convention you can explain to a partner or a buyer.

A production rate is local to your crew, your tools, and the building. A cluttered suite with many desks takes longer than an open training room of the same size. A first clean after neglect takes longer than a maintained nightly route. Time a similar site you already clean. Write the cleanable area, the tasks, the crew, and the clock hours. Convert clock hours to labor hours. That observed rate is more useful than a number copied from a forum with no task list attached.

Do not treat a rate as a promise to the client. The client buys a finished scope. You use the rate to estimate the labor the scope will consume. If the walkthrough shows denser furniture or heavier soil, change the rate or add hours. Do not keep a fast rate because the price looks more attractive.

Owner-operated work still consumes labor hours. If you clean the site yourself, those hours are not free. Later hiring becomes impossible if the price only works when the owner is unpaid. Count the hours first. Price them in the next lessons.

## Worked example

These figures are a teaching example. They are not a published production standard and not a quote for any real building.

An office has 9,600 cleanable square feet of open floor and corridors. The named nightly task level is trash, traffic-lane vacuuming, and spot work on hard floors. In this example the production rate is 2,400 square feet per hour.

Labor hours per visit: 9,600 / 2,400 = 4.0 hours.

The client wants five visits a week. Using 4.33 weeks per month:

Monthly labor hours: 4.0 × 5 × 4.33 = 86.6 hours.

If the loaded labor cost in a later lesson is $21.50 per hour, monthly open-floor labor in this sketch would be 86.6 × $21.50 = $1,861.90. That dollar figure is only an illustration of why hours matter. Burden and margin are covered next. Restroom and detail allowances are covered later in the module. If you stopped at square feet and ignored those later lines, the bid would still be incomplete.

Now change one input. Suppose the lease says 12,000 square feet and you price 12,000 / 2,400 = 5.0 hours per visit. Monthly hours become 5.0 × 5 × 4.33 = 108.25 hours. The extra 21.65 hours may be real if the extra area is cleanable. If the extra 2,400 square feet are walls and a locked mechanical room, you have invented labor the crew will not perform, or you have hidden a pricing cushion you cannot explain. Walk the cleanable area and write the number you used.

A second variation: the same 4.0 labor hours are staffed with two people. Visit duration is about 2.0 hours. Payroll still sees 4.0 hours. If the service window is only 90 minutes, two people cannot finish 4.0 labor hours. You would need more people or a longer window. Hours, crew, and the clock on the wall have to fit together.

## Common mistakes

The first mistake is using building square feet instead of cleanable area. The second is using one rate for every task level, including restrooms and detail work that this lesson has not yet added. The third is dividing labor hours by crew size and then forgetting to pay every person who worked.

People also copy a rate from another company without the task list, the soil, or the furniture density that produced it. A rate is a result of those conditions. Without them, the number is decoration.

Another mistake is treating the first week as the steady rate. Startup cleaning, access training, and finding the supply closet all slow the crew. Estimate startup separately. Do not pretend night one will match a maintained route.

A last mistake is hiding unpaid owner hours inside a "fast" rate. If you finish a 4.0-hour visit in 3.0 hours because you skipped the inspection, the rate looks high and the complaint arrives the next morning.

## Business scenario

Marisol is pricing a three-night office route. The property manager says the suite is 7,500 square feet. On the walkthrough Marisol measures 6,300 cleanable square feet. Two storage rooms are locked and excluded. She times a similar maintained office she already cleans: 2,100 square feet per hour for the same nightly task list.

Visit hours from the walked area: 6,300 / 2,100 = 3.0 labor hours. Three visits a week: 3.0 × 3 × 4.33 = 38.97 hours per month.

If she had used 7,500 square feet, visit hours would have been 7,500 / 2,100 ≈ 3.57 hours, and monthly hours about 46.38. The higher figure might look safer. It would also price rooms she will not clean. She writes both numbers in the file, prices 6,300 cleanable square feet, and notes the excluded rooms. If the client later opens those rooms, that is a scope change, not a silent add.

She also checks the service window. The building allows cleaning from 6:30 p.m. to 9:30 p.m. One person can finish 3.0 labor hours in that window. She does not invent a two-person crew unless the window shrinks or the task list grows.

## Close

Keep a small log of actual hours on similar sites: date, cleanable area, tasks, crew, clock time, and labor hours. After several visits, compute your own rate for that task level. Use the cleaning time estimator if you want a second check on the arithmetic. Then adjust the rate when restrooms, kitchens, or detail work are heavier than the open floor. Hours you cannot explain are hours you cannot defend in a bid or in a later review of the job.

Write the rate, the task level, the cleanable area, and the week-count assumption on the same worksheet. A partner should be able to rebuild the monthly hours without asking what you meant.`,
    assignment:
      "Choose one sample office. Record cleanable square feet, a named nightly task level, and a production rate you can defend from a timed similar site or from a clearly labeled assumption. Calculate labor hours per visit and monthly labor hours using a stated visit frequency and weeks-per-month figure. Show what happens to visit duration if two people share the same labor hours. Note any area you excluded and why.",
    knowledgeCheck: [
      {
        prompt: "If cleanable area is 9,600 square feet and the production rate is 2,400 square feet per hour, how many labor hours does the visit need?",
        choices: [
          "2.0 hours, because a two-person crew always halves the labor that must be paid.",
          "4.0 hours, because 9,600 divided by 2,400 equals 4.0 labor hours.",
          "9,600 hours, because square feet and labor hours are the same figure.",
          "2,400 hours, because the production rate is the visit length.",
        ],
        answer: 1,
      },
      {
        prompt: "A crew of two finishes a 4.0 labor-hour visit in about 2 clock hours. What should the bid still count?",
        choices: [
          "2.0 labor hours, because visit duration and paid hours are the same.",
          "Zero labor hours, because the visit finished quickly.",
          "4.0 labor hours, because both people worked and both hours must be paid.",
          "Only the owner's unpaid inspection time.",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m12-l02",
    moduleId: "m12",
    slug: "payroll-burden-in-a-bid",
    title: "Payroll burden in a bid",
    minutes: 15,
    accessTier: "professional",
    sortOrder: 2,
    body: `## Learning objectives

- Separate wage, burden, and loaded hourly cost.
- Calculate a loaded rate from a wage and a burden percent you can explain.
- Apply the loaded rate to monthly labor hours from the production-rate lesson.
- Explain why owner-operated hours still need a labor cost if the business will hire later.
- Name the professional who should confirm burden figures for your payroll and insurance.

Wage is what the worker sees on a pay stub or a pay statement. Burden is the employer cost that sits on top of wage: payroll taxes, workers' compensation, and benefits you actually provide. A bid that uses wage alone understates labor. The client is not buying a wage. The client is buying finished hours, and those hours carry the real cost of employing the people who produce them.

## Practical explanation

Loaded hourly cost equals wage times one plus the burden percent. If wage is $17.25 and burden is 18.5 percent, loaded cost is $17.25 × 1.185. Do that multiplication on the worksheet. Do not round the burden away because it looks small. Small percents become large dollars when monthly hours are high.

The burden percent is not a national constant. Payroll tax rules, workers' compensation class codes, unemployment insurance, and any benefits you offer depend on your location, your payroll, and your policy. Confirm the percent with your payroll provider, insurance agent, or accountant. This lesson does not tell you which taxes apply. It tells you not to bid as if wage were the whole cost.

List what you included. A teaching example might include employer payroll tax and workers' compensation only. A live bid might also include paid leave, a uniform allowance, or a health contribution if you actually provide those items. Do not add a benefit you do not pay. Do not omit a cost you do pay.

Overtime, if it applies to the schedule you plan, is a wage-and-hour question. Confirm the rules with a qualified professional for your location. Do not assume that a night route is exempt because the building is empty. If the schedule will create overtime, the loaded cost of those hours is higher than the straight-time loaded rate.

Training and supervision from the hiring module are also labor costs. Burden applies to those wages too if the people are employees. A bid that loads only production hours and ignores paid training will look cheaper than the first month actually is.

If you currently clean every site yourself, you may be tempted to skip burden. Owner labor still has a cost. If the price only works because you take no wage and pay no employer costs, the account cannot survive the first hire. Put a labor rate on owner hours even while you are the crew. You can show owner draw separately in the books. The bid still needs a number that is not zero.

Contract labor is a different path and still needs professional review. Do not treat a contractor invoice as automatically cheaper, and do not treat a label as a classification. The hiring module covers that caution. For this lesson, the point is narrower: whatever labor path you price, use the real cost of that path, not the wage line alone.

Update the loaded rate when insurance renews, when a wage changes, or when a public contract requires a wage determination. A rate from last year can quietly erase this year's margin.

## Worked example

These figures are a teaching example. The burden percent is an assumption for the sketch. It is not a quote from a payroll company or an insurer.

Wage in the example is $17.25 per hour. Burden in the example is 18.5 percent, covering employer payroll tax and workers' compensation only.

Loaded hourly cost: $17.25 × 1.185 = $20.44125, which rounds to $20.44.

From the previous lesson's teaching example, monthly open-floor labor was 86.6 hours. Monthly loaded labor: 86.6 × $20.44 = $1,770.104, which rounds to $1,770.10.

If you had used wage alone: 86.6 × $17.25 = $1,493.85. The gap is $1,770.10 − $1,493.85 = $276.25 per month in this sketch. That gap is not profit. It is cost you still owe if the burden assumption is close to your real figures.

Now test a second wage. Suppose a lead earns $20.00 and the same 18.5 percent burden applies. Loaded lead cost: $20.00 × 1.185 = $23.70. Four inspection hours a month: 4 × $23.70 = $94.80. If those hours are required to hold the site, they belong in labor or in overhead. They do not belong in an unspoken hope that inspection is free.

A third check: 4.0 labor hours on one visit at the $20.44 loaded rate cost 4.0 × $20.44 = $81.76. Twenty visits would cost 20 × $81.76 = $1,635.20. Use the visit count that matches your frequency math. Do not mix 20 visits with a 4.33-week month unless the calendar actually produces 20 visits.

## Common mistakes

The first mistake is bidding wage and calling the leftover margin. Burden is not leftover. It is a cost. The second is copying a burden percent from a blog or from another state. The third is loading production hours and forgetting paid training, meetings, or required travel time between sites if that travel is paid work time.

People also drop burden because the first jobs are owner-operated. That habit trains the price list to fail as soon as someone else does the work.

Another mistake is using the loaded rate and then adding the same payroll tax again as overhead. Put each cost in one place. Double counting makes the bid high for the wrong reason. Missing the cost makes the bid low for a worse reason.

A last mistake is treating workers' compensation as optional because a client did not ask for a certificate. If you have employees, coverage rules are a legal and insurance question for your location. Ask the professional. Do not guess from a competitor's proposal.

## Business scenario

Owen has a small night crew and is pricing a five-night office. His hour estimate is 86.6 hours a month from cleanable area and a named task level. He first writes $17.25 on the worksheet because that is the wage he posted. His bookkeeper later shows that employer payroll tax and workers' compensation, in Owen's actual figures, add a burden near the 18.5 percent used in the teaching example. Owen replaces $17.25 with the loaded rate and recalculates. The monthly labor line rises by the amount the example showed.

A buyer asks Owen to "sharpen the pencil." Owen does not drop the loaded rate back to wage. He looks at frequency, exclusions, and whether restroom allowances are complete. If the price must fall, the scope or the margin must change in the open. Cutting burden on paper does not cut the premium the insurer will bill.

Owen also writes a note on the worksheet: "Burden percent confirmed with payroll and insurance on [date]." When the policy renews, he updates the note. The bid file then shows a living cost, not a frozen guess.

## Close

Put wage, burden percent, loaded rate, and the confirmation source on every commercial worksheet. Recalculate monthly labor as hours times the loaded rate. If you cannot yet confirm the percent, mark the line as unconfirmed and do not treat the bid as ready. A professional can confirm the figures. A course cannot.

Keep owner hours on the same loaded logic if you want the price list to survive hiring. Then move to margin and markup, which decide how cost becomes a price.`,
    assignment:
      "Take a wage you might actually pay and a burden percent you will verify with a payroll provider, insurer, or accountant. Calculate the loaded hourly rate. Apply it to a monthly hour total from a sample site. Show the dollar gap between wage-only labor and loaded labor. Label every figure you have not yet confirmed. Do not present the burden percent as a legal or tax conclusion.",
    knowledgeCheck: [
      {
        prompt: "What does a loaded hourly cost include in this lesson?",
        choices: [
          "Wage only, because burden is paid once a year and can be ignored on a bid.",
          "Wage plus employer burden such as payroll taxes, workers' compensation, and benefits you actually provide.",
          "Profit only, because labor cost is the client's problem.",
          "The production rate, because square feet replace payroll.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, wage is $17.25 and burden is 18.5 percent. What loaded hourly cost does the lesson use after rounding?",
        choices: [
          "$17.25, because burden does not change the hourly figure.",
          "$18.50, because the percent is added as dollars.",
          "$20.44, because $17.25 times 1.185 rounds to $20.44.",
          "$35.50, because wage and burden are added without converting the percent.",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m12-l03",
    moduleId: "m12",
    slug: "margin-versus-markup-on-a-bid",
    title: "Margin versus markup on a bid",
    minutes: 17,
    accessTier: "professional",
    sortOrder: 3,
    body: `## Learning objectives

- Define margin and markup in plain language.
- Calculate a price from cost and a target margin.
- Calculate a price from cost and a markup, then compute the resulting margin.
- Explain why break-even, monthly bid, and annual contract value are different figures.
- Label the pricing method on the worksheet so the percent cannot be misread.

Margin and markup answer different questions. Margin asks what share of the price is profit. Markup asks how much you added on top of cost. A 20 percent margin is not a 20 percent markup. If you switch the words after the walkthrough, you can hand a partner, a buyer, or yourself a price that does not mean what the label says.

## Practical explanation

Cost comes first. For a commercial cleaning bid, monthly cost usually includes loaded labor, supplies, equipment allowance, travel, and a share of overhead. This module has already built hours and loaded labor. Finish the cost stack before you apply a percent. A careful percent on an incomplete cost is still an incomplete price.

If you want a margin, price equals cost divided by one minus the margin. If monthly cost is $2,340.00 and you want an 18 percent margin, price = $2,340.00 / (1 − 0.18) = $2,340.00 / 0.82. Profit is price minus cost. Profit divided by price equals the margin.

If you use a markup, price equals cost times one plus the markup. An 18 percent markup on $2,340.00 is $2,340.00 × 1.18. The profit dollars are smaller than the margin method produced, and the resulting margin is lower than 18 percent. Neither method is illegal. The mistake is calling them the same.

Choose one method for the company and label it. If a buyer's price form asks for a monthly amount, put your chosen price on that form. Keep the worksheet that shows cost, method, and percent. If a partner says "add 18 percent," ask whether they mean margin or markup before you type.

Break-even is the monthly cost. At break-even, profit is zero. A bid at break-even can win work and still fail the business, because overhead, owner pay, and surprises have no room. Annual contract value is the monthly bid times the number of months in the priced term, unless the solicitation uses a different term. Do not quote annual value as if it were monthly cash.

Margin is not a guarantee. A 15 percent planned margin disappears if hours were low, if burden was omitted, or if the site needs more labor than the bid. Later lessons in this module add restroom and detail allowances and then compare the bid with actual hours after award. Margin math cannot repair missing hours.

Do not hide cost by inflating a percent, and do not hide a thin percent by omitting cost lines. If a public or private buyer requires a specific form, map your worksheet to that form. The form does not require you to forget how you built the number.

Taxes on the sale, if they apply, are a separate question for a tax professional. Do not bury an unknown tax inside a margin percent.

## Worked example

These figures are a teaching example. They are not a recommended margin and not a market price.

Monthly cost in the example is $2,340.00. That cost is assumed to include loaded labor, supplies, and overhead for the sketch.

Target margin: 18 percent.
Price at 18 percent margin: $2,340.00 / 0.82 = $2,853.6585, which rounds to $2,853.66.
Profit: $2,853.66 − $2,340.00 = $513.66.
Check: $513.66 / $2,853.66 ≈ 0.1800, which is 18 percent.

Markup of 18 percent on the same cost:
Price: $2,340.00 × 1.18 = $2,761.20.
Profit: $2,761.20 − $2,340.00 = $421.20.
Resulting margin: $421.20 / $2,761.20 ≈ 0.1525, which is about 15.25 percent.

The two prices differ by $2,853.66 − $2,761.20 = $92.46 per month in this example. Over a 12-month illustration, that is $1,109.52. The gap is not a rounding error. It is the difference between the two methods.

If someone applies a 18 percent markup and then tells the crew the job has an 18 percent margin, the statement is wrong. Write both the method and the resulting margin on the printed summary.

Annual contract value at the margin price, for a 12-month illustration: $2,853.66 × 12 = $34,243.92. Break-even remains $2,340.00 per month. Operating profit at the margin price is $513.66 per month in the sketch, before any hour overrun.

## Common mistakes

The first mistake is treating margin and markup as synonyms. The second is dividing by the margin percent instead of by one minus the margin. Price is not cost / 0.18 when you want an 18 percent margin. The third is applying a percent before labor, supplies, and overhead are complete.

People also change the method after they see a competitor's rumored price. If the first method produced a price you cannot defend, revisit hours and scope. Do not silently switch from margin to markup to land on a lower number and keep the old label.

Another mistake is quoting annual value in a conversation that asked for a monthly fee. Buyers hear the smaller number. Put the period next to every price.

A last mistake is treating planned margin as cash in the bank. Cash arrives when the client pays. Margin is a planning share of price, not a deposit.

## Business scenario

Leah finishes a cost stack of $2,340.00 for a small office, using the teaching figures. Her partner says, "Put 18 percent on it." Leah asks whether that means margin or markup. They agree on an 18 percent margin and write $2,853.66 as the monthly price, with the method labeled.

A week later a facilities contact says another vendor is "around twenty-seven hundred." Leah does not drop to $2,700.00 without a new worksheet. At $2,700.00, profit would be $2,700.00 − $2,340.00 = $360.00, and margin would be $360.00 / $2,700.00 ≈ 13.3 percent. That may still be a conscious choice. It is not an 18 percent margin. If Leah wants to compete, she can change frequency, exclusions, or the target margin in the open. She does not keep the 18 percent label on a 13.3 percent price.

She also refuses to quote $34,243.92 as the monthly fee. That figure is the illustrated annual value. The monthly bid stays $2,853.66.

## Close

Choose margin or markup, write the formula on the worksheet, and keep the label with the price. Recalculate if cost changes after the walkthrough. If a buyer form uses different words, translate carefully and keep your own method visible in the internal file.

Use the commercial bid calculator or the profit margin calculator if you want a second check on the arithmetic. The tool does not choose your target. You do. Then add the detail and restroom allowances the open-floor rate did not include, so the cost under the percent is closer to the real night of work.`,
    assignment:
      "Take one sample monthly cost. Price it at a stated margin and at the same percent used as a markup. Write both prices, both profit amounts, and the resulting margin of the markup price. Label the method you would actually use. Show break-even and a 12-month illustrated annual value for the price you chose. Do not present the target percent as a market rule.",
    knowledgeCheck: [
      {
        prompt: "If monthly cost is $2,340.00 and the target margin is 18 percent, which expression matches the lesson's margin price before rounding?",
        choices: [
          "$2,340.00 × 1.18",
          "$2,340.00 / 0.82",
          "$2,340.00 / 0.18",
          "$2,340.00 + 18",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, an 18 percent markup on $2,340.00 produces a price of $2,761.20. What is true of that price?",
        choices: [
          "It has an 18 percent margin, because markup and margin are the same.",
          "It has about a 15.25 percent margin, because profit is $421.20 and $421.20 / $2,761.20 is about 0.1525.",
          "It is the break-even price, because markup removes profit.",
          "It is the annual contract value.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m12-l04",
    moduleId: "m12",
    slug: "detail-work-and-restroom-allowances",
    title: "Detail work and restroom allowances beyond open floor",
    minutes: 16,
    accessTier: "professional",
    sortOrder: 4,
    body: `## Learning objectives

- Explain why open-floor production rates understate restroom and detail time.
- Build a visit-hour total from open-floor hours plus named allowances.
- Convert fixture counts and periodic detail tasks into monthly hours.
- Keep allowances tied to the walked scope instead of a vague "detail" lump.
- Show the labor-dollar effect of omitted restroom or detail time with labeled example numbers.

An open-floor production rate is a useful start. It is a poor finish. Restrooms, kitchens, interior glass, high dusting, and fixture detail do not move at the same pace as vacuuming a clear corridor. If you price only square feet, the bid pays for the easy floor and hopes the hard rooms will fit inside the leftover minutes. They often do not. This lesson adds allowances for the work that square footage hides.

## Practical explanation

Walk the building and count what the open floor does not describe. Count restrooms, and count fixtures: toilets, urinals, sinks, and showers if they exist. Count break rooms and kitchens, including appliances the scope says the crew will clean. Note interior glass, partition doors, and reachable entry glass. Note periodic work: high dusting, baseboards, vents, and chair legs. Each of those lines needs minutes or hours, a frequency, and a place on the worksheet.

A restroom allowance can be built per restroom or per fixture. Per restroom is faster when rooms are similar. Per fixture is safer when one restroom has two toilets and another has eight. Write the method you used. If the walkthrough found a neglected restroom, price startup restoration separately from the routine allowance. A first-week recovery is a different job from a maintained nightly wipe-down.

Kitchens and break rooms need their own lines when the scope includes counters, sinks, tables, appliance exteriors, and floor edges. "Detail the kitchen" is not an allowance. "Wipe counters, sink, and table tops; empty trash; spot-mop the floor; each visit" is an allowance a crew can perform and a supervisor can inspect.

Periodic detail should not be buried inside the nightly rate unless the nightly crew truly has time for it every visit. High dusting once a month is a monthly hour line. If you spread those hours silently across nightly visits, you may staff too many people every night or too few people on the detail night. Put the hours on the night they will actually be worked, and still include them in the monthly total.

Supplies change with restrooms and kitchens. Extra liners, restroom chemicals, and cloths belong in the supply line after the hours are honest. This lesson stays focused on labor hours. Do not use a supply guess to paper over missing restroom time.

The open-floor rate still matters. Keep it. Then add. The visit total is open-floor labor hours plus restroom hours plus kitchen hours plus any nightly detail hours. Periodic hours sit on their own monthly lines. Monthly labor hours are visit totals times frequency, plus periodic hours.

If a client wants a lower price, remove a named allowance or change a frequency. Do not keep the restroom count and delete the restroom hours. The rooms will still be dirty in the morning.

## Worked example

These figures are a teaching example. They are not a production standard.

The open floor from the first lesson in this module needs 4.0 labor hours per visit. The walkthrough finds three restrooms. In this example each maintained restroom needs 0.40 labor hours per visit. The break room needs 0.35 labor hours per visit. Interior glass and high dusting are monthly periodic work and need 2.5 labor hours once a month.

Restroom hours per visit: 3 × 0.40 = 1.20 hours.
Break-room hours per visit: 0.35 hours.
Visit labor hours: 4.0 + 1.20 + 0.35 = 5.55 hours.

Five visits a week, 4.33 weeks per month:
Routine monthly hours: 5.55 × 5 × 4.33 = 120.1575 hours, which rounds to 120.16 hours.
Periodic monthly hours: 2.5 hours.
Monthly labor hours: 120.16 + 2.5 = 122.66 hours.

If you had priced only the 4.0-hour open floor: 4.0 × 5 × 4.33 = 86.6 hours. The omitted routine and periodic hours are 122.66 − 86.6 = 36.06 hours per month.

At a loaded labor rate of $20.44 from the earlier teaching example, omitted labor is 36.06 × $20.44 = $737.0664, which rounds to $737.07 per month. That gap is an allowance problem. A margin percent applied after the gap will not put the restroom hours back.

Now change the fixture story. Suppose one of the three restrooms is a locker room with showers, and the walkthrough allowance for that room is 0.90 hours instead of 0.40. Restroom hours become 0.40 + 0.40 + 0.90 = 1.70. Visit hours become 4.0 + 1.70 + 0.35 = 6.05. Routine monthly hours: 6.05 × 5 × 4.33 = 130.9825, which rounds to 130.98. The extra 0.50 hours per visit are 0.50 × 5 × 4.33 = 10.825 hours per month. At $20.44, that is 10.825 × $20.44 = $221.263, which rounds to $221.26 per month. A restroom count of three hid a fixture difference. The walkthrough has to count fixtures, not only doors.

## Common mistakes

The first mistake is applying an open-floor rate to the whole building, including restrooms and kitchens. The second is counting restroom doors and ignoring fixture counts. The third is writing "detail as needed" with no hours.

People also fold monthly high dusting into the nightly rate and then staff the route as if every night were the same. The crew either rushes the nightly work or skips the periodic work.

Another mistake is using a maintained-restroom allowance on a neglected restroom and calling the first week "included." Startup soil is extra labor. Price it as startup or decline the restoration.

A last mistake is adding allowances and then still using wage instead of loaded labor. Hours and burden both have to be honest before margin means anything.

## Business scenario

Chris prices a five-night professional suite. The open-floor math looks comfortable: 4.0 labor hours, a loaded rate, and an 18 percent margin. On the second walkthrough Chris counts three restrooms, a staff kitchen used for lunch, and glass partitions the first notes skipped. Chris adds 1.20 restroom hours, 0.35 kitchen hours, and 2.5 monthly periodic hours, using the teaching allowances only as a starting sketch and then replacing them with timed minutes from a similar site.

The monthly hour total rises from 86.6 to 122.66 in the teaching figures. Chris recalculates loaded labor, supplies, overhead, and the margin price. The monthly bid rises. The client asks Chris to "keep the first number." Chris offers a choice: keep the full scope at the revised price, or drop interior glass and monthly high dusting and reprice those lines out. Chris does not keep the full spoken scope at the open-floor price.

On the first inspection, the kitchen sink and the third restroom match the allowance. The open-floor-only bid would have forced the crew to steal minutes from vacuuming. The allowance made the route staffable.

## Close

Add a restroom and detail block to every commercial hour worksheet. Count rooms and fixtures. Name each allowance, the frequency, and the hours. Keep periodic work on its own lines. Recalculate monthly hours and loaded labor before you apply margin or markup.

If you cannot defend an allowance, time a similar restroom or kitchen on a site you already clean. Write the date and the minutes. Your own allowance, tied to a task list, is stronger than a square-foot rate stretched to cover rooms it was never meant to describe.`,
    assignment:
      "For one sample commercial site, list open-floor labor hours, a restroom or fixture allowance, a kitchen or break-room allowance, and at least one periodic detail task. Calculate visit hours and monthly hours using a stated frequency and 4.33 weeks, or another week count you label. Apply a loaded labor rate you label as an example. Show the monthly labor dollars you would have missed if you priced open floor only.",
    knowledgeCheck: [
      {
        prompt: "Why should a commercial bid add restroom and detail allowances beyond an open-floor production rate?",
        choices: [
          "Because square footage already includes every fixture minute, so allowances are optional decoration.",
          "Because restrooms, kitchens, and periodic detail often take longer than open-floor vacuuming of the same area.",
          "Because clients never inspect restrooms if the corridors look clean.",
          "Because production rates apply only to residential homes.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, open-floor hours are 4.0, three restrooms add 1.20 hours, and the break room adds 0.35 hours. What visit labor-hour total does the lesson use before periodic work?",
        choices: [
          "4.0 hours, because allowances are billed only if the client complains.",
          "5.20 hours, because the break room is ignored.",
          "5.55 hours, because 4.0 + 1.20 + 0.35 equals 5.55.",
          "1.55 hours, because only the allowances count.",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m12-l05",
    moduleId: "m12",
    slug: "checking-a-bid-against-actual-site-hours",
    title: "Checking a bid against actual site hours after award",
    minutes: 18,
    accessTier: "professional",
    sortOrder: 5,
    body: `## Learning objectives

- Set a simple hour log before the first service night.
- Compare estimated visit hours with actual labor hours after startup.
- Separate a training or access problem from a true scope difference.
- Recalculate loaded labor and margin when actual hours stay above the bid.
- Decide when a variance is an operations fix and when it needs a written change discussion.

A bid is a forecast. After award, the site produces actual hours. If you never compare the two, you will not know whether the production rate, the restroom allowances, the crew size, or the scope was wrong. Checking a bid against actual site hours is how estimating becomes a management habit instead of a one-time guess. The check does not rewrite history. It tells you what to staff, what to retrain, and what to take back to the client as a scope or change conversation.

## Practical explanation

Before startup, write the bid hours on one page: open-floor hours, restroom allowances, kitchen allowances, periodic hours, crew size, and the service window. Name the loaded rate and the monthly price. That page is the baseline. Without it, "the job feels heavy" cannot be tested.

During the first two weeks, record actual clock-in and clock-out times, crew names or counts, and any night that ran short because of access, missing supplies, or a late alarm. Convert clock time and crew count into labor hours. A two-person crew that stays 3.0 clock hours used 6.0 labor hours. Note tasks that were skipped. Skipped work can make hours look efficient while the scope failed.

Startup weeks are often slower. Access training, finding the closet, and a dirtier first clean can lift hours without proving the bid was wrong forever. Label startup hours separately from steady hours. After the site is maintained, compare a typical week with the bid. If steady hours still exceed the estimate, look at causes in order: incomplete scope on the walkthrough, a production rate that was too fast, restroom or detail allowances that were too thin, a crew that is not yet trained, or extra work the client added without a change.

Do not solve every overrun by unpaid owner rescue. If you finish the route yourself after the crew leaves, add those hours to the actual total. Hidden owner labor makes a bad bid look successful until you try to step off the tools.

When actual hours are lower than the bid, do not immediately cut the price. Confirm that the full scope was completed and inspected. A short night that missed restrooms is not a savings. If the work is complete and hours are truly lower, you have learned a rate for the next similar bid. You still honor the current agreement unless a written change says otherwise.

If the site differs from the walkthrough, that is a commercial-scope issue as well as an estimating issue. Extra rooms, extra fixtures, or a shorter access window can justify a change discussion. Have a licensed attorney review change language before you rely on it. This lesson does not draft a contract. It tells you to bring facts: walked notes, bid hours, actual hours, and dates.

Recalculate money, not only hours. Extra monthly hours times the loaded rate is the labor overrun. Compare that overrun with the planned monthly profit. A small hour miss can erase a thin margin. Then decide: retrain, restaff, correct the route, or open a written scope conversation. Hoping the overrun will fade is not a decision.

## Worked example

These figures are a teaching example. They are not a record from a real contract.

The bid assumed 5.55 labor hours per visit, five visits a week, and 4.33 weeks per month. Bid monthly routine hours: 5.55 × 5 × 4.33 = 120.1575, which rounds to 120.16 hours. Loaded labor was $20.44. Bid monthly loaded labor: 120.16 × $20.44 = $2,456.0704, which rounds to $2,456.07. The monthly price was $3,180.00. Other monthly costs in the sketch were $410.00. Bid monthly profit: $3,180.00 − $2,456.07 − $410.00 = $313.93.

Startup week one used 7.10 labor hours per visit because the crew was learning access and the restrooms needed extra recovery. Those hours are labeled startup and are not yet the steady comparison.

In week four, a typical visit uses 6.35 labor hours. Steady monthly routine hours: 6.35 × 5 × 4.33 = 137.4775, which rounds to 137.48 hours. Actual monthly loaded labor: 137.48 × $20.44 = $2,810.0912, which rounds to $2,810.09.

Hour overrun versus bid: 137.48 − 120.16 = 17.32 hours per month.
Labor-dollar overrun: 17.32 × $20.44 = $354.0208, which rounds to $354.02.
Actual monthly profit in the sketch: $3,180.00 − $2,810.09 − $410.00 = −$40.09.

The planned profit of $313.93 became a small monthly loss because steady hours stayed 0.80 above the visit estimate. 0.80 × 5 × 4.33 = 17.32 hours, matching the monthly overrun.

The supervisor's notes show two causes. The crew is now trained, so startup is not the remaining issue. The walkthrough counted three restrooms, and the site in daily use has a fourth restroom that a tenant opened after the bid. That fourth room is a scope fact. The owner gathers the walkthrough notes, the bid worksheet, and four weeks of hour logs, then asks for a written change discussion. Until that discussion is resolved, the owner does not pretend the bid hours still describe the building.

If the fourth restroom had been visible on the walkthrough and simply omitted from the allowance, the cause would be an estimating miss. The owner would still need to staff the room. The conversation with the client would be different, and any contract remedy would still need professional review. Facts first, then the right conversation.

## Common mistakes

The first mistake is never logging hours after award. The second is treating startup weeks as proof that the bid failed, or treating a fast startup as proof that the bid was generous. The third is ignoring unpaid owner rescue hours.

People also compare clock duration with bid labor hours and declare a savings when two people stayed late. Convert to labor hours first.

Another mistake is cutting quality to force actual hours down to a thin bid. Inspection against the scope comes before any claim that the route is efficient.

A last mistake is confronting a client with a price complaint and no records. Dates, walked notes, and hour logs make a change discussion factual. Memory does not.

## Business scenario

After award, Dana assigns a lead to log every visit for four weeks. The bid said 5.55 labor hours. Week-four actuals average 6.35. Dana first checks inspection sheets. Restrooms are being completed, so the hours are not low because work was skipped. Training is finished. The lead's notes show a fourth restroom now in daily use, with a tenant name on the door that was not on the walkthrough sketch.

Dana recalculates the overrun with the teaching figures: about 17.32 extra hours and about $354.02 extra loaded labor per month, turning a planned profit into a small loss. Dana does not send an angry invoice. Dana sends a factual note requesting a meeting, attaches the hour summary, and asks whether the fourth restroom is now in the standing scope. Dana also asks counsel to review the agreement's change language before proposing a revised monthly fee.

Meanwhile Dana staffs the fourth restroom so the morning inspection does not fail. Absorbing the work in silence for a year would train the client to expect unpaid labor. Ignoring the room would train the client to expect a miss. The hour check made both risks visible.

## Close

Put a bid-versus-actual hour check on the calendar for week two and week four of every new commercial site, then monthly after that. Log labor hours, not only clock time. Label startup. Recalculate loaded labor and profit when steady hours drift. Fix training and routing when those are the cause. When the site or the scope differs from the bid, take records into a written change conversation and get professional review of the agreement language.

Estimating improves when closed jobs teach the next bid. A rate you never test is a hope. A rate you compare with the building is a management tool.

## Module summary

Estimating labor and production starts with cleanable area, a named task level, and a production rate that converts area into labor hours. Crew size changes visit duration. It does not erase paid hours. Monthly hours need frequency and a stated week count.

Wage is not labor cost. Burden sits on top of wage. Loaded hourly cost belongs on the worksheet, confirmed with payroll, insurance, or accounting professionals for your situation. Owner hours still need a cost if the price list is to survive hiring.

Margin and markup are different methods. Label the method, show the formula, and do not switch silently after you see a rumored price. Break-even is cost. Annual value is not the monthly fee.

Open-floor rates do not cover restrooms, kitchens, and periodic detail. Count fixtures, add named allowances, and keep startup restoration separate from routine work.

After award, compare bid hours with actual labor hours. Separate startup from steady work. Recalculate profit when hours overrun. Use records when the site differs from the walkthrough, and get qualified review before you rely on change or contract language.

A bid you can explain, staff, and later check is a bid the business can live with. A bid that stops at square feet and wage is a forecast the first month will rewrite.`,
    assignment:
      "For a sample awarded site, write the bid labor hours by line: open floor, restrooms, kitchen, and periodic work. Create a four-week log template that records crew count, clock time, labor hours, skipped tasks, and startup versus steady notes. Using your own labeled example hours and a loaded rate, calculate a monthly hour overrun and the labor-dollar effect. Write whether the cause looks like training, routing, an estimating miss, or a site difference, and list the records you would take to a change discussion. Do not present the write-up as a contract amendment.",
    knowledgeCheck: [
      {
        prompt: "Why should a cleaning company compare bid hours with actual labor hours after award?",
        choices: [
          "Because the comparison automatically changes the contract price without a written discussion.",
          "Because the comparison shows whether the forecast, the training, the route, or the site differs from the plan.",
          "Because actual hours never matter once the client has signed.",
          "Because clock duration and labor hours are always the same number.",
        ],
        answer: 1,
      },
      {
        prompt: "In the lesson example, bid monthly routine hours are 120.16 and steady actual hours are 137.48. At $20.44 loaded labor, what labor-dollar overrun does the lesson calculate after rounding?",
        choices: [
          "$20.44, because the rate is the overrun.",
          "$313.93, because planned profit is the overrun.",
          "$354.02, because 17.32 extra hours times $20.44 rounds to $354.02.",
          "$40.09, because the later monthly loss is the only figure that matters.",
        ],
        answer: 2,
      },
    ],
  },
];
