import Link from "next/link";

import { PageShell } from "@/components/marketing/Chrome";
import { GrainField, TableCardIllustration } from "@/components/marketing/Illustrations";
import { OpenTableLine } from "@/components/marketing/OpenTableLine";
import { OrganisationSchema, PageSchema } from "@/components/marketing/StructuredData";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

function delay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as React.CSSProperties;
}

/**
 * Success stories.
 *
 * The honest version of this page. It has no customers on it yet, because
 * there are none — and a page of invented restaurants with invented quotes
 * is the one thing that would make a restaurant owner distrust everything
 * else on the site. What it shows instead is what gets measured and what the
 * first restaurants are being offered. Real stories drop into
 * `successStories.stories` once a restaurant has run a month and agreed in
 * writing to be named.
 */
export function SuccessStoriesPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const page = t.successStories;

  return (
    <PageShell locale={locale} path="/success-stories">
      <OrganisationSchema locale={locale} />
      <PageSchema
        locale={locale}
        path="/success-stories"
        name={page.metaTitle}
        description={page.metaDescription}
      />

      <section className="bg-surface">
        <div className="mx-auto max-w-content px-gutter py-16 md:py-24">
          <p
            data-reveal
            className="text-xs font-medium uppercase tracking-[0.2em] text-ink-subtle"
          >
            {page.eyebrow}
          </p>

          <h1
            data-reveal
            style={delay(60)}
            className="mt-6 max-w-[18ch] font-display text-5xl leading-[1.08] text-brand-forest md:text-6xl"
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
            {page.body}
          </p>
        </div>
      </section>

      {/* What we measure */}
      <section className="border-y border-line bg-brand-limestone/50 py-20 md:py-28">
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
          >
            {page.measuredTitle}
          </h2>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.measured.map((item, index) => (
              <li
                key={item.metric}
                data-reveal
                style={delay(index * 90)}
                className="rounded-card border border-line bg-surface p-6"
              >
                <h3 className="font-display text-xl text-brand-forest">
                  {item.metric}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stories, or the absence of them */}
      <section className="bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-content px-gutter">
          {page.stories.length > 0 ? (
            <ul className="grid gap-8 lg:grid-cols-2">
              {page.stories.map((story, index) => (
                <li
                  key={story.restaurant}
                  data-reveal
                  style={delay(index * 90)}
                  className="flex flex-col rounded-card border border-line bg-brand-limestone/40 p-8"
                >
                  <h3 className="font-display text-2xl text-brand-forest">
                    {story.restaurant}
                  </h3>
                  <p className="mt-1 text-sm text-ink-subtle">{story.location}</p>
                  <p className="mt-4 text-base leading-relaxed text-ink-muted">
                    {story.summary}
                  </p>

                  <blockquote className="mt-6 border-s-2 border-brand-saffron ps-5">
                    <p className="font-display text-xl leading-snug text-brand-forest">
                      {story.quote}
                    </p>
                    <footer className="mt-3 text-sm text-ink-subtle">
                      {story.attribution}
                    </footer>
                  </blockquote>

                  <dl className="mt-auto grid grid-cols-3 gap-4 pt-8">
                    {story.results.map((result) => (
                      <div key={result.label}>
                        <dt className="sr-only">{result.label}</dt>
                        <dd className="font-display text-3xl text-brand-forest">
                          {result.value}
                        </dd>
                        <p className="mt-1 text-xs leading-snug text-ink-subtle">
                          {result.label}
                        </p>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          ) : (
            <div
              data-reveal
              className="mx-auto flex max-w-2xl flex-col items-center rounded-card border border-dashed border-brand-sand bg-brand-limestone/30 px-8 py-16 text-center"
            >
              <TableCardIllustration className="h-40 w-auto" />
              <h2 className="mt-8 font-display text-3xl text-brand-forest">
                {page.emptyTitle}
              </h2>
              <p className="mt-4 max-w-prose text-base leading-relaxed text-ink-muted">
                {page.emptyBody}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* The pilot offer */}
      <section className="relative overflow-hidden bg-brand-forest py-20 text-brand-ivory md:py-28">
        <GrainField className="absolute inset-0 h-full w-full text-brand-ivory" />
        <div className="relative mx-auto grid max-w-content gap-12 px-gutter lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h2
              data-reveal
              className="max-w-[16ch] font-display text-4xl leading-tight md:text-5xl"
            >
              {page.pilotTitle}
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-prose text-lg leading-relaxed text-brand-sage"
            >
              {page.pilotBody}
            </p>
            <Link
              data-reveal
              href={localePath(locale, "/contact")}
              className="mt-10 inline-flex min-h-action items-center rounded-button bg-brand-ivory px-8 py-4 text-base font-medium text-brand-forest transition-opacity hover:opacity-90"
            >
              {page.pilotCta}
            </Link>
          </div>

          <ul className="space-y-4">
            {page.pilotPoints.map((point, index) => (
              <li
                key={point}
                data-reveal="right"
                style={delay(index * 80)}
                className="flex items-start gap-4 rounded-card bg-white/5 p-5 text-base leading-relaxed"
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-saffron"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
