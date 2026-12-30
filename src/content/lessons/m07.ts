import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
  {
    id: "m07-l01",
    moduleId: "m07",
    slug: "building-a-simple-cleaning-website",
    title: "Building a simple cleaning website",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 1,
    body: `A simple website is a page a stranger can open to learn what you clean, where you work, and how to ask for a quote. It does not need animation, a blog, or a custom booking engine on day one. For a small US cleaning business, a clear one-page site, or a short set of pages, is enough if the facts are easy to find and the contact method works.

## What the site must answer

A visitor should be able to answer five questions without hunting. What service do you offer? Which towns or neighborhoods do you serve? What is included in a typical visit? How do they request a quote or a booking? When will you reply?

Put those answers near the top. Use the business name you actually use. Add a phone number, a form, or an email address you check. If you only take texts, say so. If you do not work weekends, say so. A site that hides the service area creates extra messages and lost leads.

Add a short “not included” line if people often assume extras, such as inside ovens, laundry, or interior windows. That line prevents mismatched expectations. You can still offer those tasks as add-ons.

## Keep the structure small

A practical starter site can be one page with sections: services, area, how booking works, a few notes about how you work, and contact. If you prefer separate pages, keep them few: home, services, and contact. Add an about section only if it helps a local client trust the person who will enter the home. A sentence about how you started and how you communicate is enough. You do not need a invented origin story.

Use readable type, short paragraphs, and buttons or links that work on a phone. Many local clients will open the site from a text or a listing. Test the contact form yourself. Send a test message and confirm it arrives.

Choose a domain name that is close to your business name and easy to spell. If the name you want is taken, pick a clear alternative rather than a string of extra words. Domain, hosting, and form tools have their own terms. Read them, and get professional review if a contract or privacy promise is unclear.

## Words, photos, and claims

Write in plain English. “I clean homes in two towns. A standard visit covers kitchen, baths, floors, and dusting. Send the rooms and your preferred days for a quote.” That paragraph does more work than a slogan.

Use photos you have the right to use. Your supplies, your vehicle if you have one, or a room you were allowed to photograph can help. Do not use a client’s address, mail, or family in a photo. Get written permission before you show a client’s home.

Do not claim licenses, insurance, bonding, awards, or years of experience you cannot support. If you are insured, confirm the public wording with your agent. If your city requires a business license, do not advertise that you are licensed until that is true. This lesson is marketing guidance, not legal advice. Have claims and privacy language reviewed if you are unsure.

If the site collects names, phone numbers, or addresses, say how you use that information in a short privacy note. Do not sell the list. Do not add people to marketing messages unless they agreed.

## Worked example

Dana builds a one-page site for a residential cleaning service. The top of the page says: “Dana’s House Cleaning. Homes in Cedar Grove and Easton. Standard visits cover kitchen, baths, floors, and dusting. Text or use the form for a quote. Replies on weekdays.” Below that, Dana lists add-ons with the note that they must be booked ahead. The contact form asks for name, phone, town, rooms, and preferred days. Dana sends a test form and receives it.

A visitor from a neighboring county fills out the form. Dana replies that the address is outside the service area and does not stretch the route for one job. Another visitor asks whether Dana is insured. Dana checks with the agent, then answers with the confirmed wording instead of guessing. The site did its job: it filtered the area, explained the service, and started two clear conversations.

## Common mistakes

Building a large site before you have a service description wastes the budget. Hiding the phone number behind a maze of clicks loses people who are ready to book. Using stock photos of a large crew when you work alone sets a false picture. Leaving the form untested means inquiries can vanish. Copying another company’s about page can put someone else’s claims on your site.

Do not publish prices you will not honor. If you show a starting price, say what it includes. Do not promise same-day service unless you can deliver it. Do not install tracking tools you do not understand without reading what data they collect.

## A practical close

Write the five answers your site must give. Draft the homepage text in under 250 words. Choose one contact method and test it. List any claim that needs proof or professional review. A simple site is finished when a stranger can tell whether you serve their town and how to ask for a quote.`,
    assignment:
      "Draft homepage text for a simple cleaning website. Include business name, service type, service area, typical inclusions, one or two items that are not included unless booked, how to request a quote, and when you reply. List any photos or claims you would publish, and mark insurance, licensing, privacy, or permission questions for professional review. Keep the draft in plain English.",
    knowledgeCheck: [
      {
        prompt: "What should a stranger be able to learn quickly from a simple cleaning website?",
        choices: [
          "Your full life story, a blog archive, and a custom app download",
          "What you clean, where you work, what a typical visit includes, and how to request a quote",
          "Only a slogan and a stock photo, with contact details hidden until they pay",
          "A list of competitor prices copied from other local sites",
        ],
        answer: 1,
      },
      {
        prompt: "You want to show a photo of a finished kitchen on your site. What should you do first?",
        choices: [
          "Post it immediately, including the family calendar on the fridge, because the room looks clean",
          "Use a stock photo of a large crew even if you work alone",
          "Get permission to use the photo and remove private details such as mail or faces",
          "Add a caption that names the client and the street address so the photo feels local",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m07-l02",
    moduleId: "m07",
    slug: "google-and-local-business-listings",
    title: "Google and local business listings",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 2,
    body: `Local listings help people find a cleaner when they search a town name plus a service. A Google Business Profile is one common listing. Other local directories, chamber pages, and neighborhood platforms may also matter in your area. The goal is the same on each: accurate facts, a way to contact you, and a listing you are allowed to create.

## Decide whether a listing fits how you work

Some cleaning businesses serve clients at the client’s home and do not receive visitors at a shop. Listing rules for that kind of business can differ from rules for a storefront. Read the current help pages for the platform before you create a profile. Do not invent a public address if the platform does not allow it. Do not use a mailbox store as a fake office unless the platform’s current rules clearly allow that setup. If the rules are hard to apply to your situation, get professional review or ask the platform’s support path rather than guessing.

Use the business name you use in real life. Do not stuff extra keywords into the name field, such as “Best Cheap Cleaners Downtown.” Keyword stuffing can get a listing edited or suspended. Choose the category that matches the service you actually sell.

## Fill the listing with facts you can keep current

Add the service area, hours you answer, phone number, and website if you have one. Write a short description: residential or small-office cleaning, core tasks, and how to request a quote. List services you actually offer. If you stop offering move-out cleans, remove that service.

Add photos you have the right to use. Keep hours honest. If you do not answer on Sunday, do not mark Sunday as open. A client who calls during fake hours will remember the miss.

Check the listing after it is published. Search your business name and your town. Confirm the phone number rings the phone you answer. Confirm the map pin or service area matches where you work. If a directory copied an old number from somewhere else, request a correction.

## Reviews and messages

Ask for a review only after a real visit, and only in a way the platform allows. Do not offer payment for a positive review. Do not write reviews for yourself or ask friends who were never clients to post. Do not discourage a client from leaving an honest review. If a review is unfair or false, use the platform’s reporting process. Do not argue in public with personal details about the client’s home.

Reply to reviews in a short, calm way. Thank a positive review without adding private job details. For a complaint, say you want to make it right and invite the person to contact you directly. Then handle the complaint off the public thread.

Answer listing messages on a schedule. An unanswered “are you available Thursday?” is a lost job. If you cannot take the work, say so.

Platform rules, review policies, and local advertising rules change. Recheck the official help pages when you set up or edit a listing. If a suspension, a legal threat, or a disputed review becomes serious, get professional review.

## Worked example

Chris cleans homes in two towns and does not have a storefront. Chris reads the current Google Business Profile guidance for service-area businesses, then creates a profile with the real business name, the two towns, weekday hours, and a phone number. The description says: “Residential cleaning in Harbor Point and Glen Allen. Kitchens, baths, floors, and dusting. Call or text for a quote.” Chris does not add “licensed, bonded, insured” because those facts are still being confirmed.

A client later leaves a review that says the visit was on time and the baths were done well. Chris replies: “Thank you. I am glad the visit worked for your schedule.” Another person leaves a review about a missed room. Chris replies that they want to check the job and asks the person to call, then handles the reclean privately. Chris does not post the client’s address in the reply. The listing stays accurate, and the public replies stay short.

## Common mistakes

Creating a listing before you can answer the phone wastes the first inquiries. Using a keyword-stuffed name can violate platform rules. Marking a home address as a public shop when clients never visit can create privacy and policy problems. Buying reviews or swapping reviews with another business is dishonest and can get the listing penalized. Ignoring the listing after setup lets old hours and old services stay public.

Do not create duplicate listings for the same business to take more map space. Do not list cities you will not serve. Do not copy a competitor’s description.

## A practical close

Read the current rules for the listing you plan to create. Draft the business name, category, service area, hours, phone, and a four-sentence description. List the photos you can legally use. Write one review-reply template for a thank-you and one for a complaint. A local listing is useful when the facts are true, the phone is answered, and the rules were followed.`,
    assignment:
      "Draft a local listing for your cleaning business: real business name, service area, hours you actually answer, phone or website, services you offer, and a short description. Note whether you have a storefront or work only at client homes, and write that you will follow the platform’s current address rules. Add two review replies: one thank-you and one complaint reply that moves the conversation offline. Flag address, insurance, or review-policy questions for professional review if you are unsure.",
    knowledgeCheck: [
      {
        prompt: "Why should you read a listing platform’s current rules before you create a profile?",
        choices: [
          "Because every cleaner must publish a home address, even if clients never visit",
          "Because rules for names, addresses, and service areas can affect whether the listing is allowed",
          "Because the platform requires you to buy ads before a free listing can appear",
          "Because reviews must be written by the business owner to look complete",
        ],
        answer: 1,
      },
      {
        prompt: "A client leaves a public review about a missed room. What is the better response?",
        choices: [
          "Argue in the review thread and include details about the client’s home",
          "Offer the client money to delete the review",
          "Reply briefly, invite them to contact you, and handle the fix off the public thread",
          "Ignore the review and create a second listing under a new name",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m07-l03",
    moduleId: "m07",
    slug: "flyers-and-local-partnerships",
    title: "Flyers and local partnerships",
    minutes: 15,
    accessTier: "essentials",
    sortOrder: 3,
    body: `Flyers and local partnerships are low-cost ways to put your name in front of people who already live or work near your route. They work when the message is clear, the placement is allowed, and the partner relationship is respectful. They fail when flyers become litter, when you post where posting is banned, or when you promise a partner something you cannot deliver.

## Design a flyer a busy person can use

A useful flyer answers the same questions as a simple listing. Business name. Service. Towns served. Core tasks. How to call or text. One honest offer, if you have one, with an end date. Keep the design plain. Large type beats a crowded collage. Include a phone number that is easy to read from a few feet away.

Print only as many as you can place legally and neatly. A small stack you actually distribute is better than a box that sits in a closet. If you use a home printer, test one page and check that the number is correct before you print the rest.

Do not put a client’s photo or a “before” shot of a messy home on a flyer without permission. Do not claim credentials you cannot support. If the flyer includes a discount, write the limits. Have offer and claim language reviewed if you are unsure.

## Place flyers where placement is allowed

Ask before you leave flyers on a counter, a bulletin board, or a front desk. Apartment offices, laundromats, coffee shops, and community boards often have rules. Some allow a card. Some charge a small fee. Some say no. Follow the answer.

Do not put flyers in mailboxes. In the United States, mailboxes are generally for mail handled by the postal service, and placing unstamped circulars in a mailbox can be illegal. Do not leave stacks on car windshields if local rules or property owners forbid it. Do not tape flyers to poles or doors where that is prohibited. When you are unsure, ask the property owner or check local rules, and get professional review if you still cannot tell what is allowed.

Door hangers on private homes can annoy people if the neighborhood has asked for no solicitation. If you use them, follow local solicitation rules and skip homes with a posted no-soliciting sign.

## Build partnerships that help both sides

A partnership is a simple agreement with a person or business that already talks to your future clients. Realtors, property managers, landlords, daycare directors, senior-move helpers, and office managers sometimes get asked for a cleaner. Your ask is modest: may I leave a card, and may I be a name you share if someone asks?

Make it easy for them. Give a short description, your service area, and how a referred person books. Tell them what you do not do, so they do not send you work you will refuse. Follow up after a referral with a thank-you, and tell them whether the job was a fit, without sharing private details about the client’s home.

Do not pay a referral fee unless you have written the terms and checked whether local rules or the partner’s employer allow it. Some workplaces forbid staff from taking referral payments. If money, exclusivity, or a written partnership agreement is involved, get professional review before you sign or advertise it.

Keep a list of partners, the date you last checked in, and any referral that came in. A partnership dies when you disappear after the first drop-off.

## Worked example

Lee prints fifty flyers: name, two towns, core tasks, phone number, and “March first-visit microwave wipe-down included; offer ends March 31.” Lee asks a laundromat owner whether a small stack can sit by the bulletin board. The owner says yes, one stack, replaced monthly. Lee asks an apartment office and is told no flyers. Lee thanks them and leaves.

Lee also visits a realtor who often hears “do you know a cleaner?” Lee leaves ten cards and a one-paragraph description, and says move-out cleans are not offered yet. Two weeks later the realtor texts that a buyer asked for a recurring cleaner. Lee quotes the buyer, books a first visit, and thanks the realtor after the visit without sharing the buyer’s address or price. The flyer and the partnership both produced conversations because Lee asked permission and stayed inside the real offer.

## Common mistakes

Printing flyers with a wrong phone number wastes the whole batch. Leaving flyers without permission can get you banned from the only board in town. Putting circulars in mailboxes can create legal trouble. Asking a partner to “send everyone” without saying what you clean leads to bad-fit referrals. Paying a secret referral fee can put the partner at risk with their employer.

Do not badmouth other cleaners on a flyer or in a partner conversation. Do not promise a partner exclusive service for a whole building unless you can staff it. Do not treat a partnership as a one-time dump of cards.

## A practical close

Write flyer text of eight lines or fewer. List five places you could ask for permission to leave cards. List three possible partners and the one-sentence ask you would use. Check mailbox and solicitation rules before you place anything, and mark paid referral terms for professional review. Budget marketing is a set of allowed, repeatable placements, not a pile of paper.`,
    assignment:
      "Write flyer text that includes your business name, service, towns, core tasks, and how to contact you. If you include an offer, add the end date and limits. List five places where you will ask permission before leaving flyers, and three possible local partners with the ask you would make. Note that mailboxes are not a flyer drop, and mark any paid referral or credential claim for professional review.",
    knowledgeCheck: [
      {
        prompt: "Where should you avoid placing cleaning flyers unless you have confirmed it is allowed?",
        choices: [
          "A community board after the owner or manager says yes",
          "A laundromat counter after you asked and were given permission",
          "A residential mailbox, because mailboxes are generally reserved for postal mail",
          "Your own website and your own business cards",
        ],
        answer: 2,
      },
      {
        prompt: "What is a respectful way to start a local partnership with a realtor or property manager?",
        choices: [
          "Ask whether you may leave a card and be a name they can share if a client asks for a cleaner",
          "Demand that they send you every new tenant, whether or not you can do the work",
          "Offer a secret cash payment without writing terms or checking their workplace rules",
          "Leave a stack of flyers on their desk without asking, then follow up daily",
        ],
        answer: 0,
      },
    ],
  },
];
