import Link from "next/link";

import { PageShell } from "@/components/marketing/Chrome";
import {
  FloorPlanIllustration,
  GrainField,
  PhoneBillIllustration,
  SplitIllustration,
  TableSceneIllustration,
} from "@/components/marketing/Illustrations";
import { OpenTableLine } from "@/components/marketing/OpenTableLine";
import { HomeSchema, OrganisationSchema } from "@/components/marketing/StructuredData";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

/** Shorthand for the staggered reveal delay. */
function delay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as React.CSSProperties;
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <PageShell locale={locale} path="/">
      <OrganisationSchema locale={locale} />
      <HomeSchema locale={locale} />

      {/* Hero */}
      <section id="top" className="relative overflow-hidden bg-surface">
        <div className="mx-auto grid max-w-content items-center gap-14 px-gutter py-16 md:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-28">
          <div>
            <p
              data-reveal
              className="text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
            >
              {t.tagline}
            </p>

            {/*
              The accent half is its own block, so the colour always changes
              at a line break rather than mid-line. Arabic needs a wider
              measure than English at the same `ch` count — its characters
              are narrower, so 15ch of Arabic is a much shorter line.
            */}
            <h1
              data-reveal
              style={delay(80)}
              className={`mt-6 font-display text-5xl leading-[1.14] text-brand-forest md:text-6xl xl:text-7xl ${
                locale === "ar" ? "max-w-[20ch]" : "max-w-[15ch]"
              }`}
            >
              {t.hero.headline}
              <span className="block text-brand-sage">{t.hero.headlineAccent}</span>
            </h1>

            <OpenTableLine
              data-reveal
              style={delay(140)}
              className="mt-8 h-12 w-full max-w-md text-brand-sage"
            />

            <p
              data-reveal
              style={delay(180)}
              className="mt-6 max-w-prose text-lg leading-relaxed text-ink-muted"
            >
              {t.hero.body}
            </p>

            <div
              data-reveal
              style={delay(260)}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href={localePath(locale, "/contact")}
                className="inline-flex min-h-action items-center rounded-button bg-brand-forest px-8 py-4 text-base font-medium text-brand-ivory transition-opacity hover:opacity-90"
              >
                {t.hero.primaryCta}
              </Link>
              <Link
                href={localePath(locale, "/how-it-works")}
                className="inline-flex min-h-action items-center rounded-button border border-line px-8 py-4 text-base font-medium text-brand-forest transition-colors hover:bg-brand-limestone"
              >
                {t.hero.secondaryCta}
              </Link>
            </div>
          </div>

          <TableSceneIllustration
            data-reveal="scale"
            style={delay(120)}
            className="mx-auto w-full max-w-lg"
          />
        </div>
      </section>

      {/* Trust bar */}
      <section
        aria-label={t.trust.title}
        className="border-y border-line bg-brand-limestone/60"
      >
        <div className="mx-auto max-w-content px-gutter py-10">
          <p
            data-reveal
            className="text-center text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
          >
            {t.trust.title}
          </p>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {t.trust.partners.map((partner, index) => (
              <li
                key={partner.name}
                data-reveal="scale"
                style={delay(index * 70)}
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

      {/* How it works */}
      <section id="how-it-works" className="bg-surface py-24 md:py-32">
        <div className="mx-auto max-w-content px-gutter">
          <p
            data-reveal
            className="text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
          >
            {t.howItWorks.eyebrow}
          </p>

          <h2
            data-reveal
            className="mt-5 max-w-[20ch] font-display text-4xl leading-tight text-brand-forest md:text-5xl"
          >
            {t.howItWorks.title}
          </h2>

          <p data-reveal className="mt-5 max-w-prose text-lg text-ink-muted">
            {t.howItWorks.body}
          </p>

          <Link
            data-reveal
            href={localePath(locale, "/how-it-works")}
            className="mt-6 inline-flex items-center gap-2 text-base font-medium text-brand-forest underline underline-offset-4 hover:text-brand-olive"
          >
            {t.howItWorks.readMore}
            <span aria-hidden>{locale === "ar" ? "←" : "→"}</span>
          </Link>

          <ol className="mt-16 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-5">
            {t.howItWorks.steps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                style={delay(index * 90)}
                className="flex flex-col gap-3 bg-surface p-7"
              >
                <span className="font-display text-3xl text-brand-sage">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold text-brand-forest">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stats */}
      <section className="relative overflow-hidden bg-brand-forest py-20 text-brand-ivory">
        <GrainField className="absolute inset-0 h-full w-full text-brand-ivory" />
        <div className="relative mx-auto grid max-w-content gap-12 px-gutter md:grid-cols-3">
          {t.stats.map((stat, index) => (
            <div
              key={stat.label}
              data-reveal
              style={delay(index * 110)}
              className="flex flex-col gap-2"
            >
              <span className="font-display text-5xl leading-none md:text-6xl">
                {stat.value}
              </span>
              <span className="text-sm leading-relaxed text-brand-sage">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* For restaurants */}
      <section id="for-restaurants" className="bg-surface py-24 md:py-32">
        <div className="mx-auto max-w-content px-gutter">
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div>
              <p
                data-reveal
                className="text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
              >
                {t.forRestaurants.eyebrow}
              </p>
              <h2
                data-reveal
                className="mt-5 font-display text-4xl leading-tight text-brand-forest md:text-5xl"
              >
                {t.forRestaurants.title}
              </h2>
              <p data-reveal className="mt-5 text-lg leading-relaxed text-ink-muted">
                {t.forRestaurants.body}
              </p>

              <PhoneBillIllustration
                data-reveal="scale"
                style={delay(120)}
                className="flip-rtl mt-12 hidden w-full max-w-[240px] lg:block"
              />
            </div>

            <ul className="grid gap-5 sm:grid-cols-2">
              {t.forRestaurants.benefits.map((benefit, index) => (
                <li
                  key={benefit.title}
                  data-reveal="right"
                  style={delay(index * 90)}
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

      {/* For guests */}
      <section className="bg-brand-limestone/60 py-24 md:py-32">
        <div className="mx-auto max-w-content px-gutter">
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <h2
              data-reveal
              className="max-w-[16ch] font-display text-4xl leading-tight text-brand-forest md:text-5xl"
            >
              {t.forGuests.title}
            </h2>

            <SplitIllustration
              data-reveal="scale"
              style={delay(100)}
              className="flip-rtl w-full max-w-xl"
            />
          </div>

          <ul className="mt-16 grid gap-6 md:grid-cols-4">
            {t.forGuests.benefits.map((benefit, index) => (
              <li
                key={benefit.title}
                data-reveal
                style={delay(index * 90)}
                className="flex flex-col gap-3 border-t border-brand-sand pt-6"
              >
                <h3 className="font-display text-xl text-brand-forest">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">{benefit.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The floor screen */}
      <section className="bg-surface py-24 md:py-32">
        <div className="mx-auto grid max-w-content items-center gap-14 px-gutter lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <p
              data-reveal
              className="text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
            >
              {t.dashboard.eyebrow}
            </p>
            <h2
              data-reveal
              className="mt-5 max-w-[18ch] font-display text-4xl leading-tight text-brand-forest md:text-5xl"
            >
              {t.dashboard.title}
            </h2>
            <p data-reveal className="mt-5 max-w-prose text-lg leading-relaxed text-ink-muted">
              {t.dashboard.body}
            </p>

            <ul className="mt-8 space-y-3">
              {t.dashboard.points.map((point, index) => (
                <li
                  key={point}
                  data-reveal
                  style={delay(index * 80)}
                  className="flex items-start gap-3 text-base text-ink-muted"
                >
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-saffron"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <FloorPlanIllustration
            data-reveal="scale"
            style={delay(120)}
            className="w-full"
          />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-brand-limestone/50 py-24 md:py-32">
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-4xl leading-tight text-brand-forest md:text-5xl"
          >
            {t.faq.title}
          </h2>

          <dl className="mt-12 max-w-prose">
            {t.faq.entries.map((entry, index) => (
              <div
                key={entry.question}
                data-reveal
                style={delay(index * 50)}
                className="border-b border-line py-7"
              >
                <dt className="font-display text-xl text-brand-forest">
                  {entry.question}
                </dt>
                <dd className="mt-3 text-base leading-relaxed text-ink-muted">
                  {entry.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Closing */}
      <section
        id="contact"
        className="relative overflow-hidden bg-brand-forest py-24 md:py-32"
      >
        <GrainField className="absolute inset-0 h-full w-full text-brand-ivory" />
        <div className="relative mx-auto max-w-content px-gutter text-center">
          <h2
            data-reveal
            className="mx-auto max-w-[18ch] font-display text-4xl leading-tight text-brand-ivory md:text-6xl"
          >
            {t.cta.title}
          </h2>

          <OpenTableLine
            data-reveal
            className="mx-auto mt-10 h-16 w-full max-w-lg text-brand-sage"
          />

          <p
            data-reveal
            className="mx-auto mt-6 max-w-prose text-lg leading-relaxed text-brand-sage"
          >
            {t.cta.body}
          </p>

          <Link
            data-reveal
            href={localePath(locale, "/contact")}
            className="mt-10 inline-flex min-h-action items-center rounded-button bg-brand-ivory px-8 py-4 text-base font-medium text-brand-forest transition-opacity hover:opacity-90"
          >
            {t.cta.action}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
