import type { Locale } from "@/i18n/config";

/**
 * Every word on the marketing site, in both languages.
 *
 * The English object defines the shape; the Arabic one is typed against it,
 * so a missing or misspelled key is a compile error rather than a blank
 * heading discovered in production. Entries marked TODO are placeholders
 * waiting on real information from the business.
 */

/*
 * Note the absence of `as const`. The English object is the schema, so its
 * values must widen to `string`; frozen literals would make every Arabic
 * line a type error for not being identical to its English counterpart.
 */
const en = {
  nav: {
    home: "Home",
    howItWorks: "How it works",
    solutions: "Solutions",
    forRestaurants: "For restaurants",
    successStories: "Success stories",
    careers: "Careers",
    writing: "Writing",
    contact: "Contact",
    bookDemo: "Book a demo",
    switchLanguage: "العربية",
    switchLanguageLabel: "Switch to Arabic",
    menu: "Menu",
  },

  home: {
    metaTitle: "Sofra — Pay at the table in Jordan",
    metaDescription:
      "Sofra lets restaurant guests in Jordan scan a QR code at their table, see the bill, split it and pay from their phone. No app, no account, and no change to your till.",
  },

  /** Where we are, written out. Not assembled from config, because a city
   *  name is a word in a language, not a value to interpolate. */
  locationLine: "Amman, Jordan",

  tagline: "Order. Dine. Pay when you're ready.",

  hero: {
    headline: "Stay for the conversation.",
    headlineAccent: "Not the card machine.",
    body: "Guests scan the code on the table, see the bill as it grows, split it however suits them, and pay from their phone. No app. No account.",
    primaryCta: "Book a demo",
    secondaryCta: "See how it works",
  },

  trust: {
    title: "Built on payment infrastructure you already trust",
    /** TODO: replace with real partners, once contracts are signed. */
    partners: [
      { name: "Visa", note: "Cards" },
      { name: "Mastercard", note: "Cards" },
      { name: "Apple Pay", note: "Wallets" },
      { name: "Google Pay", note: "Wallets" },
      { name: "CliQ", note: "Instant transfer" },
      { name: "JoPACC", note: "Jordan payments" },
    ],
  },

  howItWorks: {
    eyebrow: "How it works",
    title: "Five steps, and four of them already happen",
    body: "Sofra changes one moment of the meal: the end. Everything before it stays exactly as your restaurant runs today.",
    readMore: "Read the long version",
    steps: [
      {
        title: "Scan the table QR",
        body: "Each table has its own code. Scanning it tells us exactly which bill to open — no table number to repeat, nothing to download.",
      },
      {
        title: "Browse the menu",
        body: "The full menu on their phone, with photos, prices and allergens, in English or Arabic.",
      },
      {
        title: "Order from your waiter",
        body: "Nothing changes for your floor staff. They take the order and ring it up exactly as they do today.",
      },
      {
        title: "View your bill",
        body: "Every item appears on the guest's phone as it is added, with the running total always current.",
      },
      {
        title: "Pay when you're ready",
        body: "Whole bill, split evenly, or just their own share — settled in seconds, with a receipt by email.",
      },
    ],
  },

  stats: [
    { value: "30s", label: "From asking for the bill to walking out" },
    { value: "0", label: "Apps for guests to install" },
    { value: "1 month", label: "Free trial for new restaurants" },
  ],

  forRestaurants: {
    eyebrow: "For restaurants",
    title: "Better experiences. Faster turnover.",
    body: "The slowest part of service is the part nobody enjoys. Removing it gives you back tables and gives your team back their evening.",
    benefits: [
      {
        title: "Turn tables faster",
        body: "The ten minutes between asking for the bill and walking out collapses to about thirty seconds. On a busy night that is extra covers, not just a nicer experience.",
      },
      {
        title: "Give your staff their time back",
        body: "No walking back for the card machine, no splitting a bill six ways at the table. Your team spends that time on service instead.",
      },
      {
        title: "Keep your existing setup",
        body: "Your till, your workflow, your staff training. Sofra handles payment and leaves everything else alone.",
      },
      {
        title: "See what happens after service",
        body: "Average spend, table turnover, tips and payment times, per branch and per shift.",
      },
    ],
  },

  forGuests: {
    title: "Split the bill. Not the relationship.",
    benefits: [
      {
        title: "No app, no account",
        body: "It opens in the browser. Nothing to install, nothing to sign up for.",
      },
      {
        title: "Split without the maths",
        body: "Evenly, by item, or any amount. Everyone pays their own way at once.",
      },
      {
        title: "Tip if you want to",
        body: "Suggested amounts or a custom figure. Never added without asking.",
      },
      {
        title: "A receipt every time",
        body: "Emailed instantly, so nobody keeps a paper copy in their wallet.",
      },
    ],
  },

  dashboard: {
    eyebrow: "For your floor",
    title: "Your tables, as your staff already picture them",
    body: "A plan of the dining room on any screen in the restaurant: which tables are open, what each one owes, and what has already been paid. No new hardware, no new habits.",
    points: [
      "Add, rename and remove tables yourself",
      "Print a fresh QR code for any table in seconds",
      "Watch payments land while service is still running",
    ],
  },

  faq: {
    title: "Questions",
    entries: [
      {
        question: "What is Sofra?",
        answer:
          "Sofra is a pay-at-table service for restaurants and cafes in Jordan. Guests scan a QR code on their table, see their bill on their phone, split it with the people they are dining with, and pay without waiting for a card machine.",
      },
      {
        question: "Do guests need to download an app?",
        answer:
          "No. Sofra opens in the phone's browser when the QR code is scanned. There is no app to install and no account to create.",
      },
      {
        question: "Does the restaurant need to change its till or POS system?",
        answer:
          "No. Sofra sits alongside the restaurant's existing system. Waiters take orders and ring them up exactly as they do today. Sofra only replaces the moment of payment.",
      },
      {
        question: "How does bill splitting work?",
        answer:
          "Guests can pay the whole bill, split it evenly between a number of people, or pay a specific amount. Each share is reserved as it is claimed, so two people can pay at the same time without either overpaying.",
      },
      {
        question: "Which payment methods are supported?",
        answer:
          "Card payments, along with Apple Pay and Google Pay. Support for CliQ, Jordan's instant bank transfer system, is planned.",
      },
      {
        question: "Is Sofra available in Arabic?",
        answer:
          "Yes. The whole experience — menu, bill, splitting and receipts — is available in Arabic and English, and the guest chooses which they prefer.",
      },
      {
        question: "How long does it take to set up?",
        answer:
          "A single branch can be running the same day. We create the restaurant, add its tables, and send printed QR codes for each one.",
      },
      {
        question: "What does Sofra cost?",
        answer:
          "New restaurants start with a one-month free trial. Pricing after that depends on the number of branches and tables. Contact us for a quote.",
      },
    ],
  },

  cta: {
    title: "Good meals should end naturally.",
    body: "One month free for new restaurants. We set up your branch, add your tables and send printed codes — usually the same day.",
    action: "Talk to us",
  },

  footer: {
    assurances: [
      "No app. No account.",
      "Pay when you're ready.",
      "Made for groups.",
      "Digital receipts every time.",
    ],
    product: "Product",
    company: "Company",
    rights: "All rights reserved.",
    prototype: "Prototype build — not yet processing live payments.",
  },

  howItWorksPage: {
    metaTitle: "How it works",
    metaDescription:
      "How pay-at-table works, step by step: what the QR code on the table actually contains, where the bill comes from, how splitting avoids double payment, and what a restaurant has to do to start.",
    eyebrow: "How it works",
    title: "A code on the table. Nothing else changes.",
    intro:
      "This page is the long answer. It covers what the guest sees, what the code actually is, how the bill reaches the phone, and what your restaurant has to do on the first day. If you only want the short version, it is five steps — and four of them already happen in your dining room today.",

    guestTitle: "What the guest does",
    guestIntro:
      "Start to finish, from the guest's side. Nothing here requires them to have used Sofra before, or to be told how it works by your staff.",
    guestSteps: [
      {
        title: "They scan the code",
        body: "Every table has its own printed code. The phone's camera opens it — no app, no scanner, nothing to download.",
        detail:
          "Because the code belongs to one table, nobody has to say which table they are on. Scanning is the answer to that question.",
      },
      {
        title: "The menu opens",
        body: "The full menu, with photos, prices and allergen notes, in Arabic or English — the guest picks.",
        detail:
          "It is a read-only menu. Guests browse and decide; they do not order through it. Your waiters stay the ones taking orders.",
      },
      {
        title: "They order from your waiter",
        body: "Exactly as they always have. The waiter writes it down, rings it into your till, and service carries on.",
        detail:
          "This is the deliberate part. Nothing about how your floor runs has to change for Sofra to work, which is why it can start on a Thursday night.",
      },
      {
        title: "The bill builds on their phone",
        body: "Each item appears as it is added, with a running total that is always current.",
        detail:
          "No refresh, no asking for the bill. By the time they want to leave, they have already seen what they owe.",
      },
      {
        title: "They pay, split and tip",
        body: "Whole bill, even split, or their own share — settled in seconds, with a receipt by email.",
        detail:
          "Four people can pay at once from four phones. The table is marked settled the moment the last share clears.",
      },
    ],

    codeTitle: "What the QR code actually is",
    codeBody: [
      "It is worth being precise about this, because it is the part people usually get wrong. The QR code does not hold the bill. It cannot — a printed code is fixed ink, and it cannot change between courses.",
      "What it holds is a short web address carrying a token unique to one table: something like sofra.jo/t/ab12cd. The token is random and long enough that it cannot be guessed, and it means nothing on its own. Opening it asks our server one question: which table is this?",
      "The server answers with the restaurant, the branch and the table, then looks up whatever bill is currently open on it. Table 6 and table 7 carry different codes pointing at different tables, which is why each one needs its own printed card.",
      "A code can be revoked and reprinted at any time — if a card is photographed, stolen or simply worn out, the old token stops working the moment you replace it.",
    ],

    billTitle: "Where the bill comes from",
    billIntro:
      "This is the only part that depends on your restaurant, and there are three ways to do it. We start with whichever one fits what you already run, and move up later if it is worth it.",
    billTiers: [
      {
        name: "Your till talks to us",
        summary: "The fullest version, where your point-of-sale system has an interface we can read.",
        body: "When a waiter rings in a dish, it appears on the guest's phone within seconds, itemised. Splitting by item works, because we know what the items are. Payments are written back, so your till shows the table as settled without anyone re-keying it.",
      },
      {
        name: "A connector on site",
        summary: "For tills that keep their data locally and have no interface over the internet.",
        body: "A small piece of software runs on a machine in the restaurant, reads the open checks, and passes them up. Same experience for the guest. It needs a computer that stays on during service, and half an hour to install.",
      },
      {
        name: "Your staff send the bill",
        summary: "Works with any restaurant, on day one, with no integration at all.",
        body: "A member of staff opens a simple screen, types the amount owed for a table, and the guest's page shows it. Less automatic, and item-level splitting is not possible without the items — but the guest still pays from their phone without waiting, which is most of the value.",
      },
    ],
    billNote:
      "Most restaurants start on the third and never feel the need to move. We would rather you were running next week on something simple than waiting two months for an integration.",

    splitTitle: "How splitting avoids double payment",
    splitBody: [
      "Four people at one table can open the same bill, on four phones, in the same second. Something has to stop two of them paying for the same plate of food.",
      "Each share is reserved the moment it is claimed, before any money moves. What is left available is the total, minus what has been paid, minus what other people are holding right now. A reservation that is abandoned expires on its own and the amount returns to the pool.",
      "The result is that the arithmetic is never the guest's problem. The last person to pay sees exactly what remains, not a figure they have to work out.",
      "Jordanian dinars have three decimal places, which matters here more than it sounds. Ten dinars between three people is 3.333 each, leaving one fils unaccounted for. We give the remainder to a single share rather than rounding every share up — rounding up would collect more than the bill, which is not ours to collect.",
    ],

    setupTitle: "What happens on your first day",
    setupSteps: [
      {
        title: "We create your restaurant",
        body: "Branch, tables, and your own login. Half an hour, usually over a coffee in your dining room.",
      },
      {
        title: "We print your codes",
        body: "One card per table, in your colours, with your logo. Delivered or printed on site.",
      },
      {
        title: "We walk your floor team through it",
        body: "There is not much to learn, which is the point. Fifteen minutes before a service is enough.",
      },
      {
        title: "You run a real service",
        body: "We stay for it. Anything that goes wrong on the first night, we fix that week.",
      },
    ],

    safetyTitle: "What we never do",
    safetyPoints: [
      "We never ask a guest to create an account or hand over a phone number to see their bill.",
      "We never store card numbers. Payment details go straight to the payment provider and never touch our systems.",
      "We never add a fee to the guest's bill. Jordanian regulation does not permit surcharging, and we would not want to anyway.",
      "We never let a table's code be indexed by a search engine, or guessed from another table's code.",
      "We never take a tip the guest did not choose. Nothing is pre-selected.",
    ],

    ctaTitle: "See it on one of your own tables",
    ctaBody:
      "The fastest way to understand it is to watch a guest use it. We will set up a single table in your restaurant and let you try it through a real service, before anything is signed.",
    ctaAction: "Arrange a visit",
  },

  solutions: {
    metaTitle: "Solutions",
    metaDescription:
      "What Sofra covers: pay at table, bill splitting, a digital menu, a floor screen for staff, and a dashboard for owners managing tables, prices and QR codes across branches.",
    eyebrow: "Solutions",
    title: "One service, built around the end of the meal",
    intro:
      "Sofra is not a till, a menu platform or an ordering system, and it does not try to replace the ones you have. It takes the last ten minutes of a meal — the part nobody enjoys — and makes them disappear. Here is everything that involves.",
    statusNote:
      "Sofra is in build. What follows is what the first release covers; the free pilot month is how we prove it in your dining room rather than on this page.",

    featuresTitle: "What you get",
    features: [
      {
        name: "Pay at the table",
        body: "The core of it. A guest scans, sees their bill, and pays from their phone without waiting for anyone. Card, Apple Pay and Google Pay, with CliQ planned.",
        points: [
          "No app and no account for the guest",
          "Works on any phone with a camera and a browser",
          "The table is marked settled the moment payment clears",
        ],
      },
      {
        name: "Splitting and tips",
        body: "The feature guests remember. Split the whole bill evenly, pay for what you ordered, or put in any amount — several people at once, without anyone doing sums.",
        points: [
          "Shares are reserved as they are claimed, so nobody pays twice",
          "Tips are suggested, never pre-selected, and always optional",
          "Correct to the fils, with the remainder given to one share",
        ],
      },
      {
        name: "A menu on the phone",
        body: "The same code that opens the bill opens your menu: photos, prices, descriptions and allergen notes, in Arabic and English.",
        points: [
          "Read-only, so it never competes with your waiters",
          "Updated from your dashboard, live, with no reprinting",
          "The guest chooses the language, not the restaurant",
        ],
      },
      {
        name: "A screen for your floor",
        body: "A plan of the dining room on any screen in the restaurant. Which tables are open, what each owes, what has already been paid — while service is still running.",
        points: [
          "No new hardware: it runs in a browser on what you have",
          "Staff can send a bill to a table in two taps",
          "Payments appear as they land",
        ],
      },
      {
        name: "A dashboard for the owner",
        body: "Everything you control yourself, without ringing us. Tables, prices, menus, codes and staff accounts, across every branch.",
        points: [
          "Add, rename and remove tables, and reprint any code",
          "Change prices and menu items across one branch or all of them",
          "Separate logins for staff, managers and owners",
        ],
      },
      {
        name: "Receipts and reporting",
        body: "A receipt emailed to every guest, and the numbers behind the service for you.",
        points: [
          "Average spend, table turnover, tips and time to pay",
          "Broken down by branch and by shift",
          "Exportable, so your accountant does not have to ask us",
        ],
      },
    ],

    venuesTitle: "Who it fits",
    venues: [
      {
        name: "Full-service restaurants",
        body: "Where the bill is the bottleneck. Tables with four or more guests, long services, and a card machine that spends the evening walking around the room.",
      },
      {
        name: "Cafes and bakeries",
        body: "Fast turnover, small bills, and queues that build at the counter. The code moves payment to the table and keeps the till free.",
      },
      {
        name: "Groups with several branches",
        body: "One dashboard across all of them, with prices and menus managed centrally and numbers that compare branch against branch honestly.",
      },
      {
        name: "Shisha lounges and late venues",
        body: "Long sittings, groups that change through the evening, and bills that are split more often than not. The hardest case, and the one it helps most.",
      },
    ],

    notTitle: "What Sofra is not",
    notPoints: [
      "Not a till. Your point-of-sale system stays exactly where it is.",
      "Not an ordering app. Your waiters take the orders, as they do now.",
      "Not a delivery platform, and not a marketplace. We never stand between you and your guest.",
      "Not a percentage of your revenue. Restaurants pay a subscription, not a cut.",
    ],

    ctaTitle: "Start with one table",
    ctaBody:
      "A month free, set up by us, on as many or as few tables as you want. If it does not earn its place by the end of it, we take the cards back and nothing is owed.",
    ctaAction: "Talk to us",
  },

  successStories: {
    metaTitle: "Success stories",
    metaDescription:
      "How restaurants in Jordan use Sofra to turn tables faster, and what we measure with every partner.",
    eyebrow: "Success stories",
    title: "The restaurants writing this page",
    body: "Sofra is new, and we would rather show you an empty page than invent a customer. What follows is what we measure with every restaurant we work with, and the offer we are making to the first few.",
    measuredTitle: "What we measure, from day one",
    measured: [
      {
        metric: "Time to pay",
        body: "From the moment a guest opens the bill to the moment the payment clears. We report it per branch, per shift.",
      },
      {
        metric: "Table turnover",
        body: "Covers served per table per service, compared with the weeks before Sofra was installed.",
      },
      {
        metric: "Average tip",
        body: "Tipping is optional and never pre-selected, so the number is honest. We tell you what it actually is.",
      },
      {
        metric: "Staff time returned",
        body: "Trips to the card machine that no longer happen, counted and converted into minutes back on the floor.",
      },
    ],
    pilotTitle: "Be the first story on this page",
    pilotBody:
      "We are looking for a small number of restaurants in Amman to run Sofra through a full month of service. Free for that month, set up by us, with the results published here — yours to approve before a word goes live.",
    pilotPoints: [
      "One month free, with no card details taken",
      "We install it, print your codes and train your floor",
      "A written report at the end of the month, whether or not it worked",
      "You approve anything we publish about your restaurant",
    ],
    pilotCta: "Apply for the pilot",
    /**
     * TODO: real customer stories go here, once a restaurant has run a full
     * month and agreed in writing to be named. Each entry renders a card.
     * Never add an entry that a restaurant has not approved.
     */
    stories: [] as ReadonlyArray<{
      restaurant: string;
      location: string;
      summary: string;
      quote: string;
      attribution: string;
      results: ReadonlyArray<{ value: string; label: string }>;
    }>,
    emptyTitle: "No stories yet",
    emptyBody:
      "When our first restaurants finish their month, their results will appear here — named, dated and approved by them.",
  },

  careers: {
    metaTitle: "Careers",
    metaDescription:
      "Work on Sofra: pay-at-table software built in Amman for restaurants across Jordan.",
    eyebrow: "Careers",
    title: "Built in Amman, for the room next door",
    body: "We are a small team building payment software for restaurants we can walk to. That proximity is the point: we watch our product fail in real dining rooms and fix it the same week.",
    valuesTitle: "How we work",
    values: [
      {
        title: "Ship to a real table",
        body: "Nothing counts as finished until a guest has paid with it in a working restaurant during a busy service.",
      },
      {
        title: "Small team, whole problems",
        body: "You own a problem end to end — the design, the code, the failure at 9pm on a Thursday, and the fix.",
      },
      {
        title: "Arabic first, not Arabic later",
        body: "Half our guests read right to left. We build both directions at once, because retrofitting a language is how it ends up second-rate.",
      },
      {
        title: "Money deserves care",
        body: "We are moving other people's money in a currency with three decimal places. We test it like it matters, because it does.",
      },
    ],
    processTitle: "How hiring works",
    process: [
      {
        title: "A conversation",
        body: "Half an hour about what you have built and what you want to build next. No whiteboard.",
      },
      {
        title: "A real problem",
        body: "A small, paid piece of work from our actual backlog, done in your own time over a few days.",
      },
      {
        title: "A day with the team",
        body: "You meet everyone, we go to a restaurant together, and you decide as much as we do.",
      },
    ],
    openRolesTitle: "Open roles",
    /**
     * TODO: add real vacancies. Each entry renders a role card linking to the
     * contact page. An empty list shows the open-application panel instead.
     */
    openRoles: [] as ReadonlyArray<{
      title: string;
      type: string;
      location: string;
      body: string;
    }>,
    noRolesTitle: "Nothing open right now",
    noRolesBody:
      "We hire rarely and slowly. If you would work well here, write to us anyway — tell us what you have built and we will keep it on file properly, not in a folder nobody opens.",
    openApplicationCta: "Send an open application",
  },

  contact: {
    metaTitle: "Contact us",
    metaDescription:
      "Talk to Sofra about bringing pay-at-table to your restaurant in Jordan. One month free for new restaurants.",
    eyebrow: "Contact",
    title: "Let's talk about your dining room",
    body: "Tell us a little about your restaurant and we will come to you, set up one table, and let you try it through a real service before anything is agreed.",
    formTitle: "Send us a message",
    formNote:
      "This opens your email app with the message ready to send. Nothing is submitted to a server.",
    fields: {
      name: "Your name",
      restaurant: "Restaurant name",
      email: "Email address",
      phone: "Phone number",
      branches: "Number of branches",
      message: "What would you like to know?",
      optional: "optional",
    },
    submit: "Open in email",
    detailsTitle: "Or reach us directly",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Where we are",
    hoursLabel: "When we answer",
    hours: "Sunday to Thursday, 9am to 6pm (Amman time)",
    responseNote: "We answer every message within one working day.",
  },

  blog: {
    metaTitle: "Writing",
    metaDescription:
      "Plain explanations of pay-at-table, QR code payments in Jordan, and how restaurant bills get split.",
    title: "Writing",
    body: "Straight answers about paying at the table, written for restaurant owners and the people who eat in their dining rooms.",
    readingTime: "min read",
    backToWriting: "Back to writing",
    backToHome: "Back to home",
  },
};

/** The shape every locale must satisfy. */
type Dictionary = typeof en;

/**
 * Arabic.
 *
 * Written for a Jordanian restaurant owner, not translated word for word:
 * the English copy uses idioms that do not travel, so several lines say the
 * same thing a different way rather than saying it awkwardly.
 */
const ar: Dictionary = {
  nav: {
    home: "الرئيسية",
    howItWorks: "كيف تعمل",
    solutions: "الحلول",
    forRestaurants: "للمطاعم",
    successStories: "قصص نجاح",
    careers: "الوظائف",
    writing: "مقالات",
    contact: "تواصلوا معنا",
    bookDemo: "احجزوا عرضاً",
    switchLanguage: "English",
    switchLanguageLabel: "التبديل إلى الإنجليزية",
    menu: "القائمة",
  },

  home: {
    metaTitle: "سفرة — الدفع على الطاولة في الأردن",
    metaDescription:
      "سفرة تتيح لضيوف المطاعم في الأردن مسح رمز QR على طاولتهم، ورؤية الفاتورة وتقسيمها والدفع من هواتفهم. بلا تطبيق، وبلا حساب، ودون تغيير الكاشير.",
  },

  locationLine: "عمّان، الأردن",

  tagline: "اطلبوا. تناولوا. وادفعوا حين تجهزون.",

  hero: {
    headline: "ابقوا من أجل الحديث،",
    headlineAccent: "لا من أجل جهاز الدفع.",
    body: "يمسح الضيف الرمز الموجود على الطاولة، فيرى فاتورته أولاً بأول، ويقسّمها كما يناسبه، ويدفع من هاتفه. بلا تطبيق، وبلا حساب.",
    primaryCta: "احجزوا عرضاً",
    secondaryCta: "شاهدوا كيف تعمل",
  },

  trust: {
    title: "مبنية على بنية دفع تثقون بها أصلاً",
    partners: [
      { name: "Visa", note: "بطاقات" },
      { name: "Mastercard", note: "بطاقات" },
      { name: "Apple Pay", note: "محافظ" },
      { name: "Google Pay", note: "محافظ" },
      { name: "كليك", note: "تحويل فوري" },
      { name: "جوباك", note: "مدفوعات الأردن" },
    ],
  },

  howItWorks: {
    eyebrow: "كيف تعمل",
    title: "خمس خطوات، أربع منها تحدث عندكم اليوم",
    body: "سفرة تغيّر لحظة واحدة من الوجبة: نهايتها. وكل ما قبلها يبقى تماماً كما يعمل مطعمكم الآن.",
    readMore: "اقرؤوا الشرح الكامل",
    steps: [
      {
        title: "امسحوا رمز الطاولة",
        body: "لكل طاولة رمزها الخاص. مسحه يخبرنا أي فاتورة نفتح بالضبط — دون ذكر رقم الطاولة، ودون تحميل أي شيء.",
      },
      {
        title: "تصفّحوا القائمة",
        body: "القائمة كاملة على الهاتف، بالصور والأسعار والمكوّنات المسبّبة للحساسية، بالعربية أو الإنجليزية.",
      },
      {
        title: "اطلبوا من النادل",
        body: "لا شيء يتغيّر بالنسبة لطاقم الصالة. يأخذون الطلب ويُدخلونه إلى النظام كما يفعلون اليوم.",
      },
      {
        title: "شاهدوا الفاتورة",
        body: "كل صنف يظهر على هاتف الضيف لحظة إضافته، والمجموع محدّث دائماً.",
      },
      {
        title: "ادفعوا حين تجهزون",
        body: "الفاتورة كاملة، أو مقسّمة بالتساوي، أو حصّة كل شخص وحده — تُسدَّد خلال ثوانٍ، مع إيصال على البريد.",
      },
    ],
  },

  stats: [
    { value: "٣٠ ثانية", label: "من طلب الفاتورة إلى مغادرة الطاولة" },
    { value: "صفر", label: "تطبيقات على الضيف تحميلها" },
    { value: "شهر", label: "تجربة مجانية للمطاعم الجديدة" },
  ],

  forRestaurants: {
    eyebrow: "للمطاعم",
    title: "تجربة أفضل، وطاولات أسرع.",
    body: "أبطأ جزء في الخدمة هو الجزء الذي لا يستمتع به أحد. إزالته تعيد إليكم الطاولات، وتعيد لفريقكم أمسيته.",
    benefits: [
      {
        title: "دوران أسرع للطاولات",
        body: "العشر دقائق بين طلب الفاتورة والمغادرة تتقلّص إلى نحو ثلاثين ثانية. في ليلة مزدحمة هذا يعني ضيوفاً إضافيين، لا مجرد تجربة ألطف.",
      },
      {
        title: "أعيدوا لطاقمكم وقته",
        body: "لا ذهاب وإياب لإحضار جهاز الدفع، ولا تقسيم فاتورة على ستة أشخاص عند الطاولة. يصرف فريقكم ذلك الوقت على الخدمة.",
      },
      {
        title: "احتفظوا بنظامكم الحالي",
        body: "الكاشير نفسه، وسير العمل نفسه، وتدريب الطاقم نفسه. سفرة تتولّى الدفع وتترك كل شيء آخر كما هو.",
      },
      {
        title: "اعرفوا ما حدث بعد الخدمة",
        body: "متوسط الإنفاق، ودوران الطاولات، والإكراميات، وأزمنة الدفع — لكل فرع ولكل وردية.",
      },
    ],
  },

  forGuests: {
    title: "قسّموا الفاتورة، لا العلاقة.",
    benefits: [
      {
        title: "بلا تطبيق وبلا حساب",
        body: "تُفتح في المتصفّح مباشرة. لا شيء يُثبَّت، ولا تسجيل لأي حساب.",
      },
      {
        title: "تقسيم بلا حساب يدوي",
        body: "بالتساوي، أو حسب الأصناف، أو بأي مبلغ. الجميع يدفع حصّته في الوقت نفسه.",
      },
      {
        title: "إكرامية إن أردتم",
        body: "مبالغ مقترحة أو رقم تختارونه. ولا تُضاف أبداً دون سؤال.",
      },
      {
        title: "إيصال في كل مرة",
        body: "يصل على البريد فوراً، فلا يحتفظ أحد بورقة في محفظته.",
      },
    ],
  },

  dashboard: {
    eyebrow: "لصالتكم",
    title: "طاولاتكم، كما يتخيّلها طاقمكم أصلاً",
    body: "مخطّط للصالة على أي شاشة في المطعم: أي الطاولات مفتوحة، وكم على كل واحدة، وما الذي دُفع. بلا أجهزة جديدة، وبلا عادات جديدة.",
    points: [
      "أضيفوا الطاولات وسمّوها واحذفوها بأنفسكم",
      "اطبعوا رمزاً جديداً لأي طاولة خلال ثوانٍ",
      "تابعوا المدفوعات وهي تصل والخدمة ما تزال جارية",
    ],
  },

  faq: {
    title: "أسئلة",
    entries: [
      {
        question: "ما هي سفرة؟",
        answer:
          "سفرة خدمة للدفع على الطاولة للمطاعم والمقاهي في الأردن. يمسح الضيف رمز QR على طاولته، فيرى فاتورته على هاتفه، ويقسّمها مع من معه، ويدفع دون انتظار جهاز الدفع.",
      },
      {
        question: "هل يحتاج الضيوف إلى تحميل تطبيق؟",
        answer:
          "لا. تُفتح سفرة في متصفّح الهاتف عند مسح الرمز. لا تطبيق يُثبَّت، ولا حساب يُنشأ.",
      },
      {
        question: "هل على المطعم تغيير الكاشير أو نظام نقاط البيع؟",
        answer:
          "لا. تعمل سفرة إلى جانب النظام الحالي للمطعم. يأخذ النوادل الطلبات ويُدخلونها كما يفعلون اليوم، وسفرة تستبدل لحظة الدفع وحدها.",
      },
      {
        question: "كيف يعمل تقسيم الفاتورة؟",
        answer:
          "يمكن للضيوف دفع الفاتورة كاملة، أو تقسيمها بالتساوي على عدد من الأشخاص، أو دفع مبلغ محدّد. وتُحجَز كل حصّة لحظة اختيارها، فيستطيع شخصان الدفع في الوقت نفسه دون أن يدفع أحدهما زيادة.",
      },
      {
        question: "ما وسائل الدفع المدعومة؟",
        answer:
          "الدفع بالبطاقات، إضافة إلى Apple Pay وGoogle Pay. ودعم «كليك»، نظام التحويل الفوري في الأردن، مُخطّط له.",
      },
      {
        question: "هل سفرة متاحة بالعربية؟",
        answer:
          "نعم. التجربة كاملة — القائمة والفاتورة والتقسيم والإيصالات — متاحة بالعربية والإنجليزية، والضيف يختار ما يفضّل.",
      },
      {
        question: "كم يستغرق التجهيز؟",
        answer:
          "يمكن لفرع واحد أن يعمل في اليوم نفسه. ننشئ المطعم، ونضيف طاولاته، ونرسل رموزاً مطبوعة لكل طاولة.",
      },
      {
        question: "كم تكلّف سفرة؟",
        answer:
          "تبدأ المطاعم الجديدة بتجربة مجانية لمدة شهر. والسعر بعدها يعتمد على عدد الفروع والطاولات. تواصلوا معنا لعرض سعر.",
      },
    ],
  },

  cta: {
    title: "الوجبة الجميلة تستحق نهاية هادئة.",
    body: "شهر مجاني للمطاعم الجديدة. نجهّز فرعكم، ونضيف طاولاتكم، ونرسل الرموز مطبوعة — في اليوم نفسه عادةً.",
    action: "تحدّثوا إلينا",
  },

  footer: {
    assurances: [
      "بلا تطبيق وبلا حساب.",
      "ادفعوا حين تجهزون.",
      "مصمّمة للمجموعات.",
      "إيصال رقمي في كل مرة.",
    ],
    product: "المنتج",
    company: "الشركة",
    rights: "جميع الحقوق محفوظة.",
    prototype: "نسخة أولية — لا تعالج مدفوعات حقيقية بعد.",
  },

  howItWorksPage: {
    metaTitle: "كيف تعمل",
    metaDescription:
      "كيف يعمل الدفع على الطاولة خطوة بخطوة: ماذا يحتوي رمز QR على الطاولة فعلاً، ومن أين تأتي الفاتورة، وكيف يتفادى التقسيم الدفع المزدوج، وما الذي على المطعم فعله ليبدأ.",
    eyebrow: "كيف تعمل",
    title: "رمز على الطاولة. ولا شيء آخر يتغيّر.",
    intro:
      "هذه الصفحة هي الجواب الطويل. تشرح ما يراه الضيف، وما هو الرمز فعلاً، وكيف تصل الفاتورة إلى الهاتف، وما الذي على مطعمكم فعله في اليوم الأول. أما الجواب القصير فهو خمس خطوات — أربع منها تحدث في صالتكم اليوم.",

    guestTitle: "ماذا يفعل الضيف",
    guestIntro:
      "من البداية إلى النهاية، من جهة الضيف. ولا شيء هنا يتطلّب أن يكون قد استخدم سفرة من قبل، أو أن يشرح له طاقمكم كيف تعمل.",
    guestSteps: [
      {
        title: "يمسح الرمز",
        body: "لكل طاولة رمزها المطبوع الخاص. كاميرا الهاتف تفتحه — بلا تطبيق، وبلا ماسح، وبلا أي تحميل.",
        detail:
          "ولأن الرمز يخصّ طاولة واحدة، لا يحتاج أحد إلى ذكر رقم طاولته. المسح نفسه هو الجواب عن ذلك السؤال.",
      },
      {
        title: "تُفتح القائمة",
        body: "القائمة كاملة، بالصور والأسعار وملاحظات الحساسية، بالعربية أو الإنجليزية — والضيف يختار.",
        detail:
          "هي قائمة للعرض فقط. يتصفّحها الضيوف ويقرّرون، لكنهم لا يطلبون منها. ويبقى نوادلكم هم من يأخذ الطلب.",
      },
      {
        title: "يطلب من النادل",
        body: "تماماً كما كان دائماً. يدوّن النادل الطلب، ويُدخله إلى الكاشير، وتمضي الخدمة.",
        detail:
          "هذا هو الجزء المقصود. لا شيء في طريقة عمل صالتكم يحتاج إلى تغيير كي تعمل سفرة، ولهذا يمكن أن تبدأ مساء الخميس.",
      },
      {
        title: "تُبنى الفاتورة على هاتفه",
        body: "كل صنف يظهر لحظة إضافته، والمجموع محدّث دائماً.",
        detail:
          "بلا تحديث للصفحة، وبلا طلب للفاتورة. فحين يريد المغادرة يكون قد رأى ما عليه أصلاً.",
      },
      {
        title: "يدفع ويقسّم ويضيف إكرامية",
        body: "الفاتورة كاملة، أو مقسّمة بالتساوي، أو حصّته وحده — خلال ثوانٍ، مع إيصال على البريد.",
        detail:
          "يستطيع أربعة أشخاص الدفع معاً من أربعة هواتف. وتُعلَّم الطاولة مسدَّدة لحظة تمام آخر حصّة.",
      },
    ],

    codeTitle: "ما هو رمز QR فعلاً",
    codeBody: [
      "يستحق هذا الدقّة، لأنه الجزء الذي يُفهم خطأً عادةً. رمز QR لا يحتوي الفاتورة. ولا يستطيع — فالرمز المطبوع حبر ثابت، ولا يتغيّر بين طبق وآخر.",
      "ما يحتويه عنوان قصير يحمل رمزاً فريداً لطاولة واحدة، من نحو sofra.jo/t/ab12cd. هذا الرمز عشوائي وطويل بما يكفي ليستحيل تخمينه، ولا يعني شيئاً بذاته. وفتحه يسأل خادمنا سؤالاً واحداً: أي طاولة هذه؟",
      "فيجيب الخادم بالمطعم والفرع والطاولة، ثم يبحث عن الفاتورة المفتوحة عليها. والطاولة ٦ والطاولة ٧ تحملان رمزين مختلفين يشيران إلى طاولتين مختلفتين، ولهذا تحتاج كل واحدة إلى بطاقتها المطبوعة.",
      "ويمكن إلغاء أي رمز وإعادة طباعته في أي وقت — فإن صُوِّرت بطاقة أو سُرقت أو بَليت، توقّف الرمز القديم عن العمل لحظة استبدالها.",
    ],

    billTitle: "من أين تأتي الفاتورة",
    billIntro:
      "هذا هو الجزء الوحيد الذي يعتمد على مطعمكم، وله ثلاث طرق. نبدأ بالتي تناسب ما تشغّلونه اليوم، وننتقل لاحقاً إن كان الأمر يستحق.",
    billTiers: [
      {
        name: "الكاشير يتحدّث إلينا",
        summary: "النسخة الأكمل، حيث يوفّر نظام نقاط البيع لديكم واجهة نستطيع قراءتها.",
        body: "فحين يُدخل النادل طبقاً، يظهر على هاتف الضيف خلال ثوانٍ، مفصّلاً. ويعمل التقسيم حسب الأصناف، لأننا نعرف ما هي. وتُكتب المدفوعات عائدةً إلى نظامكم، فيُظهر الكاشير الطاولة مسدَّدة دون أن يعيد أحد إدخالها.",
      },
      {
        name: "موصِّل داخل المطعم",
        summary: "لأنظمة الكاشير التي تحفظ بياناتها محلياً وليس لها واجهة عبر الإنترنت.",
        body: "يعمل برنامج صغير على جهاز داخل المطعم، يقرأ الفواتير المفتوحة ويمرّرها إلينا. التجربة نفسها بالنسبة للضيف. ويحتاج إلى حاسوب يبقى مشغّلاً خلال الخدمة، ونصف ساعة للتركيب.",
      },
      {
        name: "طاقمكم يرسل الفاتورة",
        summary: "يعمل مع أي مطعم، من اليوم الأول، وبلا أي ربط.",
        body: "يفتح أحد الموظفين شاشة بسيطة، ويكتب المبلغ المستحق على طاولة، فتعرضه صفحة الضيف. أقل آليةً، والتقسيم حسب الأصناف غير ممكن دون الأصناف — لكن الضيف يبقى يدفع من هاتفه دون انتظار، وهذا معظم الفائدة.",
      },
    ],
    billNote:
      "معظم المطاعم تبدأ بالطريقة الثالثة ولا تشعر بحاجة إلى تركها. ونفضّل أن تعملوا الأسبوع القادم بشيء بسيط على أن تنتظروا شهرين لأجل ربط.",

    splitTitle: "كيف يتفادى التقسيم الدفع المزدوج",
    splitBody: [
      "قد يفتح أربعة أشخاص على طاولة واحدة الفاتورة نفسها، على أربعة هواتف، في الثانية نفسها. ولا بدّ من شيء يمنع اثنين منهم من دفع ثمن الطبق ذاته.",
      "تُحجَز كل حصّة لحظة اختيارها، قبل أن يتحرّك أي مال. والمتاح هو المجموع، ناقص ما دُفع، ناقص ما يحجزه الآخرون الآن. والحجز الذي يُترك تنتهي صلاحيته وحدها ويعود المبلغ إلى المتاح.",
      "والنتيجة أن الحساب لا يصبح مشكلة الضيف أبداً. فآخر من يدفع يرى ما تبقّى بالضبط، لا رقماً عليه أن يستخرجه.",
      "وللدينار الأردني ثلاث خانات عشرية، وهذا أهم مما يبدو هنا. فعشرة دنانير على ثلاثة أشخاص تساوي ٣٫٣٣٣ لكل واحد، ويبقى فلس بلا صاحب. ونحن نضيف الباقي إلى حصّة واحدة بدل تقريب كل حصّة إلى الأعلى — لأن التقريب للأعلى يجمع أكثر من الفاتورة، وهذا ليس لنا أن نجمعه.",
    ],

    setupTitle: "ماذا يحدث في يومكم الأول",
    setupSteps: [
      {
        title: "ننشئ مطعمكم",
        body: "الفرع، والطاولات، وحسابكم الخاص. نصف ساعة، على فنجان قهوة في صالتكم عادةً.",
      },
      {
        title: "نطبع رموزكم",
        body: "بطاقة لكل طاولة، بألوانكم وشعاركم. تُسلَّم إليكم أو تُطبع في المكان.",
      },
      {
        title: "نشرحها لطاقم الصالة",
        body: "ليس هناك الكثير ليُتعلَّم، وهذا هو المقصود. خمس عشرة دقيقة قبل الخدمة تكفي.",
      },
      {
        title: "تشغّلون خدمة حقيقية",
        body: "ونبقى معكم فيها. وأي خلل في الليلة الأولى نصلحه في الأسبوع نفسه.",
      },
    ],

    safetyTitle: "ما لا نفعله أبداً",
    safetyPoints: [
      "لا نطلب من الضيف أبداً إنشاء حساب أو إعطاء رقم هاتفه ليرى فاتورته.",
      "لا نخزّن أرقام البطاقات أبداً. فبيانات الدفع تذهب مباشرة إلى مزوّد الدفع ولا تمرّ بأنظمتنا.",
      "لا نضيف أي رسم إلى فاتورة الضيف أبداً. فالأنظمة الأردنية لا تسمح بذلك، ولا نريده أصلاً.",
      "لا نسمح أبداً بفهرسة رمز طاولة في محرّكات البحث، ولا بتخمينه من رمز طاولة أخرى.",
      "لا نأخذ إكرامية لم يخترها الضيف أبداً. ولا شيء محدَّد مسبقاً.",
    ],

    ctaTitle: "شاهدوها على إحدى طاولاتكم",
    ctaBody:
      "أسرع طريقة لفهمها أن تروا ضيفاً يستخدمها. سنجهّز طاولة واحدة في مطعمكم ونترككم تجرّبونها خلال خدمة حقيقية، قبل توقيع أي شيء.",
    ctaAction: "رتّبوا زيارة",
  },

  solutions: {
    metaTitle: "الحلول",
    metaDescription:
      "ما الذي تغطّيه سفرة: الدفع على الطاولة، وتقسيم الفاتورة، وقائمة رقمية، وشاشة للصالة، ولوحة تحكّم لأصحاب المطاعم لإدارة الطاولات والأسعار والرموز عبر الفروع.",
    eyebrow: "الحلول",
    title: "خدمة واحدة، مبنية حول نهاية الوجبة",
    intro:
      "سفرة ليست كاشيراً ولا منصّة قوائم ولا نظام طلبات، ولا تحاول استبدال ما لديكم. إنها تأخذ آخر عشر دقائق من الوجبة — الجزء الذي لا يستمتع به أحد — وتجعلها تختفي. وهذا كل ما يتضمّنه ذلك.",
    statusNote:
      "سفرة قيد البناء. وما يلي هو ما تغطّيه النسخة الأولى؛ وشهر التجربة المجاني هو كيف نثبته في صالتكم لا على هذه الصفحة.",

    featuresTitle: "ما الذي تحصلون عليه",
    features: [
      {
        name: "الدفع على الطاولة",
        body: "جوهر الأمر. يمسح الضيف، فيرى فاتورته، ويدفع من هاتفه دون انتظار أحد. بالبطاقة وApple Pay وGoogle Pay، ومع «كليك» لاحقاً.",
        points: [
          "بلا تطبيق وبلا حساب للضيف",
          "تعمل على أي هاتف فيه كاميرا ومتصفّح",
          "تُعلَّم الطاولة مسدَّدة لحظة تمام الدفع",
        ],
      },
      {
        name: "التقسيم والإكراميات",
        body: "الميزة التي يتذكّرها الضيوف. قسّموا الفاتورة بالتساوي، أو ادفعوا ثمن ما طلبتم، أو ضعوا أي مبلغ — عدّة أشخاص معاً، دون أن يحسب أحد.",
        points: [
          "تُحجَز الحصص لحظة اختيارها، فلا يدفع أحد مرتين",
          "الإكرامية مقترحة، وغير محدَّدة مسبقاً، واختيارية دائماً",
          "دقيقة حتى الفلس، مع إضافة الباقي إلى حصّة واحدة",
        ],
      },
      {
        name: "قائمة على الهاتف",
        body: "الرمز نفسه الذي يفتح الفاتورة يفتح قائمتكم: صور وأسعار وأوصاف وملاحظات حساسية، بالعربية والإنجليزية.",
        points: [
          "للعرض فقط، فلا تزاحم نوادلكم أبداً",
          "تُحدَّث من لوحتكم مباشرةً، دون إعادة طباعة",
          "الضيف هو من يختار اللغة، لا المطعم",
        ],
      },
      {
        name: "شاشة لصالتكم",
        body: "مخطّط للصالة على أي شاشة في المطعم. أي الطاولات مفتوحة، وكم على كل واحدة، وما الذي دُفع — والخدمة ما تزال جارية.",
        points: [
          "بلا أجهزة جديدة: تعمل في متصفّح على ما لديكم",
          "يستطيع الطاقم إرسال فاتورة إلى طاولة بنقرتين",
          "تظهر المدفوعات وهي تصل",
        ],
      },
      {
        name: "لوحة لصاحب المطعم",
        body: "كل ما تتحكّمون به بأنفسكم، دون الاتصال بنا. الطاولات والأسعار والقوائم والرموز وحسابات الطاقم، عبر كل فرع.",
        points: [
          "أضيفوا الطاولات وسمّوها واحذفوها، وأعيدوا طباعة أي رمز",
          "غيّروا الأسعار والأصناف في فرع واحد أو في كلها",
          "حسابات منفصلة للطاقم والمدراء والمالكين",
        ],
      },
      {
        name: "الإيصالات والتقارير",
        body: "إيصال يصل إلى كل ضيف، والأرقام التي خلف الخدمة لكم.",
        points: [
          "متوسط الإنفاق، ودوران الطاولات، والإكراميات، وزمن الدفع",
          "مفصّلة لكل فرع ولكل وردية",
          "قابلة للتصدير، فلا يحتاج محاسبكم إلى سؤالنا",
        ],
      },
    ],

    venuesTitle: "لمن تناسب",
    venues: [
      {
        name: "المطاعم بالخدمة الكاملة",
        body: "حيث تكون الفاتورة هي عنق الزجاجة. طاولات من أربعة ضيوف فأكثر، وخدمات طويلة، وجهاز دفع يقضي الأمسية يدور في الصالة.",
      },
      {
        name: "المقاهي والمخابز",
        body: "دوران سريع، وفواتير صغيرة، وطوابير تتراكم عند الكاشير. الرمز ينقل الدفع إلى الطاولة ويبقي الكاشير متاحاً.",
      },
      {
        name: "المجموعات متعدّدة الفروع",
        body: "لوحة واحدة لكلها، بأسعار وقوائم تُدار مركزياً، وأرقام تقارن فرعاً بفرع بصدق.",
      },
      {
        name: "الأراكيل والأماكن الليلية",
        body: "جلسات طويلة، ومجموعات تتبدّل خلال السهرة، وفواتير تُقسَّم أكثر مما لا تُقسَّم. الحالة الأصعب، وهي الأكثر استفادةً.",
      },
    ],

    notTitle: "ما ليست سفرة",
    notPoints: [
      "ليست كاشيراً. فنظام نقاط البيع لديكم يبقى تماماً في مكانه.",
      "ليست تطبيق طلبات. فنوادلكم هم من يأخذ الطلبات، كما هم اليوم.",
      "ليست منصّة توصيل ولا سوقاً إلكترونياً. ولا نقف أبداً بينكم وبين ضيفكم.",
      "ليست نسبة من إيراداتكم. فالمطاعم تدفع اشتراكاً، لا حصّة.",
    ],

    ctaTitle: "ابدؤوا بطاولة واحدة",
    ctaBody:
      "شهر مجاني، نجهّزه نحن، على ما تشاؤون من الطاولات قلّت أم كثرت. وإن لم تستحق مكانها بنهايته، نستعيد البطاقات ولا شيء عليكم.",
    ctaAction: "تحدّثوا إلينا",
  },

  successStories: {
    metaTitle: "قصص نجاح",
    metaDescription:
      "كيف تستخدم المطاعم في الأردن سفرة لتسريع دوران الطاولات، وما الذي نقيسه مع كل شريك.",
    eyebrow: "قصص نجاح",
    title: "المطاعم التي ستكتب هذه الصفحة",
    body: "سفرة جديدة، ونفضّل أن نعرض عليكم صفحة فارغة على أن نخترع عميلاً. ما يلي هو ما نقيسه مع كل مطعم نعمل معه، والعرض الذي نقدّمه لأول قلّة منها.",
    measuredTitle: "ما نقيسه منذ اليوم الأول",
    measured: [
      {
        metric: "زمن الدفع",
        body: "من لحظة فتح الضيف للفاتورة إلى لحظة تمام الدفع. نرفعه لكم لكل فرع ولكل وردية.",
      },
      {
        metric: "دوران الطاولات",
        body: "عدد الضيوف لكل طاولة في الخدمة الواحدة، مقارنةً بالأسابيع التي سبقت تركيب سفرة.",
      },
      {
        metric: "متوسط الإكرامية",
        body: "الإكرامية اختيارية ولا تُحدَّد مسبقاً أبداً، فالرقم صادق. نخبركم بما هو عليه فعلاً.",
      },
      {
        metric: "وقت الطاقم المستعاد",
        body: "رحلات إلى جهاز الدفع لم تعد تحدث، نعدّها ونحوّلها إلى دقائق عادت إلى الصالة.",
      },
    ],
    pilotTitle: "كونوا أول قصة على هذه الصفحة",
    pilotBody:
      "نبحث عن عدد صغير من المطاعم في عمّان لتشغيل سفرة عبر شهر كامل من الخدمة. مجاناً خلال ذلك الشهر، ونتولّى التجهيز بأنفسنا، وتُنشر النتائج هنا — بموافقتكم قبل نشر أي كلمة.",
    pilotPoints: [
      "شهر مجاني، دون أخذ أي بيانات بطاقة",
      "نركّبها، ونطبع رموزكم، وندرّب طاقم الصالة",
      "تقرير مكتوب في نهاية الشهر، نجحت التجربة أم لم تنجح",
      "أنتم من يوافق على أي شيء ننشره عن مطعمكم",
    ],
    pilotCta: "تقدّموا للبرنامج التجريبي",
    stories: [],
    emptyTitle: "لا قصص بعد",
    emptyBody:
      "حين تُنهي أول مطاعمنا شهرها، ستظهر نتائجها هنا — بالاسم والتاريخ، وبموافقتها.",
  },

  careers: {
    metaTitle: "الوظائف",
    metaDescription:
      "اعملوا على سفرة: برنامج للدفع على الطاولة يُبنى في عمّان لمطاعم الأردن.",
    eyebrow: "الوظائف",
    title: "تُبنى في عمّان، للصالة المجاورة",
    body: "نحن فريق صغير يبني برمجيات دفع لمطاعم نستطيع المشي إليها. وهذا القرب هو المقصود: نرى منتجنا يفشل في صالات حقيقية فنصلحه في الأسبوع نفسه.",
    valuesTitle: "كيف نعمل",
    values: [
      {
        title: "التسليم إلى طاولة حقيقية",
        body: "لا شيء يُعدّ منجزاً قبل أن يدفع به ضيف في مطعم يعمل، خلال خدمة مزدحمة.",
      },
      {
        title: "فريق صغير، مشكلات كاملة",
        body: "تملك المشكلة من طرفها إلى طرفها — التصميم، والكود، والعطل في التاسعة مساء الخميس، والإصلاح.",
      },
      {
        title: "العربية أولاً، لا لاحقاً",
        body: "نصف ضيوفنا يقرؤون من اليمين إلى اليسار. نبني الاتجاهين معاً، لأن إضافة لغة لاحقاً هي ما يجعلها من الدرجة الثانية.",
      },
      {
        title: "المال يستحق العناية",
        body: "نحرّك أموال الناس بعملة من ثلاث خانات عشرية. نختبرها كما لو أن الأمر مهم، لأنه كذلك.",
      },
    ],
    processTitle: "كيف نوظّف",
    process: [
      {
        title: "محادثة",
        body: "نصف ساعة عمّا بنيتَه وما تريد بناءه بعده. بلا لوح أسئلة.",
      },
      {
        title: "مشكلة حقيقية",
        body: "قطعة عمل صغيرة ومدفوعة من قائمتنا الفعلية، تنجزها في وقتك على مدى أيام.",
      },
      {
        title: "يوم مع الفريق",
        body: "تلتقي الجميع، ونذهب معاً إلى مطعم، وتقرّر أنت بقدر ما نقرّر نحن.",
      },
    ],
    openRolesTitle: "الوظائف المتاحة",
    openRoles: [],
    noRolesTitle: "لا شيء متاح حالياً",
    noRolesBody:
      "نوظّف نادراً وعلى مهل. إن كنتم تظنون أنكم ستعملون جيداً هنا، فاكتبوا إلينا على أي حال — أخبرونا بما بنيتم وسنحتفظ به كما ينبغي، لا في مجلّد لا يفتحه أحد.",
    openApplicationCta: "أرسلوا طلباً مفتوحاً",
  },

  contact: {
    metaTitle: "تواصلوا معنا",
    metaDescription:
      "تحدّثوا إلى سفرة عن إدخال الدفع على الطاولة إلى مطعمكم في الأردن. شهر مجاني للمطاعم الجديدة.",
    eyebrow: "تواصل",
    title: "لنتحدّث عن صالتكم",
    body: "أخبرونا قليلاً عن مطعمكم، وسنأتي إليكم، ونجهّز طاولة واحدة، ونترككم تجرّبونها خلال خدمة حقيقية قبل الاتفاق على أي شيء.",
    formTitle: "أرسلوا لنا رسالة",
    formNote:
      "يفتح هذا تطبيق البريد لديكم والرسالة جاهزة للإرسال. ولا يُرسَل شيء إلى أي خادم.",
    fields: {
      name: "الاسم",
      restaurant: "اسم المطعم",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      branches: "عدد الفروع",
      message: "ما الذي تودّون معرفته؟",
      optional: "اختياري",
    },
    submit: "افتحوا في البريد",
    detailsTitle: "أو تواصلوا معنا مباشرة",
    emailLabel: "البريد",
    phoneLabel: "الهاتف",
    locationLabel: "أين نحن",
    hoursLabel: "متى نردّ",
    hours: "من الأحد إلى الخميس، ٩ صباحاً حتى ٦ مساءً (بتوقيت عمّان)",
    responseNote: "نردّ على كل رسالة خلال يوم عمل واحد.",
  },

  blog: {
    metaTitle: "مقالات",
    metaDescription:
      "شروح مباشرة للدفع على الطاولة، ومدفوعات رمز QR في الأردن، وكيف تُقسَّم فواتير المطاعم.",
    title: "مقالات",
    body: "إجابات مباشرة عن الدفع على الطاولة، مكتوبة لأصحاب المطاعم ولمن يأكل في صالاتهم.",
    readingTime: "دقائق قراءة",
    backToWriting: "العودة إلى المقالات",
    backToHome: "العودة إلى الرئيسية",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
