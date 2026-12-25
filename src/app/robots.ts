import type { MetadataRoute } from "next";

import { brand } from "@/config/brand";

/**
 * Crawler rules.
 *
 * The marketing site is open to everyone, AI crawlers included — being quoted
 * by an assistant is distribution, not theft. Guest routes are excluded:
 * `/t/` and `/s/` carry opaque per-table tokens that must never be indexed,
 * and the API has nothing a crawler should read.
 */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/t/", "/s/", "/api/"],
      },
    ],
    sitemap: `${brand.baseUrl}/sitemap.xml`,
  };
}
