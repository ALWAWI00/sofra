import type { MetadataRoute } from "next";

import { brand } from "@/config/brand";
import { posts } from "@/content/posts";
import { absoluteUrl, locales } from "@/i18n/config";

export const dynamic = "force-static";

/**
 * Every page, in every language.
 *
 * Each entry carries `alternates.languages`, which is how a search engine
 * learns that `/careers` and `/ar/careers` are one page in two languages
 * rather than two competing pages. Without it the two dilute each other.
 */
function entry(
  path: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
  lastModified: Date,
): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: absoluteUrl(brand.baseUrl, locale, path),
    lastModified,
    changeFrequency,
    priority,
    alternates: {
      languages: Object.fromEntries(
        locales.map((other) => [
          other === "ar" ? "ar-JO" : "en-JO",
          absoluteUrl(brand.baseUrl, other, path),
        ]),
      ),
    },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...entry("/", "monthly", 1, now),
    ...entry("/how-it-works", "monthly", 0.9, now),
    ...entry("/solutions", "monthly", 0.9, now),
    ...entry("/success-stories", "monthly", 0.8, now),
    ...entry("/contact", "yearly", 0.8, now),
    ...entry("/careers", "weekly", 0.7, now),
    ...entry("/blog", "weekly", 0.7, now),
    ...posts.flatMap((post) =>
      entry(`/blog/${post.slug}`, "yearly", 0.6, new Date(post.publishedAt)),
    ),
  ];
}
