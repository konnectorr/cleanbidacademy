import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m05-l01",
    moduleId: "m05",
    slug: "onboarding-a-new-cleaning-client",
    title: "Onboarding a new cleaning client",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 1,
    body: `A first visit is not only a cleaning job. It is the moment a household or small office decides whether you are careful, clear, and worth inviting back. Onboarding is the short, repeatable process that turns a yes into a known scope, a safe arrival, and a first visit that matches what you promised. If you skip it, you spend the first hour guessing about pets, alarms, parking, and which rooms actually matter.

## What onboarding is for

Onboarding answers four questions before you pick up a mop. What exactly will you clean, and what is out of scope? How will you get in, and who is responsible if access fails? What does the client expect to see when you leave? How will you communicate if something is different from the walkthrough?

Write the answers in plain language. A one-page welcome note is enough for most residential work. It can cover your arrival window, what the client should do with dishes or laundry if those are not included, how to leave payment, and how to reach you. Keep a copy in the client file so the next visit starts from the same facts.

Do not treat a verbal “just do the usual” as a scope. Usual means different things to different people. List rooms, tasks, and any add-ons such as inside the oven, interior windows, or a finished basement. If you priced the job from photos or a short call, confirm the list in writing before the first visit.

## Information to collect before day one

Ask for the service address, parking notes, entry method, and a daytime contact who can answer the phone. Ask about pets, allergies, preferred products, and surfaces that need extra care, such as natural stone or unsealed wood. Ask whether anyone will be home, and whether children or older adults need a quieter arrival.

Keys, codes, and alarm instructions are sensitive. Store them in a locked place, not in a group chat or an unlabeled envelope in the van. If you use a lockbox, agree on who sets the code and what happens if the code fails. If the client wants you to photograph the home for quality notes, get permission first. Photos of a private home can include mail, medications, or family details that should not sit in a camera roll.

If you are unsure how your state treats keys, background-check language, or written service terms, pause and get professional review. A local attorney or a small-business advisor can look at your welcome note and access policy. This lesson is operating guidance, not legal advice.

## The first-visit sequence

Arrive inside the window you promised. If you will be late, send a short message before the window closes, not after. Walk the space with the client if they are home, or walk it alone if they asked you to start without them. Note existing damage, missing items, and rooms that were not on the original list. Tell the client about surprises before you start extra work. Extra work without a yes is a common source of payment disputes.

Clean to the agreed list. Do a last walk-through using the same list. Leave a short completion note: what you finished, anything you could not reach, and when the next visit is if they booked recurring service. Thank them. Ask one specific question, such as whether the kitchen and baths met what they expected. A vague “let me know if you need anything” is easy to ignore.

## Worked example

Jordan books a first clean for a two-bedroom apartment after a move-in. On the call, Jordan says the place is “pretty empty.” You send a welcome note that lists kitchen, two baths, floors, dusting, and interior glass on doors. You ask about parking, pets, and whether the building needs a certificate of insurance. Jordan replies that a cat will be in a bedroom and that the lobby desk needs your name.

On arrival you find moving boxes in the living room and a greasy oven that was not on the list. You text Jordan: the boxes will stay in place unless they want a pack-out add-on, and the oven can be added today for the price you already quoted as an extra. Jordan approves the oven and asks you to leave the boxes. You clean the listed rooms, add the oven, photograph a chip on the tub that was there when you arrived, and send the completion note with the photo. Jordan knows what was done, what was skipped, and what you noticed. The next visit can be priced from facts instead of memory.

## Common mistakes

Starting without a written scope is the most expensive shortcut. So is collecting a door code in a text thread you never delete. Another mistake is promising a “deep clean” without defining it. Clients hear deep as “every surface I can name.” You may mean a longer first visit that still excludes inside cabinets, walls, and windows. Name the inclusions.

Do not use the first visit to upsell every extra you can think of. Offer one or two relevant add-ons, then stop. Do not criticize the previous cleaner or the client’s housekeeping. Your job is the agreed work, not a lecture. Do not leave without telling the client about a broken item you found or a task you could not finish. Silence reads as hiding.

## A practical close

Before your next new client, write a welcome note, a first-visit checklist, and a completion-note template. Use them on the next booking even if the client is a friend. Friends still need a scope. After the visit, file the notes, the access method, and any photos you were allowed to take. Onboarding is finished when the client can describe what they bought and you can repeat the job without guessing.`,
    assignment:
      "Draft a one-page welcome note for a new residential client. Include arrival window, how to reach you, what the client should do before you arrive, how entry works, a short list of included rooms and tasks, two items that are not included unless booked, and how you will confirm the job is done. Then write the five questions you will ask before the first visit. If your note mentions keys, insurance, or contract terms, mark those lines for professional review before you send it.",
    knowledgeCheck: [
      {
        prompt: "What is the main purpose of onboarding a new cleaning client?",
        choices: [
          "To collect as many add-on sales as possible on the first visit",
          "To confirm scope, access, expectations, and communication before the work starts",
          "To replace a written price with a verbal estimate after you arrive",
          "To skip a walkthrough so the first visit finishes faster",
        ],
        answer: 1,
      },
      {
        prompt: "You arrive for a first visit and find extra rooms and a greasy oven that were not in the quote. What should you do first?",
        choices: [
          "Clean everything you see and add the extra charges to the invoice without asking",
          "Refuse the job and leave, even if the listed rooms are ready",
          "Tell the client what is different and get a yes before doing extra paid work",
          "Post photos of the messy rooms online so future clients know what you handle",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m05-l02",
    moduleId: "m05",
    slug: "handling-cleaning-complaints",
    title: "Handling cleaning complaints",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 2,
    body: `Complaints are part of service work. A missed baseboard, a late arrival, a product smell, or a broken glass can all land in your inbox. How you respond in the first day often matters more than the original miss. A calm, specific reply can keep a client. A defensive reply can turn a small miss into a public review and a lost account.

## Separate the facts from the feeling

When a complaint arrives, read it twice. Write down what the client says happened, when they noticed it, and what they want now. Then check your notes: the scope, the completion message, photos if you took them, and who was on the job. Do not argue in the first reply. Thank them for telling you, say you will look at the details, and give a time when you will follow up.

Some complaints are about quality. Some are about communication. Some are about damage. Treat them differently. A missed bathroom can often be fixed with a return visit. A cracked countertop needs documentation, a careful conversation, and possibly your insurance contact. Do not admit legal fault in a text if you are unsure what happened. You can still be respectful: “I am sorry this happened. I want to understand the facts and talk through next steps.”

If a complaint involves injury, a large property loss, a threat, or a demand letter, stop improvising and get professional review. Contact your insurer using the process in your policy, and talk with an attorney if you need advice on what to say. This lesson does not replace that help.

## A simple complaint path

Use the same path every time so you do not freeze.

First, acknowledge the message the same day if you can. Second, gather facts without blaming the client or a helper in writing. Third, decide whether the issue is inside the paid scope. If you missed a listed task, offer a return visit at a time that works for the client. If the task was never in scope, explain that kindly and offer to quote it. Fourth, confirm what you will do and when. Fifth, after the fix, ask whether the issue is closed.

Keep the tone short and adult. Avoid jokes, sarcasm, and long explanations of how busy you were. The client does not need your whole week. They need to know you heard them and what happens next.

## When to return, reclean, or decline

A return visit is usually right when the miss is real, recent, and inside the scope. Set a window for complaints in your written policy, such as asking clients to tell you within a day or two while the work can still be checked. Put that window in the welcome note so it is not a surprise. If you are unsure whether a complaint window or refund term is enforceable where you work, have the policy reviewed before you rely on it.

A reclean is not always the answer. If the client adds new rooms during the complaint, that is new work. If the home was used heavily after you left, say what you can still check and what you cannot restore. If the client is abusive, unsafe, or asking you to hide damage, you can end the conversation and the service. Safety comes before retention.

## Worked example

Sam texts at 7 p.m.: “The guest bath was not cleaned. There is hair in the sink and the mirror is streaked. I have people coming tomorrow.” You check the job notes. The guest bath was on the list. Your completion note said all baths were done. You reply the same evening: “Thank you for telling me. I am sorry the guest bath was not right. I can come back at 8 a.m. tomorrow and reclean that bath at no charge. Does that time work?”

Sam agrees. You reclean the bath, wipe the mirror, and send a photo of the finished sink. You also check why it was missed. The helper skipped it because a door was closed and they assumed the room was unused. You change the checklist so a closed door still gets a knock and a look, unless the client asked you to skip that room. Sam’s complaint is closed. The process is better for the next house.

## Common mistakes

Waiting several days to reply makes a small miss feel ignored. Arguing about whether the hair “was already there” without looking rarely helps. Offering a discount before you understand the problem can train clients to complain for a lower price. Blaming a helper in the client thread is unprofessional even if the helper made the miss. Posting about the complaint online, even without a name, can identify the client in a small town.

Do not promise a refund, a free month, or a repair you have not priced. Do not enter the home to “just look” if the client is angry and no one else can be present, unless you already have a safe access plan. Do not ignore a damage claim because the job was small.

## A practical close

Write a complaint reply you can send in five minutes: thank you, I am checking, I will follow up by a set time. Add a second template for a return visit. Put your complaint window and your damage-report steps in the client welcome note, and have those lines reviewed if they read like contract terms. After the next complaint, write three lines in the client file: what happened, what you did, and what you will change. That habit turns a hard message into a better operation.`,
    assignment:
      "Write two short complaint replies in your own words. The first acknowledges a missed room and offers a return visit. The second responds to a possible damage report without admitting fault or promising a dollar amount. Then write your complaint path in five steps, including when you would contact your insurer or seek professional review. Keep both replies free of blame, jokes, and public posting.",
    knowledgeCheck: [
      {
        prompt: "A client says a listed bathroom was missed. What is the most useful first reply?",
        choices: [
          "A same-day note that thanks them, says you will check, and gives a follow-up time",
          "A long message explaining every other job you had that day",
          "A public post asking other cleaners whether the client is being unfair",
          "A demand that they pay again before you will discuss the bath",
        ],
        answer: 0,
      },
      {
        prompt: "A client reports a cracked countertop and asks you to pay for a full replacement today. What should you do?",
        choices: [
          "Admit fault in writing and send payment immediately so the review stays quiet",
          "Ignore the message because small jobs are not worth the paperwork",
          "Gather facts, avoid guessing about legal fault, and get insurer or professional review if the loss is serious",
          "Offer to reclean the kitchen and treat the crack as a normal quality miss",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m05-l03",
    moduleId: "m05",
    slug: "keeping-clients-and-earning-referrals",
    title: "Keeping clients and earning referrals",
    minutes: 15,
    accessTier: "essentials",
    sortOrder: 3,
    body: `Finding a client costs time. Keeping a good client is usually cheaper than replacing one, and a happy client can introduce you to people who already trust their judgment. Retention and referrals are not a trick at the end of a visit. They are the result of reliable work, clear communication, and a simple way for people to recommend you without feeling used.

## Why clients stay or leave

Clients stay when the home or office looks the way you said it would, when you arrive when you said you would, and when problems get handled without drama. They leave when visits become uneven, when prices change without notice, when messages go unanswered, or when they feel like a number on a route.

You cannot keep every account. Some clients want a price you cannot sustain. Some homes are unsafe. Some schedules no longer fit. Retention work is about the clients you can serve well, not about chasing every person who once booked a clean.

After a first visit, send the completion note and confirm whether they want a second visit. After a few recurring visits, check in once: is the day still good, is the scope still right, is anything being missed? A short check-in is more useful than a generic holiday card with no question attached.

## Make the next visit easy

Recurring work needs a rhythm. Confirm the next date in writing. If you need to move a visit, offer two options instead of a vague delay. If the client pauses service for travel, write down the restart date. If you raise prices, give notice and a reason tied to time, supplies, or scope, not a surprise on the invoice.

Keep notes that help the next visit feel personal without being nosy: the dog’s name, the alarm steps, the product they asked you to avoid, the room they care about most. Use those notes. Do not repeat questions you already answered unless something changed.

Quality has to stay even after the honeymoon. The tenth visit should follow the same checklist as the second. If you get busy, do not quietly drop tasks to fit more houses. Tell the client if the scope or time needs to change.

## Referrals you can actually earn

Ask for a referral after you have delivered a visit the client was glad to get, not in the first five minutes of a first clean. Make the ask specific: “If you know a neighbor who wants a reliable cleaner, I would be glad if you shared my number.” Give them a simple card, a text they can forward, or a link to your listing. Do not pressure them, and do not offer a reward you have not thought through.

If you do offer a thank-you, such as a credit on a future visit, write the rules in plain language: who qualifies, when the credit applies, and that the referred person must book and complete a visit. Check whether your state or city limits referral payments or requires certain disclosures. If you are unsure, get professional review before you advertise a reward. Never buy fake reviews or ask someone to post a review they did not earn.

A referral is also a reputation event. The new client will compare you with the story they heard. Show up the same way you did for the person who recommended you.

## Worked example

Priya has booked you every other week for three months. Visits are steady. You send a check-in: “The next three visits are on the calendar. Is Thursday still the best day, and is there a room you want more attention on?” Priya says the playroom needs more floor time and asks if you know anyone who can do windows. You add floor time to the scope and price, and you decline the windows because they are outside your current service. You give her the name of a window cleaner you have used, without inventing a partnership you do not have.

After the next visit, Priya says the playroom looks better. You ask if she would share your number with one friend who has asked her about cleaning. You send a short text she can forward, with your service area and how to book. You do not offer a cash reward. Two weeks later a friend books a first visit. You onboard that friend with the same welcome note, and you thank Priya after the visit is complete.

## Common mistakes

Asking for referrals before the client has seen finished work feels pushy. Offering a vague “tell your friends” with no easy way to share your contact wastes the moment. Ignoring a small complaint because the client “usually does not fuss” is how quiet clients leave. Changing the cleaner, the day, or the task list without notice breaks trust. Buying reviews or writing reviews for yourself is dishonest and can violate platform rules.

Do not gossip about one client to another, even as a funny story. Do not use a client’s home photos in marketing without written permission. Do not keep a client who will not pay, who treats you unsafely, or who asks you to work outside the law.

## A practical close

Pick your current or next recurring client and write a three-line check-in you could send this month. Write one referral ask you could use after a strong visit, plus the forwardable text that goes with it. Decide whether you will offer a thank-you, and if you will, write the rules and mark them for professional review. Retention is a calendar habit: confirm the next visit, keep the checklist honest, and make it easy for a satisfied client to pass your name along.`,
    assignment:
      "Write a check-in message for a recurring client and a referral ask you could send after a visit that went well. Include a short text the client can forward, with your service area and how to book. If you plan to offer a credit or other thank-you, write the rules in plain language and note that those rules need professional review before you advertise them. Do not include fake reviews or pressure language.",
    knowledgeCheck: [
      {
        prompt: "When is the best time to ask a client for a referral?",
        choices: [
          "During the first phone call, before you have cleaned the home",
          "After you have delivered work the client was glad to receive",
          "Only after the client has posted a five-star review you wrote for them",
          "Whenever a visit runs late, as a way to change the subject",
        ],
        answer: 1,
      },
      {
        prompt: "Which habit most directly supports keeping a recurring cleaning client?",
        choices: [
          "Quietly dropping tasks when the route gets busy so you can add more houses",
          "Changing the visit day by text the morning of the job with no options",
          "Confirming the next visit, keeping the checklist consistent, and giving notice before scope or price changes",
          "Asking for a referral on every visit, including visits the client complained about",
        ],
        answer: 2,
      },
    ],
  },
];
