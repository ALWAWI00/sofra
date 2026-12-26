import type { Metadata } from "next";

import { SuccessStoriesPage } from "@/components/marketing/pages/SuccessStoriesPage";
import { alternatesFor, openGraphLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

const locale: Locale = "ar";
const t = getDictionary(locale);

export const metadata: Metadata = {
  title: t.successStories.metaTitle,
  description: t.successStories.metaDescription,
  alternates: alternatesFor(locale, "/success-stories"),
  openGraph: {
    title: t.successStories.metaTitle,
    description: t.successStories.metaDescription,
    type: "website",
    locale: openGraphLocale[locale],
  },
};

export default function Page() {
  return <SuccessStoriesPage locale={locale} />;
}
