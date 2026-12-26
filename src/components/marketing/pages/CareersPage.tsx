import Link from "next/link";

import { PageShell } from "@/components/marketing/Chrome";
import { GrainField, SplitIllustration } from "@/components/marketing/Illustrations";
import { OpenTableLine } from "@/components/marketing/OpenTableLine";
import { OrganisationSchema, PageSchema } from "@/components/marketing/StructuredData";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

function delay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as React.CSSProperties;
}

/**
 * Careers.
 *
 * Vacancies live in `careers.openRoles`. The list is empty, so the page
 * shows an open-application panel instead — which is the truth, and better
 * than three invented job adverts that waste a candidate's afternoon.
 */
export function CareersPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const page = t.careers;

  return (
    <PageShell locale={locale} path="/careers">
      <OrganisationSchema locale={locale} />
      <PageSchema
        locale={locale}
        path="/careers"
        name={page.metaTitle}
        description={page.metaDescription}
      />

      <section className="bg-surface">
        <div className="mx-auto grid max-w-content items-center gap-14 px-gutter py-16 md:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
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
              className="mt-6 max-w-[16ch] font-display text-5xl leading-[1.08] text-brand-forest md:text-6xl"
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

          <SplitIllustration
            data-reveal="scale"
            style={delay(140)}
            className="flip-rtl w-full max-w-xl"
          />
        </div>
      </section>

      {/* How we work */}
      <section className="border-y border-line bg-brand-limestone/50 py-20 md:py-28">
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
          >
            {page.valuesTitle}
          </h2>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {page.values.map((value, index) => (
              <li
                key={value.title}
                data-reveal
                style={delay(index * 90)}
                className="rounded-card border border-line bg-surface p-7"
              >
                <h3 className="font-display text-xl text-brand-forest">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {value.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hiring process */}
      <section className="bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight text-brand-forest md:text-4xl"
          >
            {page.processTitle}
          </h2>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
            {page.process.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                style={delay(index * 100)}
                className="flex flex-col gap-3 bg-surface p-8"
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

      {/* Roles */}
      <section className="relative overflow-hidden bg-brand-forest py-20 text-brand-ivory md:py-28">
        <GrainField className="absolute inset-0 h-full w-full text-brand-ivory" />
        <div className="relative mx-auto max-w-content px-gutter">
          <h2
            data-reveal
            className="font-display text-3xl leading-tight md:text-4xl"
          >
            {page.openRolesTitle}
          </h2>

          {page.openRoles.length > 0 ? (
            <ul className="mt-12 space-y-4">
              {page.openRoles.map((role, index) => (
                <li
                  key={role.title}
                  data-reveal
                  style={delay(index * 80)}
                  className="rounded-card bg-white/5 p-7"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl text-brand-ivory">
                      {role.title}
                    </h3>
                    <p className="text-sm text-brand-sage">
                      {role.type} · {role.location}
                    </p>
                  </div>
                  <p className="mt-4 max-w-prose text-base leading-relaxed text-brand-sage">
                    {role.body}
                  </p>
                  <Link
                    href={localePath(locale, "/contact")}
                    className="mt-6 inline-flex min-h-tap items-center rounded-button bg-brand-ivory px-6 py-3 text-sm font-medium text-brand-forest transition-opacity hover:opacity-90"
                  >
                    {t.nav.contact}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div
              data-reveal
              className="mt-12 max-w-2xl rounded-card border border-dashed border-white/25 bg-white/5 p-10"
            >
              <h3 className="font-display text-2xl text-brand-ivory">
                {page.noRolesTitle}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-brand-sage">
                {page.noRolesBody}
              </p>
              <Link
                href={localePath(locale, "/contact")}
                className="mt-8 inline-flex min-h-action items-center rounded-button bg-brand-ivory px-8 py-4 text-base font-medium text-brand-forest transition-opacity hover:opacity-90"
              >
                {page.openApplicationCta}
              </Link>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
