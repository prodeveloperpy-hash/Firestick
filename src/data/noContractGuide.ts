import type { Post } from "./posts";

const url = "https://tvpackages.uk/blog/tv-without-a-contract-uk";
const title = "TV Without a Contract: Every UK Option";
const cover = "/images/blog/tv-without-a-contract-uk.webp";
const coverUrl = `https://tvpackages.uk${cover}`;
const coverAlt = "Smart TV showing BBC iPlayer, ITVX, Netflix, Prime Video and Sky apps for TV without a contract in the UK";
const description =
  "TV without a contract in the UK: compare Freeview, Freesat, Freely, NOW, Sky Stream rolling plans, streaming apps and IPTV, with costs, catches and TV licence rules.";

// Shown on the page and repeated in the FAQ schema, so the two always match.
const faqs: [string, string][] = [
  [
    "Can I get TV in the UK without a contract?",
    "Yes. You can use free platforms such as Freeview, Freesat and Freely, pay-monthly streaming memberships such as NOW and the main streaming apps, or take a 31-day rolling plan on services like Sky Stream. Rolling plans usually cost more per month than a fixed minimum term.",
  ],
  [
    "What is the cheapest way to get TV with no contract?",
    "Freeview, Freesat and Freely carry no monthly subscription, so after the cost of any equipment they are the cheapest route. Remember that a TV licence is still needed to watch live TV on any channel or service, and to use BBC iPlayer.",
  ],
  [
    "Is NOW the same as Sky?",
    "NOW is owned by Sky and gives contract-free access to Sky content through an app or streaming device. It is not the same as a full Sky package: you choose individual memberships such as Entertainment, Cinema or Sports and can cancel when you like.",
  ],
  [
    "Can I watch Premier League football without a contract?",
    "Yes, through pay-as-you-go routes. NOW lists a Sports month membership at £34.99 with no contract and a Sports day membership at £14.99. TNT Sports matches are available through its own streaming subscription. Prices and rights change, so check the provider before you pay.",
  ],
  [
    "Do I still need a TV licence if I have no TV contract?",
    "Yes, if you watch live TV on any channel or streaming service, or use BBC iPlayer at all. A colour TV licence costs £180 a year from 1 April 2026. You do not need one if you only watch on-demand content from other services and never watch live or use iPlayer.",
  ],
  [
    "How much notice do I need to give on a rolling TV plan?",
    "It depends on the provider. Sky's 31-day rolling subscriptions require 31 days' notice to cancel, while NOW memberships can be cancelled at any time. Always check the notice period and whether a plan auto-renews before you sign up.",
  ],
  [
    "Does IPTV come with a contract?",
    "It varies by provider. Some IPTV services sell monthly plans and others sell longer terms at a lower monthly price. Check the plan length, renewal terms and refund policy before paying, and make sure the provider is a transparent, identifiable business.",
  ],
];

const buttons = [
  { label: "Contact Our Team", href: "/contact" },
  { label: "Check The Packages", href: "/packages", secondary: true },
];

export const noContractGuide: Post = {
  slug: "tv-without-a-contract-uk",
  image: cover,
  imageAlt: coverAlt,
  imageRatio: "16 / 9",
  title,
  seoTitle: "TV Without a Contract: Every UK Option | TVPackages.uk",
  ogTitle: "TV Without a Contract: Every UK Option",
  ogDescription: description,
  excerpt: description,
  category: "Guide",
  date: "2026-12-15",
  readTime: "9 min read",
  author: "TVPackages.uk Editorial Team",
  keywords: ["TV without a contract", "TV no contract UK", "no contract TV UK", "NOW vs Sky Stream rolling"],
  body: [
    {
      type: "callout",
      variant: "answer",
      title: "Quick answer",
      text: "You can get TV in the UK without signing a long contract in four ways: free platforms (Freeview, Freesat and Freely), pay-monthly memberships such as [NOW](https://www.nowtv.com/), rolling 31-day plans on services like [Sky Stream](https://www.sky.com/), and streaming apps you can cancel at any time. The cheapest is free TV, and the most flexible for sport is usually a day or month pass. The catch is that rolling plans usually cost more each month than a fixed term.",
    },
    {
      type: "p",
      text: "With price rises landing every spring, more households are asking whether they really need to be tied in for 18 or 24 months. This guide compares every realistic no-contract route, shows what each costs and where it falls short, and helps you pick the one that fits how you actually watch. If you are currently on Sky, our guide to [cancelling Sky and switching to IPTV](/blog/cancel-sky-switch-iptv-uk) covers the exit process.",
    },
    {
      type: "callout",
      variant: "warn",
      title: "Check prices before you pay",
      text: "Prices and terms change often. The figures below were taken from provider pages on 15 December 2026, so confirm them before you pay.",
    },
    { type: "toc" },
    { type: "h2", text: "What Does \"No Contract\" Actually Mean?", id: "what-it-means" },
    {
      type: "p",
      text: "The phrase covers three different things, and mixing them up is how people end up paying more than they planned.",
    },
    {
      type: "table",
      head: ["Type", "What it means", "Example"],
      rows: [
        ["No subscription at all", "Nothing to pay monthly, only equipment", "Freeview, Freesat, Freely"],
        ["Pay-monthly, cancel any time", "Auto-renews each month until you stop it", "NOW memberships, streaming apps"],
        ["Rolling plan with notice", "31-day term, usually with notice to cancel", "Sky Stream rolling subscriptions"],
      ],
    },
    {
      type: "p",
      text: "A fourth category is the short minimum term, such as a 6-month saver that is cheaper per month but locks you in for that period. It is not truly contract-free, so read the small print.",
    },
    { type: "h2", text: "Every No-Contract TV Option in the UK", id: "options" },
    { type: "h3", text: "Option 1: Freeview (Free, Aerial-Based)" },
    {
      type: "p",
      text: "[Freeview](https://www.freeview.co.uk/) gives you around 70 free channels through an aerial with no monthly fee, as we explain in our comparison of [Freeview vs IPTV](/blog/freeview-vs-iptv-uk). You only pay for the TV or box.",
    },
    {
      type: "ul",
      items: [
        "**Cost:** Free after equipment.",
        "**Good for:** Households who mainly watch BBC, ITV, Channel 4 and Channel 5.",
        "**Catch:** No live Premier League or premium sport, and a TV licence is still required.",
      ],
    },
    { type: "h3", text: "Option 2: Freesat (Free, Satellite-Based)" },
    {
      type: "p",
      text: "[Freesat](https://www.freesat.co.uk/) also carries free channels without monthly fees or contracts. Satellite can give better reception than an aerial in areas with a weak terrestrial signal.",
    },
    {
      type: "ul",
      items: [
        "**Cost:** Free after the dish and box.",
        "**Good for:** Homes with poor aerial reception.",
        "**Catch:** Upfront equipment cost and, in some homes, dish installation.",
      ],
    },
    { type: "h3", text: "Option 3: Freely (Free, Broadband-Based)" },
    {
      type: "p",
      text: "[Freely](https://www.freely.co.uk/) streams the main public service channels over your broadband instead of an aerial, and needs no subscription. It is built into a growing range of smart TVs.",
    },
    {
      type: "ul",
      items: [
        "**Cost:** Free on a compatible TV or device.",
        "**Good for:** Broadband households who want free TV without an aerial.",
        "**Catch:** Needs a compatible TV and a stable connection.",
      ],
    },
    { type: "h3", text: "Option 4: Broadcaster Apps (BBC iPlayer, ITVX and More)" },
    {
      type: "p",
      text: "Catch-up apps from the main broadcasters, such as [BBC iPlayer](https://www.bbc.co.uk/iplayer) and [ITVX](https://www.itv.com/), cost nothing to use. You do not need a licence for on-demand content from other services, but you do need one for anything on BBC iPlayer and for any live viewing.",
    },
    { type: "h3", text: "Option 5: NOW (Sky Content, Pay Monthly)" },
    {
      type: "p",
      text: "[NOW](https://www.nowtv.com/) is Sky's contract-free service. It streams Sky content to a smart TV, Fire Stick, games console or phone with no dish and no long commitment. NOW lists these fully flexible prices on its site:",
    },
    {
      type: "table",
      head: ["Membership", "Monthly price"],
      rows: [
        ["Entertainment", "£7.99"],
        ["Entertainment and HBO Max", "£9.99"],
        ["Cinema", "£9.99"],
        ["Sports (all Sky Sports)", "£34.99, or £14.99 for a day"],
      ],
    },
    {
      type: "p",
      text: "NOW also runs cheaper 6-month \"saver\" bundles that carry a minimum term, which is useful if you are happy to commit briefly but not truly contract-free. After the minimum term, memberships auto-renew at the standard price.",
    },
    {
      type: "ul",
      items: [
        "**Good for:** People who want Sky shows, films or football without a long contract, and who can pause between seasons.",
        "**Catch:** Sports memberships do not include Sky Box Office events, and the monthly total can climb quickly if you stack memberships.",
      ],
    },
    { type: "h3", text: "Option 6: Sky Stream and Sky Glass on a Rolling Plan" },
    {
      type: "p",
      text: "You can also get Sky itself without a dish. [Sky Stream](https://www.sky.com/) plugs into your TV over Wi-Fi, and Sky offers a 31-day rolling subscription alongside a 24-month minimum term on its Ultimate TV tier. Essential TV can likewise be taken on a 24-month term or a 31-day rolling subscription.",
    },
    {
      type: "ul",
      items: [
        "**Cost:** From around £15 a month on a 24-month term. The rolling version costs more.",
        "**Good for:** Households that want the full Sky experience with an exit route.",
        "**Catch:** Rolling plans need 31 days' notice, and add-ons such as ad skipping and Ultra HD are charged extra.",
      ],
    },
    { type: "h3", text: "Option 7: Streaming Apps and Sports Add-Ons" },
    {
      type: "p",
      text: "Netflix, Disney+, Prime Video and similar services all run on monthly billing with no minimum term. For sport, [TNT Sports](https://www.tntsports.co.uk/) streams through the HBO Max app on a monthly subscription, and discovery+ has also carried TNT Sports. Stacking apps can work out cheaper than a bundle if you only subscribe for the months you want, then cancel.",
    },
    { type: "h3", text: "Option 8: IPTV Subscriptions" },
    {
      type: "p",
      text: "IPTV delivers live channels and on-demand content over your broadband. Plan lengths vary: some providers sell monthly plans, others offer longer terms at a lower monthly price. If you are new to the idea, read our [beginner's guide to IPTV](/blog/guide) and [how IPTV works](/how-it-works).",
    },
    {
      type: "p",
      text: "Before you pay anyone, check the plan length, the renewal terms, the refund policy and who actually runs the service. A provider you cannot identify, or a price that looks too good for the channels on offer, is a red flag. You can see what we offer on our [packages page](/packages).",
    },
    {
      type: "cta",
      text: "Want a flexible IPTV plan with a team you can actually reach? [Contact our team](/contact) or [check the packages](/packages).",
      buttons,
    },
    { type: "h2", text: "No-Contract TV Compared", id: "comparison" },
    {
      type: "table",
      head: ["Option", "Typical cost", "Commitment", "Live Premier League", "Best for"],
      rows: [
        ["Freeview", "Free after equipment", "None", "No", "Main five channels"],
        ["Freesat", "Free after equipment", "None", "No", "Weak aerial areas"],
        ["Freely", "Free on compatible TV", "None", "No", "Free streaming TV"],
        ["NOW", "£7.99 to £34.99 a month", "Cancel any time", "Yes (Sports)", "Flexible Sky content"],
        [
          "Sky Stream rolling",
          "From about £15 and up, rolling costs more",
          "31-day, 31 days' notice",
          "Yes (add-on)",
          "Full Sky, with an exit",
        ],
        ["Streaming apps", "Varies by app", "Cancel any time", "Via add-ons", "Pick and mix"],
        ["IPTV", "Varies by provider", "Check plan length", "Check provider", "Wide channel choice"],
      ],
    },
    { type: "h2", text: "Do You Still Need a TV Licence?", id: "tv-licence" },
    {
      type: "p",
      text: "Yes, in most cases. A [TV licence](https://www.tvlicensing.co.uk/) covers watching live TV on any channel, pay TV service or streaming service, plus everything on BBC iPlayer. A colour licence costs £180 a year from 1 April 2026, and the government says no decisions have been taken on changing the rules. You do not need a licence if you only watch on-demand content from other services and never watch live or use iPlayer. This is general information, so check the official TV Licensing guidance for your situation.",
    },
    { type: "h2", text: "Hidden Catches to Watch For", id: "hidden-catches" },
    {
      type: "checklist",
      tone: "con",
      items: [
        "**Auto-renewal.** Monthly memberships keep billing until you cancel.",
        "**Saver deals.** Cheaper months often come with a minimum term, then jump to the standard price.",
        "**Notice periods.** A 31-day rolling plan is flexible, but you still need to give 31 days' notice.",
        "**Mid-term price rises.** Even on rolling plans, prices can change, so keep an eye on your bill.",
        "**Add-on creep.** Ad-free, 4K and extra memberships can double the headline price.",
        "**Equipment costs.** Free platforms still need a compatible TV, aerial, dish or box.",
        "**Sports rights shifting.** Which service shows which match changes by season, so check before you commit.",
      ],
    },
    { type: "h2", text: "Which No-Contract Option Is Right for You?", id: "which-option" },
    {
      type: "table",
      head: ["If you are...", "Consider"],
      rows: [
        ["Happy with the main channels and want to pay nothing", "Freeview, Freesat or Freely"],
        ["A casual football fan who watches a few games", "NOW Sports day pass, or a month pass in busy periods"],
        ["A movie fan", "NOW Cinema or a rotating streaming app"],
        ["A family wanting lots of channels and kids' content", "Sky Stream rolling, or a flexible IPTV plan"],
        ["Leaving Sky but wanting more than free TV", "NOW, streaming apps or IPTV"],
        ["Travelling or moving often", "App-based services that run on any device"],
      ],
    },
    {
      type: "p",
      text: "If you want to watch on several screens at once, see our guide to [using IPTV on multiple devices](/blog/iptv-multiple-devices-uk). For choosing hardware, compare a [Fire Stick vs an Android box](/blog/fire-stick-vs-android-box-iptv-uk) and check our [supported devices](/devices). Football fans can also see our [sports channel overview](/services/sports).",
    },
    { type: "h2", text: "Frequently Asked Questions", id: "faqs" },
    { type: "faq", items: faqs },
    { type: "h2", text: "Not Sure Which Route Suits You?", id: "get-help" },
    {
      type: "p",
      text: "Tell us what you watch, how many screens you use and what you pay now, and the TVPackages.uk team will point you to a sensible setup on WhatsApp with no obligation. See our [FAQs](/faqs) or get in touch.",
    },
    {
      type: "cta",
      text: "Ready to choose? [Contact our team](/contact) or [check the packages](/packages) to find the right plan.",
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
        datePublished: "2026-12-15",
        dateModified: "2026-12-15",
        author: { "@type": "Organization", name: "TVPackages.uk Editorial Team", url: "https://tvpackages.uk" },
        publisher: {
          "@type": "Organization",
          name: "TVPackages.uk",
          url: "https://tvpackages.uk",
          logo: { "@type": "ImageObject", url: "https://tvpackages.uk/logo-mark.svg" },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        keywords: ["TV without a contract", "TV no contract UK", "no contract TV UK", "NOW vs Sky Stream rolling"],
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
          { "@type": "ListItem", position: 3, name: "TV Without a Contract", item: url, image: coverUrl },
        ],
      },
    ],
  },
};
