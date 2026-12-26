import { brand } from "@/config/brand";
import { site } from "@/config/site";
import { htmlLang, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

/**
 * Structured data.
 *
 * Search engines use this for rich results. Answer engines and AI assistants
 * use it for something more basic: to state plainly what this product is,
 * who makes it and where it operates, without having to infer any of that
 * from marketing prose.
 *
 * The FAQ entries are the same text shown on the page. That is a requirement
 * of the FAQPage spec, and it is also simply honest.
 */

function absolute(path: string): string {
  return new URL(path, brand.baseUrl).toString();
}

function Graph({ nodes }: { nodes: ReadonlyArray<Record<string, unknown>> }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });

  return (
    <script
      type="application/ld+json"
      // Serialised JSON, not executable script. Angle brackets are escaped so
      // the content cannot close the tag early.
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}

/** Organisation and website. Rendered on every page. */
export function OrganisationSchema({ locale }: { locale: Locale }) {
  return (
    <Graph
      nodes={[
        {
          "@type": "Organization",
          "@id": `${brand.baseUrl}/#organization`,
          name: brand.name,
          alternateName: "سفرة",
          description: brand.description,
          url: brand.baseUrl,
          email: site.contact.email,
          areaServed: { "@type": "Country", name: "Jordan" },
          address: {
            "@type": "PostalAddress",
            addressLocality: site.contact.city,
            addressCountry: "JO",
          },
          knowsLanguage: ["en", "ar"],
        },
        {
          "@type": "WebSite",
          "@id": `${brand.baseUrl}/#website`,
          url: brand.baseUrl,
          name: brand.name,
          inLanguage: htmlLang[locale],
          publisher: { "@id": `${brand.baseUrl}/#organization` },
        },
      ]}
    />
  );
}

/** The product itself, plus the questions people ask about it. */
export function HomeSchema({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <Graph
      nodes={[
        {
          "@type": "SoftwareApplication",
          name: brand.name,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web browser",
          url: absolute(localePath(locale)),
          inLanguage: ["en", "ar"],
          description:
            locale === "ar"
              ? "برنامج للدفع على الطاولة للمطاعم والمقاهي. يمسح الضيف رمز QR على طاولته، فيرى الفاتورة ويقسّمها ويدفع من هاتفه."
              : "Pay-at-table software for restaurants and cafes. Guests scan a QR code at their table, view the bill, split it and pay from their phone.",
          offers: {
            "@type": "Offer",
            description:
              locale === "ar"
                ? "تجربة مجانية لمدة شهر للمطاعم الجديدة."
                : "One month free trial for new restaurants.",
            priceCurrency: "JOD",
          },
          provider: { "@id": `${brand.baseUrl}/#organization` },
        },
        {
          "@type": "FAQPage",
          inLanguage: htmlLang[locale],
          mainEntity: t.faq.entries.map((entry) => ({
            "@type": "Question",
            name: entry.question,
            acceptedAnswer: { "@type": "Answer", text: entry.answer },
          })),
        },
      ]}
    />
  );
}

/** A content page: careers, success stories, contact. */
export function PageSchema({
  locale,
  path,
  name,
  description,
}: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
}) {
  return (
    <Graph
      nodes={[
        {
          "@type": "WebPage",
          "@id": `${absolute(localePath(locale, path))}#webpage`,
          url: absolute(localePath(locale, path)),
          name,
          description,
          inLanguage: htmlLang[locale],
          isPartOf: { "@id": `${brand.baseUrl}/#website` },
          about: { "@id": `${brand.baseUrl}/#organization` },
        },
      ]}
    />
  );
}
