import type { Metadata } from "next";

import { OpenTableLine } from "@/components/marketing/OpenTableLine";
import { brand } from "@/config/brand";
import { site } from "@/config/site";

export const metadata: Metadata = {
  // `absolute` stops the layout's "%s · Sofra" template appending the brand
  // name to a title that already ends with it.
  title: { absolute: `${brand.name} — Pay at the table in Jordan` },
  description:
    "Sofra lets restaurant guests in Jordan scan a QR code at their table, see the bill, split it and pay from their phone. No app, no account, and no change to your till.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${brand.name} — Pay at the table in Jordan`,
    description: site.hero.body,
    type: "website",
    locale: "en_JO",
    siteName: brand.name,
  },
};

/**
 * Structured data.
 *
 * Search engines use this for rich results; answer engines and AI assistants
 * use it to state plainly what this product is, who makes it and where it
 * operates. The FAQ entries are the same text shown on the page, which is a
 * requirement of the FAQPage spec and also simply honest.
 */
function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${brand.baseUrl}/#organization`,
        name: brand.name,
        description: brand.description,
        url: brand.baseUrl,
        email: site.contact.email,
        areaServed: { "@type": "Country", name: "Jordan" },
        address: {
          "@type": "PostalAddress",
          addressLocality: site.contact.city,
          addressCountry: "JO",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${brand.baseUrl}/#website`,
        url: brand.baseUrl,
        name: brand.name,
        inLanguage: "en",
        publisher: { "@id": `${brand.baseUrl}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        name: brand.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
        description:
          "Pay-at-table software for restaurants and cafes. Guests scan a QR code at their table, view the bill, split it and pay from their phone.",
        offers: {
          "@type": "Offer",
          description: "One month free trial for new restaurants.",
          priceCurrency: "JOD",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: site.faq.map((entry) => ({
          "@type": "Question",
          name: entry.question,
          acceptedAnswer: { "@type": "Answer", text: entry.answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Serialised JSON, not executable script. Angle brackets are escaped so
      // the content cannot close the tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-surface/85 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-gutter py-4">
        <a href="#top" className="font-display text-2xl leading-none text-brand-forest">
          {brand.name.toLowerCase()}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {[
            { label: "How it works", href: "#how-it-works" },
            { label: "For restaurants", href: "#for-restaurants" },
            { label: "Questions", href: "#faq" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted transition-colors hover:text-brand-forest"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-button bg-brand-forest px-5 py-2.5 text-sm font-medium text-brand-ivory transition-opacity hover:opacity-90"
        >
          Book a demo
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-surface">
      <div className="mx-auto max-w-content px-gutter py-20 md:py-32">
        <p
          data-reveal
          className="text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
        >
          {site.tagline}
        </p>

        <h1
          data-reveal
          style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          className="mt-6 max-w-[14ch] font-display text-5xl leading-[1.05] text-brand-forest md:text-7xl"
        >
          {site.hero.headline}{" "}
          <span className="text-brand-sage">{site.hero.headlineAccent}</span>
        </h1>

        <OpenTableLine
          data-reveal
          className="mt-10 h-16 w-full max-w-xl text-brand-sage"
        />

        <p
          data-reveal
          style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
          className="mt-6 max-w-prose text-lg leading-relaxed text-ink-muted"
        >
          {site.hero.body}
        </p>

        <div
          data-reveal
          style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={site.hero.primaryCta.href}
            className="min-h-action rounded-button bg-brand-forest px-8 py-4 text-base font-medium text-brand-ivory transition-opacity hover:opacity-90"
          >
            {site.hero.primaryCta.label}
          </a>
          <a
            href={site.hero.secondaryCta.href}
            className="min-h-action rounded-button border border-line px-8 py-4 text-base font-medium text-brand-forest transition-colors hover:bg-brand-limestone"
          >
            {site.hero.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section
      aria-label="Payment partners"
      className="border-y border-line bg-brand-limestone/60"
    >
      <div className="mx-auto max-w-content px-gutter py-10">
        <p
          data-reveal
          className="text-center text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
        >
          Built on payment infrastructure you already trust
        </p>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {site.partners.map((partner, index) => (
            <li
              key={partner.name}
              data-reveal="scale"
              style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
              className="flex flex-col items-center gap-1"
            >
              <span className="font-display text-xl text-brand-forest/80">
                {partner.name}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-ink-subtle">
                {partner.note}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-content px-gutter">
        <h2
          data-reveal
          className="max-w-[18ch] font-display text-4xl leading-tight text-brand-forest md:text-5xl"
        >
          Five steps, and four of them already happen
        </h2>

        <p data-reveal className="mt-5 max-w-prose text-lg text-ink-muted">
          Sofra changes one moment of the meal: the end. Everything before it stays
          exactly as your restaurant runs today.
        </p>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-5">
          {site.steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
              className="flex flex-col gap-3 bg-surface p-7"
            >
              <span className="font-display text-3xl text-brand-sage">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-base font-semibold text-brand-forest">{step.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-brand-forest py-20 text-brand-ivory">
      <div className="mx-auto grid max-w-content gap-12 px-gutter md:grid-cols-3">
        {site.stats.map((stat, index) => (
          <div
            key={stat.label}
            data-reveal
            style={{ "--reveal-delay": `${index * 110}ms` } as React.CSSProperties}
            className="flex flex-col gap-2"
          >
            <span className="font-display text-6xl leading-none">{stat.value}</span>
            <span className="text-sm leading-relaxed text-brand-sage">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ForRestaurants() {
  return (
    <section id="for-restaurants" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-content px-gutter">
        <div className="grid gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <p
              data-reveal
              className="text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
            >
              For restaurants
            </p>
            <h2
              data-reveal
              className="mt-5 font-display text-4xl leading-tight text-brand-forest md:text-5xl"
            >
              Better experiences. Faster turnover.
            </h2>
            <p data-reveal className="mt-5 text-lg leading-relaxed text-ink-muted">
              The slowest part of service is the part nobody enjoys. Removing it gives
              you back tables and gives your team back their evening.
            </p>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2">
            {site.restaurantBenefits.map((benefit, index) => (
              <li
                key={benefit.title}
                data-reveal="right"
                style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
                className="rounded-card border border-line bg-brand-limestone/40 p-6"
              >
                <h3 className="font-display text-xl text-brand-forest">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {benefit.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ForGuests() {
  return (
    <section className="bg-brand-limestone/60 py-24 md:py-32">
      <div className="mx-auto max-w-content px-gutter">
        <h2
          data-reveal
          className="max-w-[16ch] font-display text-4xl leading-tight text-brand-forest md:text-5xl"
        >
          Split the bill. Not the relationship.
        </h2>

        <ul className="mt-14 grid gap-6 md:grid-cols-4">
          {site.guestBenefits.map((benefit, index) => (
            <li
              key={benefit.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
              className="flex flex-col gap-3 border-t border-brand-sand pt-6"
            >
              <h3 className="font-display text-xl text-brand-forest">{benefit.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{benefit.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-content px-gutter">
        <h2
          data-reveal
          className="font-display text-4xl leading-tight text-brand-forest md:text-5xl"
        >
          Questions
        </h2>

        <dl className="mt-12 max-w-prose">
          {site.faq.map((entry, index) => (
            <div
              key={entry.question}
              data-reveal
              style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}
              className="border-b border-line py-7"
            >
              <dt className="font-display text-xl text-brand-forest">{entry.question}</dt>
              <dd className="mt-3 text-base leading-relaxed text-ink-muted">
                {entry.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section id="contact" className="relative overflow-hidden bg-brand-forest py-24 md:py-32">
      <div className="mx-auto max-w-content px-gutter text-center">
        <h2
          data-reveal
          className="mx-auto max-w-[18ch] font-display text-4xl leading-tight text-brand-ivory md:text-6xl"
        >
          Good meals should end naturally.
        </h2>

        <OpenTableLine
          data-reveal
          className="mx-auto mt-10 h-16 w-full max-w-lg text-brand-sage"
        />

        <p
          data-reveal
          className="mx-auto mt-6 max-w-prose text-lg leading-relaxed text-brand-sage"
        >
          One month free for new restaurants. We set up your branch, add your tables and
          send printed codes — usually the same day.
        </p>

        <a
          data-reveal
          href={`mailto:${site.contact.email}`}
          className="mt-10 inline-flex min-h-action items-center rounded-button bg-brand-ivory px-8 py-4 text-base font-medium text-brand-forest transition-opacity hover:opacity-90"
        >
          Talk to us
        </a>
      </div>
    </section>
  );
}

function Footer() {
  const assurances = [
    "No app. No account.",
    "Pay when you're ready.",
    "Perfect for groups",
    "Digital receipts every time",
  ];

  return (
    <footer className="bg-brand-charcoal py-14 text-brand-sage">
      <div className="mx-auto max-w-content px-gutter">
        <ul className="flex flex-wrap gap-x-10 gap-y-3 text-sm">
          {assurances.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-8">
          <div>
            <p className="font-display text-3xl text-brand-ivory">
              {brand.name.toLowerCase()}
            </p>
            <p className="mt-2 text-sm">
              {site.contact.city}, {site.contact.country} ·{" "}
              <a className="underline underline-offset-4" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
            </p>
          </div>

          <p className="text-xs text-brand-sage/70">
            © {new Date().getFullYear()} {brand.name}. Prototype build — not yet
            processing live payments.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <>
      <StructuredData />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <HowItWorks />
        <Stats />
        <ForRestaurants />
        <ForGuests />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
