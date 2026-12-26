import Link from "next/link";

import { PageShell } from "@/components/marketing/Chrome";
import {
  FloorPlanIllustration,
  GrainField,
  PhoneBillIllustration,
  SplitIllustration,
  TableCardIllustration,
} from "@/components/marketing/Illustrations";
import { OpenTableLine } from "@/components/marketing/OpenTableLine";
import { OrganisationSchema, PageSchema } from "@/components/marketing/StructuredData";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

function delay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as React.CSSProperties;
}

/**
 * How it works.
 *
 * The long answer, for the restaurant owner who has read the home page and
 * wants to know what actually happens — including the parts a marketing
 * page usually skips: what the token is, which of the three integration
 * routes applies to them, and what we will not do with their guests' data.
 */
export function HowItWorksPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const page = t.howItWorksPage;

  return (
    <PageShell locale={locale} path="/how-it-works">
      <OrganisationSchema locale={locale} />
      <PageSchema
        locale={locale}
        path="/how-it-works"
        name={page.metaTitle}
        description={page.metaDescription}
      />

      {/* Opening */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-content items-center gap-14 px-gutter py-16 md:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <p
              data-reveal
              className="text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
            >
              {page.eyebrow}
            </p>

            <h1
              data-reveal
              style={delay(60)}
              className={`mt-6 font-display text-5xl leading-[1.14] text-brand-forest md:text-6xl ${
                locale === "ar" ? "max-w-[18ch]" : "max-w-[14ch]"
              }`}
            >
              {page.title}
            </h1>

            <OpenTableLine
              data-reveal
              style={delay(120)}
              className="mt-8 h-12 w-full max-w-md text-brand-sage"
            />

            <p
              data-reveal
              style={delay(160)}
              className="mt-6 max-w-prose text-lg leading-relaxed text-ink-muted"
            >
              {page.intro}
            </p>
          </div>

          <TableCardIllustration
            data-reveal="scale"
            style={delay(140)}
            className="mx-auto h-72 w-auto md:h-96"
          />
        </div>
      </section>

      {/* The guest's journey */}
      <section
        id="for-guests"
        className="border-y border-line bg-brand-limestone/50 py-20 md:py-28"
      >
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
          >
            {page.guestTitle}
          </h2>
          <p data-reveal className="mt-5 max-w-prose text-lg leading-relaxed text-ink-muted">
            {page.guestIntro}
          </p>

          <ol className="mt-14 space-y-4">
            {page.guestSteps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                style={delay(index * 70)}
                className="grid gap-5 rounded-card border border-line bg-surface p-7 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] md:items-start md:gap-8"
              >
                <span className="font-display text-4xl leading-none text-brand-sage">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-brand-forest">{step.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    {step.body}
                  </p>
                </div>
                <p className="border-s-2 border-brand-sand ps-5 text-sm leading-relaxed text-ink-subtle">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What the code is */}
      <section className="bg-surface py-20 md:py-28">
        <div className="mx-auto grid max-w-content gap-14 px-gutter lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <h2
              data-reveal
              className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
            >
              {page.codeTitle}
            </h2>
            <div className="mt-6 max-w-prose">
              {page.codeBody.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  data-reveal
                  style={delay(index * 50)}
                  className="mt-4 text-base leading-relaxed text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <PhoneBillIllustration
            data-reveal="scale"
            style={delay(120)}
            className="mx-auto flip-rtl w-full max-w-[220px]"
          />
        </div>
      </section>

      {/* Where the bill comes from */}
      <section className="border-y border-line bg-brand-limestone/50 py-20 md:py-28">
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
          >
            {page.billTitle}
          </h2>
          <p data-reveal className="mt-5 max-w-prose text-lg leading-relaxed text-ink-muted">
            {page.billIntro}
          </p>

          <ol className="mt-14 grid gap-6 lg:grid-cols-3">
            {page.billTiers.map((tier, index) => (
              <li
                key={tier.name}
                data-reveal
                style={delay(index * 100)}
                className="flex flex-col rounded-card border border-line bg-surface p-7"
              >
                <span className="font-display text-3xl leading-none text-brand-sage">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl text-brand-forest">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-brand-olive">
                  {tier.summary}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">{tier.body}</p>
              </li>
            ))}
          </ol>

          <p
            data-reveal
            className="mt-10 max-w-prose border-s-2 border-brand-saffron ps-5 text-base leading-relaxed text-brand-forest"
          >
            {page.billNote}
          </p>
        </div>
      </section>

      {/* Splitting */}
      <section className="bg-surface py-20 md:py-28">
        <div className="mx-auto grid max-w-content items-start gap-14 px-gutter lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <h2
              data-reveal
              className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
            >
              {page.splitTitle}
            </h2>
            <div className="mt-6 max-w-prose">
              {page.splitBody.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  data-reveal
                  style={delay(index * 50)}
                  className="mt-4 text-base leading-relaxed text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <SplitIllustration
            data-reveal="scale"
            style={delay(120)}
            className="flip-rtl w-full lg:mt-16"
          />
        </div>
      </section>

      {/* Setup day */}
      <section className="border-y border-line bg-brand-limestone/50 py-20 md:py-28">
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
          >
            {page.setupTitle}
          </h2>

          <div className="mt-12 grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <ol className="grid gap-px overflow-hidden rounded-card border border-line bg-line">
              {page.setupSteps.map((step, index) => (
                <li
                  key={step.title}
                  data-reveal
                  style={delay(index * 80)}
                  className="bg-surface p-6"
                >
                  <h3 className="font-display text-lg text-brand-forest">
                    <span className="me-3 text-brand-sage">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>

            <FloorPlanIllustration data-reveal="scale" style={delay(120)} className="w-full" />
          </div>
        </div>
      </section>

      {/* What we never do */}
      <section className="bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
          >
            {page.safetyTitle}
          </h2>

          <ul className="mt-10 max-w-prose space-y-4">
            {page.safetyPoints.map((point, index) => (
              <li
                key={point}
                data-reveal
                style={delay(index * 60)}
                className="flex items-start gap-4 border-t border-line pt-4 text-base leading-relaxed text-ink-muted"
              >
                <span
                  aria-hidden
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-saffron"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-brand-forest py-20 text-brand-ivory md:py-28">
        <GrainField className="absolute inset-0 h-full w-full text-brand-ivory" />
        <div className="relative mx-auto max-w-content px-gutter text-center">
          <h2
            data-reveal
            className="mx-auto max-w-[20ch] font-display text-4xl leading-tight md:text-5xl"
          >
            {page.ctaTitle}
          </h2>
          <p
            data-reveal
            className="mx-auto mt-6 max-w-prose text-lg leading-relaxed text-brand-sage"
          >
            {page.ctaBody}
          </p>
          <Link
            data-reveal
            href={localePath(locale, "/contact")}
            className="mt-10 inline-flex min-h-action items-center rounded-button bg-brand-ivory px-8 py-4 text-base font-medium text-brand-forest transition-opacity hover:opacity-90"
          >
            {page.ctaAction}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
