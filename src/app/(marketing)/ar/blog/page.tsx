import type { Metadata } from "next";

import { BlogIndexPage } from "@/components/marketing/pages/BlogPages";
import { alternatesFor, openGraphLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

const locale: Locale = "ar";
const t = getDictionary(locale);

export const metadata: Metadata = {
  title: t.blog.metaTitle,
  description: t.blog.metaDescription,
  alternates: alternatesFor(locale, "/blog"),
  openGraph: {
    title: t.blog.metaTitle,
    description: t.blog.metaDescription,
    type: "website",
    locale: openGraphLocale[locale],
  },
};

export default function Page() {
  return <BlogIndexPage locale={locale} />;
}
