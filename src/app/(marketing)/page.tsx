import type { Metadata } from "next";

import { HomePage } from "@/components/marketing/pages/HomePage";
import { brand } from "@/config/brand";
import { alternatesFor, openGraphLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

const locale: Locale = "en";
const t = getDictionary(locale);

export const metadata: Metadata = {
  // `absolute` stops the layout's "%s · Sofra" template appending the brand
  // name to a title that already ends with it.
  title: { absolute: t.home.metaTitle },
  description: t.home.metaDescription,
  alternates: alternatesFor(locale, "/"),
  openGraph: {
    title: t.home.metaTitle,
    description: t.hero.body,
    type: "website",
    locale: openGraphLocale[locale],
    siteName: brand.name,
  },
};

export default function Page() {
  return <HomePage locale={locale} />;
}
