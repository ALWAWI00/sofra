import type { Metadata } from "next";

import { CareersPage } from "@/components/marketing/pages/CareersPage";
import { alternatesFor, openGraphLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

const locale: Locale = "ar";
const t = getDictionary(locale);

export const metadata: Metadata = {
  title: t.careers.metaTitle,
  description: t.careers.metaDescription,
  alternates: alternatesFor(locale, "/careers"),
  openGraph: {
    title: t.careers.metaTitle,
    description: t.careers.metaDescription,
    type: "website",
    locale: openGraphLocale[locale],
  },
};

export default function Page() {
  return <CareersPage locale={locale} />;
}
