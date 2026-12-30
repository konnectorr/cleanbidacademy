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
    body: `## Learning objectives

- Put the five answers a stranger needs near the top of a simple cleaning website.
- Keep the site small: services, area, booking, a few work notes, and a contact method you test.
- Write in plain English and avoid claims, photos, or prices you cannot support.
- Get permission before showing a client’s home, and keep private details out of photos.
- Add a short privacy note if the site collects names, phone numbers, or addresses, and get professional review when wording is unclear.

A simple website is a page a stranger can open to learn what you clean, where you work, and how to ask for a quote. It does not need animation, a blog, or a custom booking engine on day one. For a small US cleaning business, a clear one-page site, or a short set of pages, is enough if the facts are easy to find and the contact method works.

## Practical explanation

A visitor should be able to answer five questions without hunting. What service do you offer? Which towns or neighborhoods do you serve? What is included in a typical visit? How do they request a quote or a booking? When will you reply?

Put those answers near the top. Use the business name you actually use. Add a phone number, a form, or an email address you check. If you only take texts, say so. If you do not work weekends, say so. A site that hides the service area creates extra messages and lost leads.

Add a short “not included” line if people often assume extras, such as inside ovens, laundry, or interior windows. That line prevents mismatched expectations. You can still offer those tasks as add-ons.

A practical starter site can be one page with sections: services, area, how booking works, a few notes about how you work, and contact. If you prefer separate pages, keep them few: home, services, and contact. Add an about section only if it helps a local client trust the person who will enter the home. A sentence about how you started and how you communicate is enough. You do not need an invented origin story.

Use readable type, short paragraphs, and buttons or links that work on a phone. Many local clients will open the site from a text or a listing. Test the contact form yourself. Send a test message and confirm it arrives.

Choose a domain name that is close to your business name and easy to spell. If the name you want is taken, pick a clear alternative rather than a string of extra words. Domain, hosting, and form tools have their own terms. Read them, and get professional review if a contract or privacy promise is unclear.

Write in plain English. “I clean homes in two towns. A standard visit covers kitchen, baths, floors, and dusting. Send the rooms and your preferred days for a quote.” That paragraph does more work than a slogan.

Use photos you have the right to use. Your supplies, your vehicle if you have one, or a room you were allowed to photograph can help. Do not use a client’s address, mail, or family in a photo. Get written permission before you show a client’s home.

Do not claim licenses, insurance, bonding, awards, or years of experience you cannot support. If you are insured, confirm the public wording with your agent. If your city requires a business license, do not advertise that you are licensed until that is true. This lesson is marketing guidance, not legal advice. Have claims and privacy language reviewed if you are unsure. Licensing, insurance, and privacy wording need qualified local advice.

If the site collects names, phone numbers, or addresses, say how you use that information in a short privacy note. Do not sell the list. Do not add people to marketing messages unless they agreed.

Do not publish prices you will not honor. If you show a starting price, say what it includes. Do not promise same-day service unless you can deliver it. Do not install tracking tools you do not understand without reading what data they collect.

## Worked example

The numbers below are hypothetical. They show how a simple site filters inquiries. They are not a traffic result.

Dana builds a one-page site for a residential cleaning service. The top of the page says: “Dana’s House Cleaning. Homes in Cedar Grove and Easton. Standard visits cover kitchen, baths, floors, and dusting. Text or use the form for a quote. Replies on weekdays.” A standard first visit starts at $170 for a listed two-bedroom scope. Below that, Dana lists add-ons with the note that they must be booked ahead: oven $30, interior windows $40. The contact form asks for name, phone, town, rooms, and preferred days. Dana sends a test form and receives it in 2 minutes.

A visitor from a neighboring county fills out the form. Dana replies that the address is outside the service area and does not stretch the route for one job. Another visitor asks whether Dana is insured. Dana checks with the agent, then answers with the confirmed wording instead of guessing. A third visitor asks for a quote on a two-bedroom home in Easton. Dana replies with the $170 starting scope and asks for the room list. The site did its job: it filtered the area, explained the service, and started clear conversations.

If the form had never been tested, the Easton inquiry might have vanished. If the homepage had said only “luxury cleaning, call now,” each visitor would have needed a message just to learn the towns and the tasks.

## Common mistakes

Building a large site before you have a service description wastes the budget. Hiding the phone number behind a maze of clicks loses people who are ready to book. Using stock photos of a large crew when you work alone sets a false picture. Leaving the form untested means inquiries can vanish. Copying another company’s about page can put someone else’s claims on your site.

Do not use a client’s street or family calendar as local color. Do not list a starting price with no inclusions. Do not promise weekend replies if you do not check messages then. Do not leave last year’s towns on the page after you shrink the route.

Another mistake is writing a long life story above the service facts. A stranger deciding whether to request a quote needs the area and the tasks first. A further mistake is collecting addresses on a form and then adding those people to a newsletter they did not join.

## Business scenario

You launch a one-page site and a friend offers a “professional package”: stock photos of a four-person crew, a badge that says “state certified,” and a homepage price of $99 with no room list. The friend says the page will look more established.

You decline the stock crew because you work alone. You decline the certification badge because this course does not issue a license and you have not confirmed any local credential. You decline the $99 price because your cost picture for a standard visit is higher, and a price you will not honor creates disputes. You keep your own photos of a labeled caddy and a finished sink you were allowed to share. You keep the two-town service area and the weekday reply hours.

A visitor later asks whether you are certified. You answer that you are a local residential cleaner, you describe the standard visit, and you do not invent a credential. The site looks smaller than the friend’s package. It also matches the business a client will actually meet at the door.

If a host’s privacy terms or a form tool’s data practices are unclear, you pause and get professional review before you publish the privacy note. A simple site is finished when a stranger can tell whether you serve their town and how to ask for a quote.

## Close

Write the five answers your site must give. Draft the homepage text in under 250 words. Choose one contact method and test it. List any claim that needs proof or professional review. Keep photos permitted and private details out of the frame. A simple site is a public fact sheet, not a performance. When the facts are easy to find and the contact method works, the page is doing its job.`,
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
    body: `## Learning objectives

- Read a listing platform’s current rules before you create a profile, especially if you work only at client homes.
- Use the real business name, a matching category, and facts you can keep current.
- Check the published listing: phone, hours, service area, and map pin or service towns.
- Ask for reviews only after real work, and reply in public without private job details.
- Get professional review if a suspension, disputed review, or address rule is hard to apply.

Local listings help people find a cleaner when they search a town name plus a service. A Google Business Profile is one common listing. Other local directories, chamber pages, and neighborhood platforms may also matter in your area. The goal is the same on each: accurate facts, a way to contact you, and a listing you are allowed to create.

## Practical explanation

Some cleaning businesses serve clients at the client’s home and do not receive visitors at a shop. Listing rules for that kind of business can differ from rules for a storefront. Read the current help pages for the platform before you create a profile. Do not invent a public address if the platform does not allow it. Do not use a mailbox store as a fake office unless the platform’s current rules clearly allow that setup. If the rules are hard to apply to your situation, get professional review or ask the platform’s support path rather than guessing.

Use the business name you use in real life. Do not stuff extra keywords into the name field, such as “Best Cheap Cleaners Downtown.” Keyword stuffing can get a listing edited or suspended. Choose the category that matches the service you actually sell.

Add the service area, hours you answer, phone number, and website if you have one. Write a short description: residential or small-office cleaning, core tasks, and how to request a quote. List services you actually offer. If you stop offering move-out cleans, remove that service.

Add photos you have the right to use. Keep hours honest. If you do not answer on Sunday, do not mark Sunday as open. A client who calls during fake hours will remember the miss.

Check the listing after it is published. Search your business name and your town. Confirm the phone number rings the phone you answer. Confirm the map pin or service area matches where you work. If a directory copied an old number from somewhere else, request a correction.

Ask for a review only after a real visit, and only in a way the platform allows. Do not offer payment for a positive review. Do not write reviews for yourself or ask friends who were never clients to post. Do not discourage a client from leaving an honest review. If a review is unfair or false, use the platform’s reporting process. Do not argue in public with personal details about the client’s home.

Reply to reviews in a short, calm way. Thank a positive review without adding private job details. For a complaint, say you want to make it right and invite the person to contact you directly. Then handle the complaint off the public thread.

Answer listing messages on a schedule. An unanswered “are you available Thursday?” is a lost job. If you cannot take the work, say so.

Platform rules, review policies, and local advertising rules change. Recheck the official help pages when you set up or edit a listing. If a suspension, a legal threat, or a disputed review becomes serious, get professional review. Insurance or licensing claims on a listing need qualified local advice and confirmed wording.

Do not create duplicate listings for the same business to take more map space. Do not list cities you will not serve. Do not copy a competitor’s description.

## Worked example

The numbers below are hypothetical. They show a listing check, not a ranking result.

Chris cleans homes in two towns and does not have a storefront. Chris reads the current Google Business Profile guidance for service-area businesses, then creates a profile with the real business name, the two towns, weekday hours of 9 a.m. to 6 p.m., and a phone number. The description says: “Residential cleaning in Harbor Point and Glen Allen. Kitchens, baths, floors, and dusting. Call or text for a quote.” Chris does not add “licensed, bonded, insured” because those facts are still being confirmed.

After publishing, Chris searches the business name and each town. The phone rings the phone Chris answers. One directory still shows an old number from a previous job. Chris requests a correction. In the first two weeks, three listing messages arrive. Two ask for quotes. One asks for a Sunday visit. Chris replies that Sunday is outside the listed hours and offers Monday. Chris does not mark Sunday open just to catch the message.

A client later leaves a review that says the visit was on time and the baths were done well. Chris replies: “Thank you. I am glad the visit worked for your schedule.” Another person leaves a review about a missed room. Chris replies that they want to check the job and asks the person to call, then handles the reclean privately. Chris does not post the client’s address in the reply. The listing stays accurate, and the public replies stay short.

## Common mistakes

Creating a listing before you can answer the phone wastes the first inquiries. Using a keyword-stuffed name can violate platform rules. Marking a home address as a public shop when clients never visit can create privacy and policy problems. Buying reviews or swapping reviews with another business is dishonest and can get the listing penalized. Ignoring the listing after setup lets old hours and old services stay public.

Do not add every nearby city “just in case.” Do not use a client’s home photo as the listing cover without permission. Do not reply to a complaint with the visit price or the client’s street. Do not create a second listing under a nickname because the first one received a critical review.

Another mistake is copying hours from a template that shows seven open days. If you rest on Sunday, say so. A further mistake is leaving a suspended or duplicate listing unaddressed because the website still works. Local searchers may see the listing first.

## Business scenario

You create a service-area listing and hide your home address, following the current help pages as you understand them. A week later the platform asks you to verify the business. A neighbor also messages that your home now appears on a map pin.

You do not invent a storefront to satisfy the pin. You reread the current address rules for service-area businesses and follow the verification path the platform describes. If the rules are still unclear, you contact the platform’s support path or get professional review. You ask the platform to correct the pin if a home address was published against those rules. You do not post the neighbor’s message in a public argument.

Meanwhile you keep answering listing messages from the phone on the profile. A caller asks whether you serve a third town you never listed. You say no. The listing stays limited to the area you can reach. Accuracy matters more than a wider pin.

If a review then claims you damaged a floor, you reply briefly, invite a direct call, and handle the facts off the public thread. If the claim becomes a legal threat, you stop improvising and get professional review.

## Close

Read the current rules for the listing you plan to create. Draft the business name, category, service area, hours, phone, and a four-sentence description. List the photos you can legally use. Write one review-reply template for a thank-you and one for a complaint. Check the live listing after it publishes. A local listing is useful when the facts are true, the phone is answered, and the rules were followed.`,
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
    body: `## Learning objectives

- Write flyer text a busy person can use: name, service, towns, tasks, and a readable contact.
- Place flyers only where the owner or manager has allowed it, and skip mailboxes.
- Ask local partners for a modest introduction, and tell them what you do not do.
- Keep a partner list and follow up after a referral without sharing private client details.
- Mark paid referral terms, credential claims, and unclear solicitation rules for professional review.

Flyers and local partnerships are low-cost ways to put your name in front of people who already live or work near your route. They work when the message is clear, the placement is allowed, and the partner relationship is respectful. They fail when flyers become litter, when you post where posting is banned, or when you promise a partner something you cannot deliver.

## Practical explanation

A useful flyer answers the same questions as a simple listing. Business name. Service. Towns served. Core tasks. How to call or text. One honest offer, if you have one, with an end date. Keep the design plain. Large type beats a crowded collage. Include a phone number that is easy to read from a few feet away.

Print only as many as you can place legally and neatly. A small stack you actually distribute is better than a box that sits in a closet. If you use a home printer, test one page and check that the number is correct before you print the rest.

Do not put a client’s photo or a “before” shot of a messy home on a flyer without permission. Do not claim credentials you cannot support. If the flyer includes a discount, write the limits. Have offer and claim language reviewed if you are unsure.

Ask before you leave flyers on a counter, a bulletin board, or a front desk. Apartment offices, laundromats, coffee shops, and community boards often have rules. Some allow a card. Some charge a small fee. Some say no. Follow the answer.

Do not put flyers in mailboxes. In the United States, mailboxes are generally for mail handled by the postal service, and placing unstamped circulars in a mailbox can be illegal. Do not leave stacks on car windshields if local rules or property owners forbid it. Do not tape flyers to poles or doors where that is prohibited. When you are unsure, ask the property owner or check local rules, and get professional review if you still cannot tell what is allowed. Solicitation and mailbox rules need qualified local advice.

Door hangers on private homes can annoy people if the neighborhood has asked for no solicitation. If you use them, follow local solicitation rules and skip homes with a posted no-soliciting sign.

A partnership is a simple agreement with a person or business that already talks to your future clients. Realtors, property managers, landlords, daycare directors, senior-move helpers, and office managers sometimes get asked for a cleaner. Your ask is modest: may I leave a card, and may I be a name you share if someone asks?

Make it easy for them. Give a short description, your service area, and how a referred person books. Tell them what you do not do, so they do not send you work you will refuse. Follow up after a referral with a thank-you, and tell them whether the job was a fit, without sharing private details about the client’s home.

Do not pay a referral fee unless you have written the terms and checked whether local rules or the partner’s employer allow it. Some workplaces forbid staff from taking referral payments. If money, exclusivity, or a written partnership agreement is involved, get professional review before you sign or advertise it.

Keep a list of partners, the date you last checked in, and any referral that came in. A partnership dies when you disappear after the first drop-off. Do not badmouth other cleaners on a flyer or in a partner conversation. Do not promise a partner exclusive service for a whole building unless you can staff it. Do not treat a partnership as a one-time dump of cards.

## Worked example

The numbers below are hypothetical. They show a small print-and-partner week, not a required response rate.

Lee prints fifty flyers: name, two towns, core tasks, phone number, and “March first-visit microwave wipe-down included; offer ends March 31.” The microwave add-on is normally $20. Lee asks a laundromat owner whether a small stack can sit by the bulletin board. The owner says yes, one stack of 15, replaced monthly. Lee asks an apartment office and is told no flyers. Lee thanks them and leaves. Lee does not put the remaining flyers in mailboxes.

Lee also visits a realtor who often hears “do you know a cleaner?” Lee leaves ten cards and a one-paragraph description, and says move-out cleans are not offered yet. Two weeks later the realtor texts that a buyer asked for a recurring cleaner. Lee quotes the buyer at $175 for a first visit, books the visit, and thanks the realtor after the visit without sharing the buyer’s address or price. Of the 15 laundromat flyers, two people text for quotes. One books. The flyer and the partnership both produced conversations because Lee asked permission and stayed inside the real offer.

If Lee had printed 500 flyers with a wrong phone number, the whole batch would have been waste. If Lee had paid the realtor $40 in cash with no written terms, the realtor’s office rules might have been broken. The modest ask and the thank-you were enough.

## Common mistakes

Printing flyers with a wrong phone number wastes the whole batch. Leaving flyers without permission can get you banned from the only board in town. Putting circulars in mailboxes can create legal trouble. Asking a partner to “send everyone” without saying what you clean leads to bad-fit referrals. Paying a secret referral fee can put the partner at risk with their employer.

Do not tape flyers to a client’s door after a visit. Do not use a before photo of a messy kitchen as the flyer image. Do not promise same-day service on a flyer if your calendar cannot support it. Do not leave a stack and never return to see whether the business still wants it.

Another mistake is treating every referred inquiry as a must-book job. A partner may send a move-out clean you do not offer. Decline kindly and thank the partner anyway. A further mistake is sharing the new client’s price with the partner as a courtesy. The partner needs to know whether the job was a fit, not the household’s private details.

## Business scenario

A landlord offers to put your flyer in every mailbox of a 24-unit building if you give tenants 15 percent off and pay the landlord $25 for each booked unit. The landlord says “everyone does it.”

You do not put flyers in mailboxes. You ask whether a small stack may sit in the office if the office allows it. You do not agree to a secret $25 fee. You say that if a thank-you is ever offered, the terms would need to be written down and checked against local rules and the landlord’s own policies. You also do not promise 15 percent off without checking that the reduced price still covers the visit.

The landlord says the office can hold ten cards, and no payment is needed. You leave the cards with your two-town area and the tasks you decline, including biohazard and construction dust. A tenant later calls. You quote a standard visit. You thank the landlord for allowing the cards, without reporting the tenant’s price.

If you had stuffed the mailboxes, you might have reached more doors and also created a legal problem. Allowed placement is slower. It is the placement you can repeat next month.

## Close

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
  {
    id: "m07-l04",
    moduleId: "m07",
    slug: "before-and-after-photos-and-honest-proof",
    title: "Before-and-after photos and honest proof",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 4,
    body: `## Learning objectives

- Ask permission before photographing a client’s home or office.
- Take before-and-after photos that show the same area, light, and angle.
- Remove or avoid private details such as mail, faces, screens, and addresses.
- Use photos as proof of a real visit, not as a staged advertisement.
- Keep quality-note photos separate from any photo you might publish.

Photos can show the work. They can also mislead, expose a private home, or create a promise you cannot repeat. Honest proof is a record of a real job, taken with permission, shown without private details, and described in plain language. This lesson covers when to photograph, what to leave out of the frame, and how to use a before-and-after pair without staging a mess or inventing a result.

## Practical explanation

A finished kitchen can help a stranger understand what a standard visit includes. A messy “before” shot can also embarrass a client, reveal how they live, or suggest that every home arrives in that condition. Marketing photos are not the same as job notes. A photo you take to document a chip on a tub is for the client file. A photo you post on a listing is a public statement. Treat those as two different permissions.

Ask before you take either kind. Some clients are glad to have a quality photo. Some do not want a camera in the home at all. A no is a complete answer. You can still clean the home. You can still send a written completion note.

If a client says yes to job notes and no to marketing, follow both answers. Do not assume that a thank-you text is permission to post. Get a clear yes for any public use, and keep a copy of that yes in the client file.

Photograph the same spot before and after. Stand in the same place. Use similar light. Do not move clutter out of the before shot and then claim the clutter was cleaned. Do not dirty a surface for the camera. Do not use a filter that changes color, shine, or the look of a finish. Do not crop out a remaining problem and present the room as fully done if it is not.

Show work you actually sell. If your standard visit does not include interior windows, do not post a window photo as if it were part of the standard visit. Caption the photo with the real task: “Kitchen counters and sink after a standard visit,” not “whole-home transformation.”

Avoid private details. Check the frame for mail, medication, family photos, school papers, computer screens, license plates visible through a window, and house numbers. If a detail cannot be removed without misleading the photo, do not use the photo publicly. Faces of clients, children, or neighbors do not belong in marketing photos unless you have specific permission, and even then caution is wise.

Store photos in a place you control. Do not leave client-home photos in a shared album that other people can open. Delete photos the client asked you not to keep, after any agreed job-note period. If you are unsure how long to keep job photos or what a privacy promise on your site should say, get professional review.

## Worked example

These numbers are hypothetical. They describe a small route, not a marketing result.

You finish 6 visits in a week. You ask each client whether you may take job-note photos of finished rooms. Four clients say yes. Two say no. You take no photos in the two homes that declined.

Of the four who allowed job notes, you ask one additional question: may a pair of kitchen photos be used on your listing if mail and personal items are kept out of the frame? One client says yes. You take a before photo of the counters from the doorway, clean the kitchen, and take the after photo from the same doorway. A stack of mail is visible in the first shot. You retake both photos after asking the client to move the mail, or you skip public use. You do not edit the mail out and leave a blank smear that looks like damage.

You post the permitted pair with the caption: “Counters and sink after a standard kitchen clean. Results vary with the starting condition.” You do not write “every home will look like this.” You do not name the client or the street. The other three job-note sets stay in the client files. The week produced one public pair and several private records. That is enough proof. Filling a gallery with photos you were not allowed to use would have been faster and wrong.

## Common mistakes

Photographing first and asking later puts the client in a corner. Using a client’s messy room as a joke in a caption damages trust even if the face is hidden. Staging a before shot by spreading dirt is dishonest. Posting only the after photo and calling it proof of a transformation leaves the viewer with no starting point. Using stock photos of a crew and a van you do not have sets a false picture of the business.

Another mistake is mixing quality documentation with marketing. A photo of a cracked tile belongs in the job file and in a message to the client. It does not belong on a flyer. A third mistake is leaving photos on a phone that a helper, a family member, or a repair shop can scroll. A fourth is promising a result in the caption that the photo does not show.

Do not photograph children, even if a parent is nearby, unless you have a specific reason and permission, and even then keep those photos out of marketing. Do not photograph a security keypad, a key, or an alarm panel. Do not use a before-and-after pair to shame a client who later leaves a critical review.

## Business scenario

You clean a small office after hours. The office manager asks for after photos of the restroom and the break room to show the landlord that the visit happened. You agree to job-note photos. You do not agree to post those photos on your public listing, because the manager did not give marketing permission and the office walls show a company logo and a staff whiteboard.

You take the photos after the clean. You check that the whiteboard notes are not readable. You send the photos only to the manager, with the date and the task list. The manager later asks if you can use the same photos in a flyer. You say you would need written permission from the business, and you would still crop the logo and the whiteboard. Until that permission exists, the photos stay private.

The landlord receives proof. Your listing does not gain a photo. Both outcomes can be correct. Proof for the person who hired you is not automatically proof for the public.

## Close

Write a two-question permission script: one question for job-note photos, and one question for any public use. Practice taking a before-and-after pair in a space you control, from the same doorway, with no private details in the frame. Decide where photos will be stored and who can open that folder. Use public photos only when the permission, the caption, and the frame are all honest. Proof is useful when a stranger can see real work without seeing a client’s private life.`,
    assignment:
      "Write a two-question permission script: one question for job-note photos and one question for public use. Then list five private details you will keep out of any marketing photo. Describe how you would take a before-and-after pair of a kitchen, including angle, light, and what you would do if the client declines photos. Note that job-note photos stay private unless public permission is given.",
    knowledgeCheck: [
      {
        prompt: "A client allows job-note photos but says you may not post them. What should you do?",
        choices: [
          "Post the after photo anyway, because the room looks clean",
          "Keep the photos in the client file and leave them off public pages",
          "Post the photos without the client’s name, which counts as permission",
          "Ask a neighbor to post the photos so your listing stays anonymous",
        ],
        answer: 1,
      },
      {
        prompt: "Which before-and-after practice is honest?",
        choices: [
          "Spreading extra dirt for the before shot so the after shot looks dramatic",
          "Using a filter that makes the floor look shinier than it is",
          "Photographing the same spot, light, and angle, and captioning the real task",
          "Cropping out a missed corner and calling the room fully finished",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: "m07-l05",
    moduleId: "m07",
    slug: "monthly-marketing-rhythm-for-a-solo-calendar",
    title: "A monthly marketing rhythm for a solo calendar",
    minutes: 16,
    accessTier: "essentials",
    sortOrder: 5,
    body: `## Learning objectives

- Put marketing on the same calendar as cleaning visits, with a monthly time cap.
- Repeat a small set of actions instead of starting a new campaign every week.
- Match marketing effort to open capacity so you do not book more work than you can finish.
- Review what produced conversations, and drop actions that produced none.
- Keep claims, photos, and review asks inside the honesty rules from earlier lessons.

Marketing for a solo cleaning business has to fit around paid visits. A monthly rhythm is a short, repeating set of actions: check the listing, follow up with partners, ask for honest reviews after good work, and send a small number of outreach notes. It is not a daily content job. If marketing eats the hours you need for cleaning, quoting, and rest, the calendar will look busy and the route will suffer.

## Practical explanation

A launch week, covered in the previous module, is a burst. After that, most solo cleaners need a quieter pattern. Clients still need quotes answered. Listings still go stale. Partners still forget a name they have not heard in two months. A monthly rhythm keeps those facts current without turning every evening into marketing.

Write the rhythm on the calendar. If it is not scheduled, it will lose to the next supply run. Give it a time cap you can keep, such as one weekday evening and one weekend hour. The exact hours will depend on your route. The point is a cap. Marketing without a cap expands to fill the worry of an empty day.

Match the rhythm to capacity. If next month already holds as many visits as you can finish well, marketing can shrink to listing checks and partner thank-yous. If next month has open days, marketing can include a few outreach notes and a listing refresh. Booking past capacity creates late arrivals and weak visits, which undo the marketing.

Keep the list short enough to finish.

Check every public listing. Confirm the phone number, service area, hours, and services. Remove a town you no longer serve. Test the website form if you have one. Update photos only if you have new photos you are allowed to use.

Review the quote log and the inquiry log. Follow up on quiet quotes using the habit from the previous module. Count how many inquiries became visits. You do not need a complicated dashboard. You need to know which actions started conversations.

Contact partners you already have: a realtor, a property manager, a laundromat that allowed a card stack. Thank them for any referral. Ask whether they still want cards. Do not add five new partners every month if you have not followed up with the first three.

Ask for reviews or referrals only from clients who received good work, using the no-pressure rules from the client-care module. One or two asks in a month can be enough. Do not ask every client every month.

Send a small number of outreach notes to people who already know you or to local contacts who serve households. Rewrite the notes in your own voice. Respect a no.

Restock printed cards if you use them. Check that the phone number is correct before you print more.

At the end of the month, write three lines: what you did, what conversations started, and what you will repeat. Drop an action that took time and produced nothing for two months, unless it is a listing you must keep accurate.

## Worked example

These numbers are hypothetical. They show a time budget, not a required schedule.

You can work 22 hours a week on visits and travel. In a four-week month that is 88 hours of route time if every week is full. You set a marketing cap of 4 hours for the month, about 1 hour a week.

Week 1: 45 minutes checking the listing, the website form, and the quote log. You follow up on two quiet quotes. Week 2: 40 minutes visiting one partner and replacing a card stack at a laundromat that already said yes. Week 3: 50 minutes sending six outreach notes to people who know your work, and asking one satisfied client whether they want to leave a review. Week 4: 45 minutes counting inquiries, thanking a partner who sent a referral, and writing the three-line review.

The month used about 3 hours, under the 4-hour cap. Two inquiries became first visits. You do not add a new social channel just because the month felt quiet. You repeat the actions that produced the two conversations. If the route is full next month, you keep the listing check and the partner thank-you, and you pause extra outreach.

If you had spent 4 hours a week on marketing, you would have used 16 hours, nearly two full route days. Those hours might have produced more messages. They would also have reduced the time available to finish the visits that make a review honest.

## Common mistakes

Starting a new marketing project every week, such as a new logo, a new platform, or a new flyer design, burns the month without creating conversations. Checking messages only when you feel like it lets listing inquiries go cold. Marketing hard while the calendar is already full creates jobs you cannot keep. Copying a large company’s content calendar ignores the fact that you are also the person holding the mop.

Another mistake is measuring the month only by posts published. A post that nobody needed is not progress. A conversation that became a well-finished visit is progress. A third mistake is letting a listing sit with an old phone number because updating it felt like admin. A fourth is asking for reviews in a burst at month end, including clients who complained that week.

Do not buy ads, reviews, or follower counts to make the month look active. Do not claim a full calendar if you have open days. Do not skip the monthly review because the cleaning itself went fine. The review is how you decide what to repeat.

## Business scenario

You look at next month and see 6 open visit slots. Your monthly review shows that partner referrals produced two of last month’s first visits, while a neighborhood app post produced none. A realtor who used to send occasional names has not heard from you in ten weeks.

You keep the 4-hour cap. You spend part of it on a short visit to the realtor, with updated cards and a one-paragraph description of what you clean and what you decline. You send four outreach notes to past one-time clients who said they might want another clean, using a plain check-in rather than a discount blast. You do not reprint 200 flyers. You do not open three new listings.

The realtor later texts that a buyer asked for a recurring cleaner. You quote the buyer. One past client books a single visit. The open slots are not all filled, and that is acceptable. The rhythm used the hours on the actions that had already produced conversations. Next month you will look again.

## Close

Put a monthly marketing block on your calendar with a time cap. Write a checklist: listing facts, quote follow-up, partner check-in, honest review or referral asks, a few outreach notes, and a three-line review. Run the checklist once this month. Repeat what produced conversations. Pause extra outreach when the route is full. A solo calendar stays healthy when marketing is a small, repeating habit beside the work itself.

## Module summary

This module covered the public face of a small cleaning business. A simple website should tell a stranger what you clean, where you work, what a typical visit includes, and how to ask for a quote. Local listings need accurate names, areas, hours, and review practices that follow platform rules. Flyers and partnerships work when placement is allowed and the partner relationship is respectful. Before-and-after photos need permission, honest framing, and a hard line between private job notes and public proof. A monthly marketing rhythm puts those tools on a solo calendar with a time cap, a capacity check, and a short review of what produced conversations.

Use the pieces together. A listing with a wrong number wastes a flyer. A photo without permission can undo a good website. A marketing burst that fills the calendar past capacity creates the late visits and missed rooms that no caption can hide. Keep the public facts true, the proof honest, and the monthly hours small enough that the cleaning still gets done well.`,
    assignment:
      "Write a monthly marketing checklist with a time cap that fits your real week. Include listing checks, quote follow-up, one partner check-in, honest review or referral asks, a small number of outreach notes, and a three-line month-end review. Note how the checklist would shrink if next month’s route is already full. Do not include paid reviews, fake urgency, or claims you cannot support.",
    knowledgeCheck: [
      {
        prompt: "Why should a solo cleaner put a time cap on monthly marketing?",
        choices: [
          "Because marketing is optional and listings never need to be checked",
          "Because marketing hours have to fit around visits, quoting, and rest",
          "Because a time cap lets you skip follow-up on quiet quotes",
          "Because platforms require every cleaner to advertise for the same number of hours",
        ],
        answer: 1,
      },
      {
        prompt: "Next month’s calendar is already full, and a monthly review shows partner referrals produced recent first visits. What is the better marketing choice?",
        choices: [
          "Add extra outreach and book past capacity so the month looks busy",
          "Stop checking the listing, because a full calendar makes accuracy unnecessary",
          "Keep listing checks and partner thank-yous, and pause extra outreach",
          "Buy reviews so the listing looks active while you are busy cleaning",
        ],
        answer: 2,
      },
    ],
  },
];
