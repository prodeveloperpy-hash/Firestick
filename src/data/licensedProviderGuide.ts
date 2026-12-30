import type { Post } from "./posts";

const url = "https://tvpackages.uk/blog/is-your-iptv-provider-licensed-uk";
const title = "Is Your IPTV Provider Licensed? 7 Questions to Ask Before You Pay";
const cover = "/images/blog/is-your-iptv-provider-licensed-uk.webp";
const coverUrl = `https://tvpackages.uk${cover}`;
const coverAlt = "Is Your IPTV Provider Licensed";
const description =
  "Is your IPTV provider licensed? Ask these 7 questions about the company, rights, price, payment and support before you pay, plus red flags to avoid.";
const ogDescription =
  "A plain-English checklist for UK viewers: who is selling, where the rights come from, what the price says, and how to pay safely.";
const keywords = [
  "licensed IPTV provider UK",
  "is my IPTV legal",
  "legal IPTV provider checklist",
  "how to check IPTV provider",
];

// Shown on the page and repeated in the FAQ schema, so the two always match.
const faqs: [string, string][] = [
  [
    "Is there an official register of licensed IPTV providers in the UK?",
    "We are not aware of one public register that lists every IPTV reseller. Ofcom publishes a lookup of the TV broadcasters it licenses, but that covers channel operators rather than resellers. You still need to check who is selling to you and ask how they obtain their content rights.",
  ],
  [
    "Can I get in trouble for using an unlicensed IPTV service?",
    "The Federation Against Copyright Theft (FACT) says people who use illegal streaming services are breaking the law and may face prosecution, and it has contacted more than 1,000 UK viewers with warnings. Reports also say most enforcement is aimed at sellers rather than viewers. This is general information, not legal advice.",
  ],
  [
    "Does a UK company number or address prove a provider is licensed?",
    "No. A registered company shows that someone is accountable and can be contacted, which is worth checking. It does not show that the company holds the rights to the channels it sells.",
  ],
  [
    "Does a free trial mean an IPTV service is licensed?",
    "No. A trial shows that the stream works, not that the content is licensed. Judge the provider on who it is, how it explains its content rights, how you pay and what its written terms say.",
  ],
  [
    "What is the safest way to pay an IPTV provider?",
    "Pay by credit or debit card directly to the provider, so you can use Section 75 or chargeback if something goes wrong. According to Which?, Section 75 covers credit card purchases over £100, chargeback covers debit cards and smaller amounts, and a claim usually has to start within 120 days. Payment routes that cannot be reversed leave you without that safety net.",
  ],
  [
    "Is a jailbroken or loaded Fire Stick illegal?",
    "Reports say it is not technically illegal to own a modified Fire Stick, but using one to stream paywalled content for free is against the law. Police and FACT have targeted sellers of loaded devices, so treat a pre-configured stick that promises everything as a warning sign.",
  ],
  [
    "What should I do if my current IPTV service fails these questions?",
    "Stop any recurring payments, keep your receipts and messages, and contact your card provider if you paid by card and have lost money. Change any password you reused, and move to a service that can answer the seven questions. If you are worried about your own legal position, speak to a qualified adviser.",
  ],
];

const buttons = [
  { label: "Contact Our Team", href: "/contact" },
  { label: "Check The Packages", href: "/packages", secondary: true },
];

export const licensedProviderGuide: Post = {
  slug: "is-your-iptv-provider-licensed-uk",
  image: cover,
  imageAlt: coverAlt,
  imageRatio: "16 / 9",
  title,
  breadcrumbName: title,
  seoTitle: "Is Your IPTV Provider Licensed? 7 Questions to Ask",
  ogTitle: "Is Your IPTV Provider Licensed? Ask These 7 Questions First",
  ogDescription,
  excerpt: description,
  category: "Guide",
  date: "2026-12-30",
  readTime: "8 min read",
  author: "TVPackages.uk",
  keywords,
  body: [
    {
      type: "callout",
      variant: "answer",
      title: "Short answer",
      text: "A licensed IPTV provider can tell you who it is, how it gets the right to show its channels, and how to reach it if something goes wrong. If a seller cannot answer the seven questions below in plain words, do not pay. IPTV itself is legal technology. What matters is whether the content is licensed. This guide is general information, not legal advice.",
    },
    { type: "toc" },
    { type: "h2", text: "The 7 Questions at a Glance", id: "at-a-glance" },
    {
      type: "table",
      head: ["#", "Question", "Good sign", "Warning sign"],
      rows: [
        ["1", "Who is selling this?", "A named, checkable business with real contact details", "Anonymous brand, chat-widget-only contact"],
        ["2", "Where do the channels come from?", "Plain answers about rights and suppliers", "Vague replies, or a refusal to answer"],
        ["3", "Does the price add up?", "Priced in line with what licensed TV costs", "\"Everything\" for a fraction of licensed prices"],
        ["4", "How do you pay?", "Card payment direct to the provider", "Only payments that can't be reversed"],
        ["5", "How is it delivered?", "An app or login you set up yourself", "A pre-loaded or \"fully loaded\" device"],
        ["6", "What do the terms say?", "Written terms, refund and cancellation rules", "No terms, or terms you can't find"],
        ["7", "What if it disappears?", "Monthly plans, a fallback, clear support", "Big upfront payments, no recourse"],
      ],
    },
    { type: "h2", text: "Why This Matters to You, Not Just the Seller", id: "why-it-matters" },
    {
      type: "p",
      text: "For years the focus was on sellers. That has widened. FACT says it has sent warnings to more than 1,000 UK viewers and that end users of illegal streaming services are breaking the law and may face prosecution ([Choose](https://www.choose.co.uk/news/2025/fact-warns-illegal-streaming-users/)). FACT has also said viewers may be liable for criminal offences, including under Section 11 of the Fraud Act 2006 ([Broadband TV News](https://www.broadbandtvnews.com/2025/12/27/fact-warns-illegal-streamers-following-joint-investigation-with-police/)). You can read the original statement on the [FACT website](https://www.fact-uk.org.uk/fact-warns-illegal-streamers-following-joint-investigation-with-police/).",
    },
    {
      type: "p",
      text: "Reports also say most policing is aimed at providers rather than users, and that one provider took its platform down without warning, leaving customers with no legal recourse to reclaim their money. The same report cites [Crimestoppers](https://crimestoppers-uk.org/keeping-safe/online-safety/streaming-online-know-the-risks) data that about five million users of illegal streaming sticks experienced fraud, a virus or data theft in 2024 ([Yahoo News](https://www.yahoo.com/news/article/fire-stick-illegal-streaming-amazon-caught-police-105030118.html)).",
    },
    {
      type: "p",
      text: "So there are two risks: a legal one, and a practical one where you pay, the service vanishes and nobody answers. The seven questions test both.",
    },
    { type: "h2", text: "Question 1: Who Is Actually Selling This, and Can You Verify Them?", id: "question-1" },
    { type: "p", text: "Start with the business, not the channel list. Before you pay, look for:" },
    {
      type: "ul",
      items: [
        "A company name that matches the website, the terms and the payment page.",
        "Registered business details you can check. For a UK-registered company, search the name on [Companies House](https://find-and-update.company-information.service.gov.uk/) and confirm the address.",
        "A real way to reach a person, such as a UK contact page or support number, and not just a chat widget.",
        "Terms and privacy pages that you can read before buying.",
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: "Limit of this check",
      text: "A registered company proves someone is accountable. It does not prove that the company holds the rights to what it sells. Treat it as the first filter, not the finish line.",
    },
    { type: "h2", text: "Question 2: Where Do the Channels and Rights Come From?", id: "question-2" },
    {
      type: "p",
      text: "This is the question that separates providers. A licensed service can explain, in plain language, how it is allowed to supply its channels. Some are run by broadcasters or telecoms companies, and some resell content from licensed suppliers. Either way, \"we can't say\" or silence is not an answer.",
    },
    { type: "p", text: "Useful things to ask:" },
    {
      type: "ul",
      items: [
        "Which company supplies your channels, and is it your own business or a reseller?",
        "Do you hold an agreement to distribute the channels you sell, including sport?",
        "How many of the channels are UK channels, and how are the others licensed?",
      ],
    },
    {
      type: "p",
      text: "On the last point, be careful with big headline numbers. A House of Lords Library briefing says there were over 250 non-public-service television channels available in the UK in 2024 ([Lords Library](https://lordslibrary.parliament.uk/broadcasting-recent-developments-in-the-uk/)). A claim of tens of thousands of channels, \"all UK sport\" included, is a reason to ask questions, not a selling point.",
    },
    {
      type: "p",
      text: "Ofcom publishes a [lookup of the TV broadcasters it licenses](https://www.ofcom.org.uk/tv-radio-and-on-demand/digital-tv/current-licensees). It covers channel operators, not resellers, so use it to understand who licenses channels, not as a list of approved IPTV sellers.",
    },
    { type: "h2", text: "Question 3: Does the Price Make Sense?", id: "question-3" },
    {
      type: "p",
      text: "Licensed TV has a real cost. [Sky Sports](https://www.sky.com/), [TNT Sports](https://www.tntsports.co.uk/) and the main streaming services each charge tens of pounds a month for sport, and a licensed provider cannot undercut the rights it has to pay for. If a service promises all the sport, all the films and thousands of channels for far less than one licensed sport pass, something in the chain is not paid for.",
    },
    {
      type: "p",
      text: "Work it out before you buy: add up what you would pay the licensed providers for the channels you actually watch, then compare. A gap that large is the answer to question 2. Our guide on [Freeview versus IPTV](/blog/freeview-vs-iptv-uk) shows what you can already watch for free.",
    },
    { type: "h2", text: "Question 4: How Do You Pay, and What Protection Do You Get?", id: "question-4" },
    { type: "p", text: "Payment is where you keep or lose your safety net. Which? explains the two routes:" },
    {
      type: "ul",
      items: [
        "**Section 75** makes your credit card company jointly liable with the seller for a breach of contract or misrepresentation, for credit card purchases over £100. It generally needs the payment to go directly to the supplier, and intermediaries such as payment processors can break the chain ([Which?](https://www.which.co.uk/consumer-rights/regulation/section-75-of-the-consumer-credit-act-aZCUb9i8Kwfa)).",
        "**Chargeback** is a voluntary card scheme that covers debit cards and smaller amounts. It is not enshrined in law, and a claim usually has to be submitted within 120 days ([Which?](https://legalservice.which.co.uk/consumer/problems-with-shopping/section-75-chargeback/)).",
      ],
    },
    {
      type: "p",
      text: "In practice, pay by card directly to the named provider. If a seller will only take payments that cannot be reversed, you have no route to a refund if the service stops. That is our reading of how these protections work, not a guarantee of any claim.",
    },
    { type: "h2", text: "Question 5: How Is the Service Delivered to You?", id: "question-5" },
    {
      type: "p",
      text: "A provider can deliver service through an app you install from the official app store, a login and password, or a playlist or portal address entered into a player. A player app such as an IPTV player does not include channels. The subscription does. Our [IPTV guide](/blog/guide) explains the difference and the [devices page](/devices) lists what works.",
    },
    {
      type: "p",
      text: "Be wary of \"loaded\" devices. Reports say it is not technically illegal to own a modified Fire Stick, but using one to stream paywalled content for free is against the law, and police and FACT have targeted the sellers of these devices (Yahoo Sport). If you want a Fire Stick, buy a normal one and install the apps yourself. Our [Fire Stick vs Android box guide](/blog/fire-stick-vs-android-box-iptv-uk) covers the options.",
    },
    { type: "h2", text: "Question 6: What Do the Terms, Refund Policy and Support Say?", id: "question-6" },
    { type: "p", text: "Read the written terms before you pay. You are looking for:" },
    {
      type: "ul",
      items: [
        "Who the contracting company is.",
        "What the plan includes, how long it lasts and how it renews.",
        "How to cancel, and what refund you can expect.",
        "How support works and how quickly it replies.",
      ],
    },
    {
      type: "p",
      text: "A service that has no terms, or that only offers support through an anonymous messaging account with no company name, should make you pause. Test any trial properly. Our [free trial guide](/blog/how-to-get-an-iptv-free-trial-firestick-uk) explains what to check, but remember that a trial proves the stream works, not that it is licensed.",
    },
    { type: "h2", text: "Question 7: What Happens If It Disappears Tomorrow?", id: "question-7" },
    { type: "p", text: "Assume the answer might be \"nothing, and no refund\". Plan for it:" },
    {
      type: "checklist",
      items: [
        "Choose a monthly plan over a long one paid upfront while you are still testing.",
        "Keep a free fallback. [Freeview](https://www.freeview.co.uk/) and [Freely](https://www.freely.co.uk/) cover more than most people expect.",
        "Keep your receipts, order emails and support messages.",
        "Know your card payment rights before you need them.",
      ],
    },
    { type: "h2", text: "Red Flags and What to Ask", id: "red-flags" },
    {
      type: "table",
      head: ["Warning sign", "Why it matters", "Ask this instead"],
      rows: [
        ["\"All sport, all films, thousands of channels\" for a very low price", "Licensed rights cost far more than that", "Which companies supply the sport channels?"],
        ["No company name or contact beyond a chat box", "You cannot hold anyone to account", "What is your registered company name?"],
        ["Sells a \"fully loaded\" device", "Police and FACT target these sellers", "Can I install the apps myself?"],
        ["Only accepts payments that can't be reversed", "No refund route if it stops", "Can I pay by card?"],
        ["Refuses to answer questions about content rights", "Vague answers are a pattern, not an accident", "Can you explain how you hold the rights?"],
        ["Pushes long plans and urgency", "You carry the loss if it vanishes", "Is there a monthly option?"],
        ["Promotes workarounds to avoid blocking", "Suggests the content is not authorised", "How is the service delivered?"],
      ],
    },
    { type: "h2", text: "A Checklist You Can Send to Any Provider", id: "checklist" },
    { type: "p", text: "Copy this and send it before you pay:" },
    {
      type: "ol",
      items: [
        "What is your registered company name and address?",
        "Which companies supply your channels, and do you hold the rights to distribute them?",
        "How many channels are UK channels, and how are the others licensed?",
        "Can I pay by card directly to your company?",
        "How do I install the service on my own device?",
        "Where are your terms, refund policy and support hours?",
        "If the service stops, what happens to my payment?",
      ],
    },
    {
      type: "p",
      text: "You can put the same seven questions to TVPackages.uk through our [contact page](/contact). Our [how it works](/how-it-works) page, [FAQs](/faqs) and [packages](/packages) set out the details, and our [terms](/terms) are public.",
    },
    {
      type: "cta",
      text: "Want answers before you pay? [Contact our team](/contact) or [check the packages](/packages).",
      buttons,
    },
    { type: "h2", text: "Frequently Asked Questions", id: "faqs" },
    { type: "faq", items: faqs },
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: title,
        description,
        image: { "@type": "ImageObject", url: coverUrl, width: 1672, height: 941, caption: coverAlt },
        thumbnailUrl: coverUrl,
        inLanguage: "en-GB",
        datePublished: "2026-12-30",
        dateModified: "2026-12-30",
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: "TVPackages.uk", url: "https://tvpackages.uk" },
        publisher: { "@type": "Organization", name: "TVPackages.uk", url: "https://tvpackages.uk" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://tvpackages.uk/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://tvpackages.uk/blog" },
          { "@type": "ListItem", position: 3, name: title, item: url, image: coverUrl },
        ],
      },
      {
        "@type": "FAQPage",
        image: coverUrl,
        mainEntity: faqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  },
};
