import Link from "next/link";

import { PageShell } from "@/components/marketing/Chrome";
import {
  GrainField,
  PhoneBillIllustration,
  TableSceneIllustration,
} from "@/components/marketing/Illustrations";
import { OpenTableLine } from "@/components/marketing/OpenTableLine";
import { OrganisationSchema, PageSchema } from "@/components/marketing/StructuredData";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

function delay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as React.CSSProperties;
}

/**
 * Solutions.
 *
 * What the product covers, for someone deciding whether it is worth a
 * meeting. It opens with a plain statement that Sofra is still in build,
 * because the alternative is a page that reads as though all of this
 * shipped last year — and that is the sort of thing a restaurant owner
 * finds out about in the worst possible way.
 */
export function SolutionsPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const page = t.solutions;

  return (
    <PageShell locale={locale} path="/solutions">
      <OrganisationSchema locale={locale} />
      <PageSchema
        locale={locale}
        path="/solutions"
        name={page.metaTitle}
        description={page.metaDescription}
      />

      <section className="bg-surface">
        <div className="mx-auto grid max-w-content items-center gap-14 px-gutter py-16 md:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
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
                locale === "ar" ? "max-w-[20ch]" : "max-w-[16ch]"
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

            <p
              data-reveal
              style={delay(200)}
              className="mt-8 max-w-prose rounded-card border border-brand-sand bg-brand-limestone/50 p-5 text-sm leading-relaxed text-brand-forest"
            >
              {page.statusNote}
            </p>
          </div>

          <TableSceneIllustration
            data-reveal="scale"
            style={delay(140)}
            className="mx-auto w-full max-w-md"
          />
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-y border-line bg-brand-limestone/50 py-20 md:py-28"
      >
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
          >
            {page.featuresTitle}
          </h2>

          <ul className="mt-14 grid gap-6 lg:grid-cols-2">
            {page.features.map((feature, index) => (
              <li
                key={feature.name}
                data-reveal
                style={delay((index % 2) * 90)}
                className="flex flex-col rounded-card border border-line bg-surface p-8"
              >
                <h3 className="font-display text-2xl text-brand-forest">
                  {feature.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {feature.body}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {feature.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-saffron"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who it fits */}
      <section className="bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
          >
            {page.venuesTitle}
          </h2>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.venues.map((venue, index) => (
              <li
                key={venue.name}
                data-reveal
                style={delay(index * 80)}
                className="flex flex-col gap-3 border-t-2 border-brand-sand pt-6"
              >
                <h3 className="font-display text-xl text-brand-forest">{venue.name}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{venue.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What it is not */}
      <section className="border-y border-line bg-brand-limestone/50 py-20 md:py-28">
        <div className="mx-auto grid max-w-content items-center gap-14 px-gutter lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <h2
              data-reveal
              className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
            >
              {page.notTitle}
            </h2>

            <ul className="mt-10 space-y-4">
              {page.notPoints.map((point, index) => (
                <li
                  key={point}
                  data-reveal
                  style={delay(index * 70)}
                  className="flex items-start gap-4 rounded-card border border-line bg-surface p-5 text-base leading-relaxed text-ink-muted"
                >
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-sage"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <PhoneBillIllustration
            data-reveal="scale"
            style={delay(120)}
            className="mx-auto flip-rtl w-full max-w-[230px]"
          />
        </div>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-brand-forest py-20 text-brand-ivory md:py-28">
        <GrainField className="absolute inset-0 h-full w-full text-brand-ivory" />
        <div className="relative mx-auto max-w-content px-gutter text-center">
          <h2
            data-reveal
            className="mx-auto max-w-[18ch] font-display text-4xl leading-tight md:text-5xl"
          >
            {page.ctaTitle}
          </h2>
          <p
            data-reveal
            className="mx-auto mt-6 max-w-prose text-lg leading-relaxed text-brand-sage"
          >
            {page.ctaBody}
          </p>
          <div data-reveal className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href={localePath(locale, "/contact")}
              className="inline-flex min-h-action items-center rounded-button bg-brand-ivory px-8 py-4 text-base font-medium text-brand-forest transition-opacity hover:opacity-90"
            >
              {page.ctaAction}
            </Link>
            <Link
              href={localePath(locale, "/how-it-works")}
              className="inline-flex min-h-action items-center rounded-button border border-white/25 px-8 py-4 text-base font-medium text-brand-ivory transition-colors hover:bg-white/10"
            >
              {t.nav.howItWorks}
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
