/**
 * Marketing site content.
 *
 * Everything a non-developer might want to change lives here rather than
 * being scattered through JSX: headlines, proof points, FAQ entries and the
 * facts that feed structured data. Items marked TODO are placeholders waiting
 * on real information.
 */

export const site = {
  tagline: "Order. Dine. Pay when you're ready.",

  hero: {
    headline: "Stay for the conversation.",
    headlineAccent: "Not the card machine.",
    body: "Guests scan the code on the table, see the bill as it grows, split it however suits them, and pay from their phone. No app. No account.",
    primaryCta: { label: "Book a demo", href: "#contact" },
    secondaryCta: { label: "See how it works", href: "#how-it-works" },
  },

  /** Shown in the trust bar. TODO: replace with real partners and logos. */
  partners: [
    { name: "Stripe", note: "Payments" },
    { name: "Visa", note: "Cards" },
    { name: "Mastercard", note: "Cards" },
    { name: "Apple Pay", note: "Wallets" },
    { name: "Google Pay", note: "Wallets" },
    { name: "CliQ", note: "Instant transfer" },
  ],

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

  restaurantBenefits: [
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

  guestBenefits: [
    { title: "No app, no account", body: "It opens in the browser. Nothing to install, nothing to sign up for." },
    { title: "Split without the maths", body: "Evenly, by item, or any amount. Everyone pays their own way at once." },
    { title: "Tip if you want to", body: "Suggested amounts or a custom figure. Never added without asking." },
    { title: "A receipt every time", body: "Emailed instantly, so nobody keeps a paper copy in their wallet." },
  ],

  faq: [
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

  stats: [
    { value: "30s", label: "From asking for the bill to walking out" },
    { value: "0", label: "Apps for guests to install" },
    { value: "1 month", label: "Free trial for new restaurants" },
  ],

  // TODO: confirm these before launch.
  contact: {
    email: "hello@sofra.jo",
    /**
     * TODO: add the real number. Left null deliberately — the contact page
     * omits the row rather than printing a number that does not ring.
     */
    phone: null as string | null,
    city: "Amman",
    country: "Jordan",
  },
} as const;
