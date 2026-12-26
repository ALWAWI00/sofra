import type { Metadata } from "next";

import { SolutionsPage } from "@/components/marketing/pages/SolutionsPage";
import { alternatesFor, openGraphLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

const locale: Locale = "ar";
const t = getDictionary(locale);

export const metadata: Metadata = {
  title: t.solutions.metaTitle,
  description: t.solutions.metaDescription,
  alternates: alternatesFor(locale, "/solutions"),
  openGraph: {
    title: t.solutions.metaTitle,
    description: t.solutions.metaDescription,
    type: "website",
    locale: openGraphLocale[locale],
  },
};

export default function Page() {
  return <SolutionsPage locale={locale} />;
}
