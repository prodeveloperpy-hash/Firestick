import type { Post } from "./posts";

const url = "https://tvpackages.uk/blog/freeview-vs-iptv-uk";
const title = "Freeview vs IPTV UK: What's the Difference and Which Is Right for You?";
const cover = "/images/blog/freeview-vs-iptv-uk.webp";
const coverUrl = `https://tvpackages.uk${cover}`;
const coverAlt = "Freeview aerial box next to Smart TV streaming IPTV in UK living room";
const description =
  "Freeview vs IPTV UK: understand the key differences in cost, channels, setup and future-proofing, and find out which option suits your household in 2026.";

// Shown on the page and repeated in the FAQ schema, so the two always match.
const faqs: [string, string][] = [
  [
    "What is the difference between Freeview and IPTV?",
    "Freeview delivers live TV over a rooftop aerial using digital terrestrial television (DTT) signals. IPTV delivers live and on-demand TV over your broadband connection. Freeview is free after hardware costs, while IPTV requires a monthly subscription but offers a significantly wider channel selection including live sports, international content and on-demand libraries.",
  ],
  [
    "Is IPTV better than Freeview UK?",
    "It depends on your viewing habits. Freeview is completely free and works without broadband, making it ideal for viewers who primarily watch the main five channels. IPTV gives you hundreds of additional channels, including live sports, international programming and on-demand content, for a monthly fee. For anyone who wants more than what Freeview offers, IPTV is typically the better option.",
  ],
  [
    "Do I need the internet to use Freeview?",
    "Standard Freeview does not require an internet connection. It works purely through an aerial. Freeview Play, the catch-up and on-demand service layer, does require broadband to access iPlayer, ITVX and All 4. IPTV requires a broadband connection to function at all.",
  ],
  [
    "Will Freeview be switched off in the UK?",
    "The UK government published a Media Green Paper in June 2026 consulting on a future DTT switch-off. No firm date has been confirmed, but the direction of travel points toward a transition to IPTV in the mid-2030s. The BBC's licence for the Freeview HD multiplex is currently set to expire at the end of 2030, and Freely is being positioned as the free-to-air IPTV replacement.",
  ],
  [
    "What internet speed do I need for IPTV?",
    "A minimum of 10 Mbps is recommended for HD streaming on a single device. For 4K content, 25 Mbps or above is advisable. If you plan to stream on multiple devices simultaneously, 50 Mbps or above will give a more stable experience.",
  ],
  [
    "Can I get Sky Sports on Freeview?",
    "No. Sky Sports channels are not available on Freeview. Access to Sky Sports requires a Sky subscription, a NOW TV pass, or an IPTV service that carries live sports channels.",
  ],
  [
    "What is Freely and is it replacing Freeview?",
    "Freely is an IPTV-based free-to-air platform from Everyone TV, the same organisation that runs Freeview and Freesat. It streams BBC, ITV, Channel 4 and Channel 5 over broadband rather than through an aerial, and is free to use on compatible Smart TVs. It currently runs alongside Freeview rather than replacing it, but is widely expected to become the standard free-TV platform as the UK transitions away from aerial broadcast in the coming years.",
  ],
];

const buttons = [
  { label: "Contact Our Team", href: "/contact" },
  { label: "Check The Packages", href: "/packages", secondary: true },
];

export const freeviewGuide: Post = {
  slug: "freeview-vs-iptv-uk",
  image: cover,
  imageAlt: coverAlt,
  imageRatio: "16 / 9",
  title,
  seoTitle: "Freeview vs IPTV UK: What's the Difference? | TVPackages.uk",
  ogTitle: "Freeview vs IPTV UK: What's the Difference?",
  ogDescription: description,
  excerpt: description,
  category: "Guide",
  date: "2026-12-07",
  readTime: "8 min read",
  author: "TVPackages.uk Editorial Team",
  body: [
    {
      type: "p",
      text: "If you have ever flicked through Freeview's 70-odd channels and wondered whether you are missing out, you are not alone. IPTV (television delivered over your broadband connection rather than a rooftop aerial) has become the dominant way UK households access TV. According to a June 2026 UK government report, 77% of UK households (22.6 million homes) already have some form of IPTV. Yet Freeview remains a staple in millions of living rooms.",
    },
    {
      type: "p",
      text: "So which is right for you? This guide explains exactly how each technology works, compares them honestly on cost, channels, setup and future-proofing, and helps you decide, without the sales pitch.",
    },
    {
      type: "callout",
      variant: "tip",
      title: "Read next",
      text: "For a broader overview of how IPTV works, see our [What Is IPTV? A Beginner's Guide](/blog/guide).",
    },
    { type: "toc" },
    { type: "h2", text: "What Is Freeview?", id: "what-is-freeview" },
    {
      type: "p",
      text: "Freeview is the UK's main free-to-air digital television platform. It delivers live channels through a rooftop or loft aerial using digital terrestrial television (DTT) signals, the same type of transmission that replaced analogue TV at the UK's digital switchover in 2012.",
    },
    {
      type: "p",
      text: "**How it works:** A signal is broadcast from transmitters across the country, picked up by your aerial, and decoded by either a built-in Freeview tuner in your TV or a separate set-top box. No internet connection is required for the core service.",
    },
    {
      type: "p",
      text: "**What you get:** Around 70 free-to-air channels, including BBC One, BBC Two, ITV, Channel 4, Channel 5 and their associated spin-off channels (BBC Three, E4, 5Action, ITV2 and so on), plus several radio stations. Freeview Play, available on compatible TVs and boxes, adds an on-demand catch-up layer connecting to BBC iPlayer, ITVX, All 4 and My5. That layer does require broadband.",
    },
    {
      type: "p",
      text: "**Cost:** Free, once you own a compatible TV or set-top box. A basic Freeview box costs from around £20; a Freeview Play recorder with hard drive starts from roughly £130.",
    },
    { type: "p", text: "**Coverage:** Freeview's aerial network reaches over 99% of UK households." },
    { type: "h2", text: "What Is IPTV?", id: "what-is-iptv" },
    {
      type: "p",
      text: "IPTV (Internet Protocol Television) delivers live television, on-demand content and catch-up over your broadband connection rather than through an aerial or satellite dish. Think of it as streaming TV: not just Netflix-style on-demand, but live channels delivered in real time via the internet.",
    },
    {
      type: "p",
      text: "UK IPTV services range from large licensed providers (Sky Stream, NOW TV, BT TV, Virgin TV Go) to specialist subscription services aimed at cord-cutters who want more channels than Freeview offers, including live sports, international content and premium movie channels.",
    },
    { type: "p", text: "For a detailed breakdown of how IPTV works, [see our dedicated guide](/how-it-works)." },
    {
      type: "p",
      text: "**What you get:** Hundreds to thousands of channels depending on the plan, including all Freeview channels, live sports (Sky Sports, TNT Sports), international channels and extensive on-demand libraries. Multi-device streaming and Electronic Programme Guides (EPG) are standard features on reputable services.",
    },
    {
      type: "p",
      text: "**Cost:** A subscription is required, typically starting from around £6 to £15 per month for a mid-range service.",
    },
    {
      type: "p",
      text: "**What you need:** A broadband connection (minimum 10 Mbps for HD, 25 Mbps for 4K), a compatible device (Smart TV, Amazon Fire Stick, Android TV box, tablet or phone), and in some cases a dedicated IPTV app or set-top box.",
    },
    { type: "h2", text: "Freeview vs IPTV: Head-to-Head Comparison", id: "comparison" },
    {
      type: "table",
      head: ["Feature", "Freeview", "IPTV"],
      rows: [
        ["Delivery method", "Aerial (DTT signal)", "Broadband internet"],
        ["Monthly cost", "Free (after hardware)", "Subscription required"],
        ["Channels available", "~70 free channels", "Hundreds to thousands"],
        ["Live sports", "No (basic free channels only)", "Yes (Sky Sports, TNT Sports etc.)"],
        ["International channels", "Very limited", "Extensive, including Arabic, South Asian, European"],
        ["On-demand / catch-up", "Freeview Play (broadband needed)", "Included in most plans"],
        ["Internet required", "No (Freeview Play: Yes)", "Yes"],
        ["Setup", "Aerial connection + TV/box", "Broadband + compatible device"],
        ["Contract", "None", "Varies, often no long contract"],
        ["4K content", "Limited", "Available on many services"],
        ["Multi-device streaming", "No", "Yes (plan-dependent)"],
        ["Future-proofing", "At risk (DTT switch-off under consultation)", "The long-term UK TV direction"],
      ],
    },
    { type: "h2", text: "Channel Comparison: What Does Each Platform Actually Offer?", id: "channels" },
    { type: "h3", text: "What You Get on Freeview" },
    {
      type: "p",
      text: "Freeview's 70+ channels cover the main UK public service broadcasters and a range of free entertainment channels. Highlights include:",
    },
    {
      type: "ul",
      items: [
        "BBC One, Two, Three, Four, News, Parliament and regional variations",
        "ITV, ITV2, ITV3, ITV4, ITVBe",
        "Channel 4, E4, More4, Film4",
        "Channel 5, 5Star, 5Action, 5Select",
        "Dave, Really, Yesterday, Drama, Quest and other free entertainment channels",
      ],
    },
    {
      type: "callout",
      variant: "warn",
      title: "What Freeview does not offer",
      text: "Live sports beyond basic free-to-air coverage (some football, athletics), no premium movie channels, no international language content, and no Sky channels whatsoever.",
    },
    { type: "h3", text: "What You Get With IPTV" },
    {
      type: "p",
      text: "A reputable IPTV subscription includes everything on Freeview, plus significantly more. A typical mid-range plan provides:",
    },
    {
      type: "checklist",
      items: [
        "All Freeview channels (delivered via broadband rather than aerial)",
        "Sky Sports 1 to 9, TNT Sports (live Premier League, Champions League, F1)",
        "Sky Cinema, Sky Atlantic, Sky Max",
        "International channels across dozens of languages",
        "On-demand libraries covering films and series",
        "EPG (programme guide) across all channels",
      ],
    },
    {
      type: "p",
      text: "If live sport is a priority, particularly football, cricket or Formula 1, Freeview simply cannot provide it on its free-to-air channels. IPTV is the only route to that content without taking out a full Sky or Virgin Media contract.",
    },
    { type: "h2", text: "Who Should Stick With Freeview?", id: "stick-with-freeview" },
    { type: "p", text: "Freeview remains an excellent choice if:" },
    {
      type: "checklist",
      items: [
        "You mainly watch the BBC, ITV, Channel 4 and Channel 5 and their associated channels",
        "You have no interest in live sports beyond occasional free-to-air coverage",
        "You prefer to pay nothing on a monthly basis",
        "Your broadband connection is unreliable or slow",
        "You live in a rural area with limited superfast broadband options",
        "You are on a tight budget and the hardware cost is a one-off outlay you can manage",
      ],
    },
    {
      type: "p",
      text: "For many households, particularly older viewers or those who primarily watch the main five channels, Freeview is perfectly adequate. There is nothing wrong with using it, and the picture quality on a modern Freeview tuner is sharp.",
    },
    { type: "h2", text: "Who Should Consider IPTV?", id: "consider-iptv" },
    { type: "p", text: "IPTV is worth exploring if:" },
    {
      type: "checklist",
      items: [
        "You want live sports (football, cricket, F1, boxing) without paying £60 to £100 per month for a full Sky package",
        "You or your family watch international or foreign-language content",
        "You have cancelled or are thinking of [switching from Sky to IPTV](/blog/cancel-sky-switch-iptv-uk) and want a more affordable alternative",
        "You want to watch TV on multiple devices (phones, tablets, laptops), not just the living-room set",
        "You travel frequently and want your UK TV content accessible abroad",
        "You want on-demand films and series beyond what BBC iPlayer and ITVX offer",
      ],
    },
    {
      type: "p",
      text: "IPTV does not replace Freeview's aerial broadcast: it supplements or replaces it over broadband. If your broadband connection is reliable and you want more than 70 channels, IPTV is a sensible upgrade.",
    },
    { type: "h2", text: "What About Freely? The IPTV Platform Designed to Replace Freeview", id: "freely" },
    {
      type: "p",
      text: "One platform sits squarely between the two: Freely, operated by Everyone TV (the same organisation behind Freeview and Freesat).",
    },
    {
      type: "p",
      text: "Freely is an IPTV-based free-to-air platform. It streams BBC, ITV, Channel 4 and Channel 5 (the same channels as Freeview) over broadband rather than an aerial. All the main public service channels are available, and the platform is built into a growing range of Smart TVs.",
    },
    {
      type: "p",
      text: "Crucially, Freely is free to use. There is no subscription. You simply need a compatible TV and a broadband connection.",
    },
    {
      type: "p",
      text: "**Why does Freely matter?** It is widely regarded as the long-term successor to Freeview as the UK moves away from aerial-based DTT broadcasting. The UK government's June 2026 Media Green Paper opened consultation on a future DTT switch-off, and the BBC's Freeview HD multiplex licence is currently due to expire at the end of 2030. Freely is designed to ensure households currently relying on Freeview can transition to broadband TV without losing access to public service content.",
    },
    {
      type: "p",
      text: "For viewers who only want the core public service channels and do not want to pay a subscription, Freely is worth bookmarking. For those who want sports, international content and an extensive channel lineup, a paid IPTV service remains the step up.",
    },
    { type: "h2", text: "Setup: What Does Each One Require?", id: "setup" },
    { type: "h3", text: "Setting Up Freeview" },
    {
      type: "ol",
      items: [
        "Connect a TV aerial (rooftop or loft) to your TV or set-top box",
        "Run an auto-scan to find channels",
        "Done: no account, no login, no subscription",
      ],
    },
    { type: "p", text: "For Freeview Play (catch-up and on-demand):" },
    {
      type: "ol",
      items: [
        "Connect your TV or box to your broadband router via Wi-Fi or ethernet",
        "Sign in or create a free account on the services you want (iPlayer, ITVX etc.)",
      ],
    },
    { type: "h3", text: "Setting Up IPTV" },
    {
      type: "ol",
      items: [
        "Ensure you have a suitable broadband connection (10 Mbps+ for HD)",
        "Choose a compatible device. A [Fire Stick vs Android Box comparison](/blog/fire-stick-vs-android-box-iptv-uk) can help here",
        "Download the IPTV app or install the service on your device",
        "Subscribe to a plan and log in",
        "Browse channels through the EPG. You are typically up and running within minutes",
      ],
    },
    {
      type: "p",
      text: "IPTV setup is straightforward on a modern device. The main requirement is a stable broadband connection. If your broadband drops frequently or sits below 10 Mbps consistently, picture quality will suffer.",
    },
    {
      type: "cta",
      text: "[Browse our available IPTV packages](/packages) to see what plans suit your household.",
      buttons,
    },
    { type: "h2", text: "The Future: Is Freeview Going Away?", id: "future" },
    {
      type: "p",
      text: "This question is no longer hypothetical. The UK government's Media Green Paper, published on 23 June 2026, formally opened consultation on a future DTT switch-off: the end of aerial-based broadcast television. The consultation ran until 31 August 2026.",
    },
    { type: "p", text: "Key points from the government's position:" },
    {
      type: "ul",
      items: [
        "A full transition to IPTV depends on the UK's digital infrastructure reaching the necessary coverage and reliability levels",
        "77% of UK households already have IPTV in some form, suggesting the technology base is maturing",
        "The BBC's licence for the Freeview HD multiplex is due to expire at the end of 2030",
        "Freely is positioned as the transition pathway for Freeview users who cannot or do not want to pay for a subscription service",
      ],
    },
    {
      type: "p",
      text: "No firm switch-off date has been set. But the direction of travel is clear: aerial-based Freeview is a legacy technology that the UK is in the process of moving beyond. IPTV, whether free (via Freely) or paid (via subscription services), is the medium-term and long-term standard.",
    },
    {
      type: "p",
      text: "For viewers who want to future-proof their setup without committing to a long contract, exploring IPTV now makes practical sense. Our team is happy to help: [get in touch via WhatsApp](/contact) for personalised guidance.",
    },
    { type: "h2", text: "Freeview vs IPTV: Quick Decision Guide", id: "decision-guide" },
    { type: "h3", text: "Keep Freeview if" },
    {
      type: "checklist",
      items: [
        "You mainly watch the BBC, ITV, Channel 4 and Channel 5",
        "You want zero monthly cost",
        "Your broadband is unreliable",
      ],
    },
    { type: "h3", text: "Move to IPTV if" },
    {
      type: "checklist",
      items: [
        "You want live sports or international channels",
        "You want to watch on multiple devices",
        "You are already paying for Sky or Virgin and want to cut costs",
        "You want to future-proof your TV setup",
      ],
    },
    { type: "h3", text: "Consider Freely if" },
    {
      type: "checklist",
      items: [
        "You only want the public service channels for free",
        "You have a compatible Smart TV and reliable broadband",
        "You want a no-subscription path away from a traditional aerial",
      ],
    },
    { type: "h2", text: "Frequently Asked Questions", id: "faqs" },
    { type: "faq", items: faqs },
    { type: "h2", text: "Ready to Explore IPTV?", id: "ready" },
    {
      type: "p",
      text: "If you are thinking of making the switch, or just want to understand your options before the Freeview landscape changes further, the TVPackages.uk team is here to help. We provide personalised guidance via WhatsApp with no obligation.",
    },
    {
      type: "cta",
      text: "Take a look at our [FAQs](/faqs) or [contact us directly](/contact) to find the right plan for your household.",
      buttons,
    },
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
        datePublished: "2026-12-07",
        dateModified: "2026-12-07",
        author: { "@type": "Organization", name: "TVPackages.uk Editorial Team", url: "https://tvpackages.uk" },
        publisher: {
          "@type": "Organization",
          name: "TVPackages.uk",
          url: "https://tvpackages.uk",
          logo: { "@type": "ImageObject", url: "https://tvpackages.uk/logo-mark.svg" },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        keywords: ["Freeview vs IPTV UK", "IPTV vs Freeview UK", "is IPTV better than Freeview UK"],
        inLanguage: "en-GB",
        url,
        isPartOf: { "@type": "Blog", name: "TVPackages.uk Blog", url: "https://tvpackages.uk/blog" },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        image: coverUrl,
        inLanguage: "en-GB",
        mainEntity: faqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://tvpackages.uk/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://tvpackages.uk/blog" },
          { "@type": "ListItem", position: 3, name: "Freeview vs IPTV UK", item: url, image: coverUrl },
        ],
      },
    ],
  },
};
