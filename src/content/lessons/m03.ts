import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m03-l01",
    moduleId: "m03",
    slug: "finding-your-cost-floor",
    title: "Finding your cost floor",
    minutes: 17,
    accessTier: "essentials",
    sortOrder: 1,
    body: `A cost floor is the lowest price that still covers what a job costs you and leaves room for the business to continue. It is not a market average, and it is not the price a competitor posted online. If you quote below your floor, you can stay busy and still fall behind. This lesson shows a simple way to build a floor from your own numbers.

## What belongs in the floor

Start with time. Include on-site cleaning, travel, setup, and the unpaid minutes around the job such as confirming the appointment. Time is the main cost for most solo cleaners.

Add job supplies: chemicals, cloth wear, gloves, and trash bags. Add vehicle cost for that trip. Add payment fees if the client pays by card. Add a share of monthly fixed costs, such as insurance, phone, and software, spread across the jobs you expect to complete.

Then add owner pay. If you skip owner pay, the floor only keeps the lights on. You are allowed to earn a living from the work. Taxes also need a place. An accountant should help you decide how much to set aside. Until then, do not treat every dollar above supplies as profit.

A floor is a minimum, not a target price. You may charge more when the job is harder, the travel is longer, or the schedule is less convenient. You should not charge less than the floor just to win a first client, unless you have made a conscious, limited exception and you know what it costs you.

## A simple way to calculate it

Pick a planning period, such as one month. Estimate how many job hours you can sell, not how many hours you are awake. Subtract admin and travel if those hours cannot be billed. Divide monthly fixed costs by billable hours to get a fixed cost per hour. Add supply and vehicle cost per hour. Add the hourly owner pay you need. That sum is a cost-floor hourly rate. Multiply by the hours a specific job will take.

Keep the math visible. If a client asks why a price is what it is, you do not have to show the whole worksheet. You do need to know the worksheet yourself.

## Worked example: building a floor from monthly numbers

Riley plans a month with these illustrated figures:

- Target owner pay: $3,200
- Fixed costs: insurance $50, phone $30, software $15, other $25 = $120
- Tax set-aside placeholder until an accountant confirms: $400
- Billable hours Riley can actually sell: 80

Monthly amount the work must cover: $3,200 + $120 + $400 = $3,720.

Floor from those monthly needs: $3,720 ÷ 80 hours = $46.50 per billable hour.

Now add variable costs. Supplies average $4 per billable hour. Vehicle cost averages $3 per billable hour. Card fees, if used, average $1.50 per billable hour. Variable total: $8.50.

Cost-floor hourly rate: $46.50 + $8.50 = $55.00.

A standard home visit takes 3 billable hours including a share of travel. Floor for that visit: 3 × $55 = $165.

If Riley quotes $120 because a neighbor asked for a deal, the job is $45 below the floor. Four such jobs in a month leave Riley $180 short of the planned cover, before any surprise cost. Busy is not the same as paid.

These numbers are a teaching sketch. Your hours, insurance, tax set-aside, and owner pay will differ. Rebuild the floor with your figures.

## Common mistakes

The first mistake is using only chemical cost and ignoring time. The second is using hoped-for hours, such as 140 billable hours, when your real calendar can sell 80. That error makes the floor look lower than it is. The third is copying a competitor’s price without knowing their costs, unpaid help, or whether they are underpricing too.

People also forget travel. A $165 floor for a nearby job may be too low for a job 40 minutes away. Add the extra time to the hours, or add a travel charge that you explain in advance.

Another mistake is changing the floor every time you feel nervous. Recalculate when costs or available hours change. Do not cut the floor in the moment because a quote feels awkward. The next lessons cover how to present a price. This lesson is about knowing the number you must protect.

## Practical close

Build your own floor this week. Use real fixed costs, a realistic billable-hour count, a supply estimate, and owner pay you can live with. Ask an accountant about the tax set-aside rather than inventing a permanent percentage. Write the floor hourly rate and the floor price for your standard job. Put that number where you quote.

If your current quotes sit below the floor, you have three honest options: raise the price, reduce the time or cost, or accept a short, planned exception. Silent underpricing is the option that wears the business down.`,
    assignment:
      "Calculate a cost floor for your business. List monthly fixed costs, a realistic number of billable hours, variable cost per hour, owner pay, and a tax set-aside you will confirm with an accountant. Compute a floor hourly rate and a floor price for your standard job, including travel time. Note any current or planned quote that sits below that floor.",
    knowledgeCheck: [
      {
        prompt: "What is a cost floor in this lesson?",
        choices: [
          "The lowest competitor price you can find in your city.",
          "The minimum price that covers job costs, fixed costs, and owner pay.",
          "A government-set rate for residential cleaning.",
          "The price you advertise before you know your hours.",
        ],
        answer: 1,
      },
      {
        prompt: "Why is it risky to divide monthly costs by an unrealistically high hour count?",
        choices: [
          "Because more hours always raise the floor.",
          "Because the floor looks lower than the business can actually support.",
          "Because insurance companies set the billable-hour count.",
          "Because travel time must be ignored in every floor calculation.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m03-l02",
    moduleId: "m03",
    slug: "hourly-flat-and-square-foot-pricing",
    title: "Hourly, flat, and square-foot pricing",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 2,
    body: `Once you know your cost floor, you still have to choose how the client sees the price. The three common methods are hourly, flat, and square foot. Each can work. Each can fail if you use it on the wrong job or skip the floor underneath. The method is a presentation and estimating tool. The floor is the protection.

## Hourly pricing

Hourly pricing charges for time. It is useful when the condition of the space is uncertain, such as a first visit, a cluttered home, or a job with many add-on requests. You can say, “This is my hourly rate, and I expect the visit to take about three hours.”

The risk is that clients hear an open meter. They may worry the clock will run. You also carry the risk if you work slowly. Hourly pricing works better when you give a time range, explain what is included, and keep notes on how long jobs actually take.

Hourly pricing is a poor fit if your rate sits below your floor. A clear method cannot repair a rate that does not cover costs.

## Flat pricing

Flat pricing gives one price for a defined scope. Clients often prefer it because they know the total before you start. You carry the risk if the job takes longer than you estimated. That is why flat pricing depends on a written scope and on your own time records.

Use flat pricing for repeat work you understand: a biweekly two-bedroom clean with a standard list, or a small office with a known restroom and trash routine. Revisit the flat price if the scope grows, the home gets more occupants, or the job consistently runs long.

A flat price should still be checked against hours times your floor. If a $150 flat job regularly takes 3.5 hours and your floor is $55 per hour, the floor for that time is $192.50. The flat price is too low, even if the client likes it.

## Square-foot pricing

Square-foot pricing multiplies area by a rate. It is more common in some commercial conversations, where a manager thinks in building size. It can be a starting estimate. It is a weak final price if you ignore restrooms, floor type, clutter, frequency, and access hours.

A 2,000-square-foot office with two restrooms and a kitchen is not the same job as a 2,000-square-foot open studio with one sink. If you use square footage, treat it as a draft, then adjust after a walkthrough.

Residential clients may not know accurate square footage, and home condition varies more than area. Many home cleaners do better with flat or hourly methods after seeing the space.

## Worked example: same job, three methods

Your floor is $55 per hour. A small office walkthrough suggests 2.5 hours on site plus 0.5 hour travel, so 3.0 billable hours. Floor for the visit: $165.

Hourly presentation: $55 per hour, estimated 3 hours, estimated total $165. If the job runs 3.5 hours, the total becomes $192.50.

Flat presentation: you quote $175 for the written scope, which is above the $165 floor and leaves a small cushion for a slightly long night.

Square-foot draft: the office is 1,800 square feet. A draft rate of $0.09 per square foot would be $162, which sits just under the $165 floor. You would not stop at the draft. After seeing two restrooms and a greasy break-room microwave, you quote $180 flat, or you use the hourly method for the first month until the time is proven.

The $0.09 rate is an illustration, not a recommended market rate. The point is to convert every method back to hours and the floor before you send the quote.

## Common mistakes

The first mistake is choosing a method because it sounds professional, then never checking it against time. The second is giving a flat price with no written scope, which invites extra tasks at no extra pay. The third is using square footage from a listing without walking the site.

People also switch methods mid-job without telling the client. If you quoted flat, do not start charging hourly because the kitchen was worse than expected, unless your policy explained that condition changes can change the price and the client agrees.

Another mistake is publishing a square-foot rate as if it were a universal standard. Rates vary by market, scope, and cost. Build yours from your floor and your production time.

## Practical close

Choose a default method for your niche. Many residential starters use hourly for the first visit and flat for recurring visits. Many small-office starters use a walkthrough, then a flat recurring price. Write the method on your offer sheet. After each of the next five jobs, record estimated hours, actual hours, and the price you charged. Adjust the method or the price if the floor is not holding.

A pricing method should make the quote easier to explain. It should never hide a number that fails to cover the work.`,
    assignment:
      "Choose a default pricing method for your first offer and write how you would present it to a client. Take one sample job, estimate the hours, and show the hourly, flat, and square-foot versions if square footage is known. Convert each version back to your cost floor and circle the quote you would actually send.",
    knowledgeCheck: [
      {
        prompt: "When is hourly pricing often the better first choice?",
        choices: [
          "When the space condition is uncertain and time is hard to predict.",
          "When you want to hide that the rate is below your cost floor.",
          "When a commercial client requires a square-foot rate by law.",
          "When you have never calculated travel or supply costs.",
        ],
        answer: 0,
      },
      {
        prompt: "What should you do with a square-foot draft price?",
        choices: [
          "Treat it as final, even if you have not seen restrooms or floor type.",
          "Convert it back to hours and your cost floor, then adjust after a walkthrough.",
          "Use it only for homes and never for offices.",
          "Publish it as a citywide standard rate.",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "m03-l03",
    moduleId: "m03",
    slug: "packages-and-price-objections",
    title: "Packages and price objections",
    minutes: 15,
    accessTier: "essentials",
    sortOrder: 3,
    body: `A package is a named bundle of work at a clear price. An objection is a client’s reason for hesitating. Both show up as soon as you start quoting. Packages help you sell a defined result instead of a vague “cleaning.” Objection handling helps you protect the price without arguing. Neither tool works if the package sits below your cost floor or if you discount every time someone pauses.

## Building packages that match real jobs

Start from the standard visit you can repeat. Name it. List what is included. List what is not included. Give the price and the expected time range. Then add one or two extras that clients actually ask for, such as inside the oven, interior windows, or a linen change, each with its own price or time.

A simple menu might be: standard visit, standard visit plus one deep-clean add-on, and a move-out package with a longer checklist. Three choices are enough for many starters. A long menu slows quoting and creates tasks you have not timed.

Packages should make the floor easier to keep. If a “basic” package is cheap because you removed time you still spend, the package is a discount in disguise. Every package needs a time estimate and a floor check.

Recurring packages can include a modest difference versus a one-time visit, but only if the recurring work is truly faster or more predictable. Do not invent a large “membership discount” that drops you under the floor. Frequency can justify a clearer schedule. It does not erase costs.

## Hearing the objection before you answer it

Common hesitations sound like: “That is more than I expected.” “The other cleaner charges less.” “Can you just do the kitchen and baths for less?” “I need to think about it.”

Do not rush to cut the price. First find out what the person is comparing. They may be comparing a full visit with a lighter visit. They may be comparing your insured, scheduled service with a cash job that has a different scope. They may simply need the total broken into tasks.

Useful replies stay calm and specific. Restate the scope. Offer a smaller package if a smaller package is real. Offer a different day if the issue is timing. If the budget cannot meet your floor, you can decline. Declining is a complete answer.

Never invent a competitor’s failings. Never claim a certification you do not hold. Never promise a result you cannot inspect. Trust is part of the price.

## Worked example: holding a floor with a smaller package

Your standard visit is $180 and takes about 3 hours. Your floor for 3 hours is $165, so $180 holds. A client says, “I only have $120.”

Option A: cut the standard visit to $120. You would be $45 below the floor. You still do the same work. That option trains the client and weakens the business.

Option B: offer a shorter package. A 2-hour kitchen, baths, and floors visit has a floor of 2 × $55 = $110. You quote $125 for that smaller scope. The client gets a real option. You stay above the floor. The bedrooms and dusting wait for another visit.

Option C: decline politely if the client wants the full list at $120.

If the client says another cleaner is $140 for a “full clean,” ask what that clean includes and how long it takes. You may learn the scopes differ. If the scopes are the same and you still cannot meet $140 without going under $165, you let the job go. Matching a price below your floor is not a win.

## Common mistakes

The first mistake is discounting before you know the objection. The second is creating a cheap package that still includes the full job. The third is talking too much after you have given a clear price. Silence after a quote is allowed. Let the client respond.

People also apologize for a fair price. A steady tone is enough: “This package includes the list we discussed, and the price is $180.” You do not need a speech.

Another mistake is using packages to hide fees. If parking, travel, or card fees apply, say so. Surprise charges create objections on the next invoice.

## Practical close

Write three packages for your niche: a standard visit, a smaller or lighter option, and one add-on or deep-clean option. Floor-check each one. Then write two or three calm replies to the objections you are most likely to hear. Practice them out loud once. The goal is not to win every inquiry. The goal is to sell work you can do well at a price that keeps the business standing.

After the next few quotes, note which objection you heard and what you did. If you discounted, write whether the job still cleared the floor. That note will teach you more than a memorized script.`,
    assignment:
      "Create three packages for your niche, each with a task list, time estimate, and price. Check every package against your cost floor. Then write short replies to two likely objections, including one reply that offers a smaller package and one reply that declines work below your floor.",
    knowledgeCheck: [
      {
        prompt: "What should every package include before you offer it?",
        choices: [
          "A discount that matches the lowest local ad you can find.",
          "A task list, a time estimate, and a check against your cost floor.",
          "A promise that the price will drop if the client hesitates.",
          "A square-foot rate even when the client does not know the area.",
        ],
        answer: 1,
      },
      {
        prompt: "A client wants your full standard visit at a price below your floor. What is the sound response?",
        choices: [
          "Cut the price and do the same full list to keep the client.",
          "Offer a smaller real package that still clears the floor, or decline.",
          "Agree now and add surprise fees after the visit.",
          "Claim that a government rate requires the client to pay more.",
        ],
        answer: 1,
      },
    ],
  },
];
