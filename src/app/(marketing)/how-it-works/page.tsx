import type { Metadata } from "next";

import { HowItWorksPage } from "@/components/marketing/pages/HowItWorksPage";
import { alternatesFor, openGraphLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

const locale: Locale = "en";
const t = getDictionary(locale);

export const metadata: Metadata = {
  title: t.howItWorksPage.metaTitle,
  description: t.howItWorksPage.metaDescription,
  alternates: alternatesFor(locale, "/how-it-works"),
  openGraph: {
    title: t.howItWorksPage.metaTitle,
    description: t.howItWorksPage.metaDescription,
    type: "website",
    locale: openGraphLocale[locale],
  },
};

export default function Page() {
  return <HowItWorksPage locale={locale} />;
}
