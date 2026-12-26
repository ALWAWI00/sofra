/**
 * Locales.
 *
 * English lives at the root (`/`, `/careers`) and Arabic under a prefix
 * (`/ar`, `/ar/careers`). There is no negotiation middleware, because the
 * marketing site is exported as static files for a CDN — every URL has to
 * resolve to a real file. The language switcher is an ordinary link.
 */
export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Writing direction. Arabic is right-to-left; English is not. */
export function direction(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/**
 * Build a path within a locale.
 *
 * `localePath("ar", "/careers")` is `/ar/careers`; the English equivalent is
 * `/careers`, with no prefix. Pass "/" for the home page.
 */
export function localePath(locale: Locale, path = "/"): string {
  const normalised = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;

  if (locale === defaultLocale) {
    return normalised === "" ? "/" : normalised;
  }

  return `/${locale}${normalised}` as const;
}

/**
 * An absolute URL for a page.
 *
 * Built by joining rather than with `new URL(path, base)`, because that
 * treats a leading slash as root-relative and discards any path in the
 * base — which silently drops the `/sofra` base path the GitHub Pages
 * build runs under, and puts the wrong URLs in the sitemap.
 */
export function absoluteUrl(baseUrl: string, locale: Locale, path = "/"): string {
  const root = baseUrl.replace(/\/+$/, "");
  const suffix = localePath(locale, path);

  return suffix === "/" ? `${root}/` : `${root}${suffix}`;
}

/** BCP 47 tags, for `hreflang` and `Intl`. */
export const htmlLang: Record<Locale, string> = {
  en: "en-JO",
  ar: "ar-JO",
};

/** Open Graph locale identifiers. */
export const openGraphLocale: Record<Locale, string> = {
  en: "en_JO",
  ar: "ar_JO",
};

/**
 * `alternates` for a page's metadata: the canonical URL plus every language
 * this page exists in, so a search engine serves Arabic readers the Arabic
 * page rather than treating the two as duplicates.
 */
export function alternatesFor(locale: Locale, path = "/") {
  return {
    canonical: localePath(locale, path),
    languages: {
      "en-JO": localePath("en", path),
      "ar-JO": localePath("ar", path),
      "x-default": localePath("en", path),
    },
  };
}
