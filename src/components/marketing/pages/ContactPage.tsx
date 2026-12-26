import { PageShell } from "@/components/marketing/Chrome";
import { ContactForm } from "@/components/marketing/ContactForm";
import { TableCardIllustration } from "@/components/marketing/Illustrations";
import { OpenTableLine } from "@/components/marketing/OpenTableLine";
import { OrganisationSchema, PageSchema } from "@/components/marketing/StructuredData";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

function delay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as React.CSSProperties;
}

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const page = t.contact;

  type Detail = { label: string; value: string; href: string | null };

  const details: Detail[] = [
    {
      label: page.emailLabel,
      value: site.contact.email,
      href: `mailto:${site.contact.email}`,
    },
    // Omitted entirely while there is no number, rather than printed as a
    // placeholder that nobody answers.
    ...(site.contact.phone
      ? [
          {
            label: page.phoneLabel,
            value: site.contact.phone,
            href: `tel:${site.contact.phone.replace(/\s+/g, "")}`,
          },
        ]
      : []),
    {
      label: page.locationLabel,
      value: t.locationLine,
      href: null,
    },
    { label: page.hoursLabel, value: page.hours, href: null },
  ];

  return (
    <PageShell locale={locale} path="/contact">
      <OrganisationSchema locale={locale} />
      <PageSchema
        locale={locale}
        path="/contact"
        name={page.metaTitle}
        description={page.metaDescription}
      />

      <section className="bg-surface">
        <div className="mx-auto max-w-content px-gutter py-16 md:py-20">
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
      </section>

      <section className="border-t border-line bg-brand-limestone/40 py-16 md:py-24">
        <div className="mx-auto grid max-w-content gap-14 px-gutter lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <div data-reveal className="rounded-card border border-line bg-surface p-8 md:p-10">
            <h2 className="font-display text-3xl text-brand-forest">
              {page.formTitle}
            </h2>

            <div className="mt-8">
              <ContactForm
                to={site.contact.email}
                subject={
                  locale === "ar" ? "استفسار عن سفرة" : "Enquiry about Sofra"
                }
                labels={{
                  name: page.fields.name,
                  restaurant: page.fields.restaurant,
                  email: page.fields.email,
                  phone: page.fields.phone,
                  branches: page.fields.branches,
                  message: page.fields.message,
                  optional: page.fields.optional,
                  submit: page.submit,
                  note: page.formNote,
                }}
              />
            </div>
          </div>

          <aside>
            <h2
              data-reveal
              className="font-display text-2xl text-brand-forest"
            >
              {page.detailsTitle}
            </h2>

            <dl className="mt-8 space-y-6">
              {details.map((detail, index) => (
                <div
                  key={detail.label}
                  data-reveal
                  style={delay(index * 70)}
                  className="border-t border-line pt-4"
                >
                  <dt className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                    {detail.label}
                  </dt>
                  <dd className="mt-1.5 text-base text-brand-forest">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="underline underline-offset-4 hover:text-brand-olive"
                        dir="ltr"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <p
              data-reveal
              className="mt-8 text-sm leading-relaxed text-ink-muted"
            >
              {page.responseNote}
            </p>

            <TableCardIllustration
              data-reveal="scale"
              className="mt-12 h-48 w-auto"
            />
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
