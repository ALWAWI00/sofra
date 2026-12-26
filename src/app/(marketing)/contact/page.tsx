import type { Metadata } from "next";

import { ContactPage } from "@/components/marketing/pages/ContactPage";
import { alternatesFor, openGraphLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

const locale: Locale = "en";
const t = getDictionary(locale);

export const metadata: Metadata = {
  title: t.contact.metaTitle,
  description: t.contact.metaDescription,
  alternates: alternatesFor(locale, "/contact"),
  openGraph: {
    title: t.contact.metaTitle,
    description: t.contact.metaDescription,
    type: "website",
    locale: openGraphLocale[locale],
  },
};

export default function Page() {
  return <ContactPage locale={locale} />;
}
