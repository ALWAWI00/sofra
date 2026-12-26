import Link from "next/link";

import { Logo, LogoMark } from "@/components/marketing/Logo";
import { brand } from "@/config/brand";
import { site } from "@/config/site";
import { direction, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

/**
 * Site chrome.
 *
 * Header, footer and the wrapper that establishes writing direction. Only
 * the root layout may render <html>, so direction is set on a wrapper
 * element instead — which is valid, and has the useful side effect that an
 * Arabic page can be embedded in an English one without fighting over it.
 */

type ChromeProps = {
  locale: Locale;
  /** The current page's path, without a locale prefix: "/" or "/careers". */
  path: string;
};

function navItems(locale: Locale) {
  const t = getDictionary(locale);

  return [
    { label: t.nav.howItWorks, href: localePath(locale, "/how-it-works") },
    { label: t.nav.solutions, href: localePath(locale, "/solutions") },
    { label: t.nav.successStories, href: localePath(locale, "/success-stories") },
    { label: t.nav.writing, href: localePath(locale, "/blog") },
    { label: t.nav.careers, href: localePath(locale, "/careers") },
    { label: t.nav.contact, href: localePath(locale, "/contact") },
  ];
}

export function SiteHeader({ locale, path }: ChromeProps) {
  const t = getDictionary(locale);
  const items = navItems(locale);
  const other: Locale = locale === "ar" ? "en" : "ar";

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-surface/85 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-gutter py-3.5">
        <Link
          href={localePath(locale)}
          className="flex items-center gap-2.5 text-brand-forest"
          aria-label={brand.name}
        >
          <LogoMark className="h-8 w-8" style={{ "--logo-accent": "rgb(var(--brand-saffron))" } as React.CSSProperties} />
          <span className="font-display text-2xl leading-none">
            {locale === "ar" ? "سفرة" : "sofra"}
          </span>
        </Link>

        <nav aria-label={t.nav.menu} className="hidden items-center gap-6 lg:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted transition-colors hover:text-brand-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={localePath(other, path)}
            hrefLang={other}
            lang={other}
            aria-label={t.nav.switchLanguageLabel}
            className="rounded-button border border-line px-3 py-2 text-sm text-ink-muted transition-colors hover:border-brand-sage hover:text-brand-forest"
          >
            {t.nav.switchLanguage}
          </Link>

          <Link
            href={localePath(locale, "/contact")}
            className="hidden rounded-button bg-brand-forest px-5 py-2.5 text-sm font-medium text-brand-ivory transition-opacity hover:opacity-90 sm:inline-block"
          >
            {t.nav.bookDemo}
          </Link>
        </div>
      </div>

      {/*
        Small screens get the navigation as a scrolling strip rather than a
        hamburger. Five links fit, it needs no JavaScript, and nothing is
        hidden behind an icon whose meaning has to be learned.
      */}
      <nav
        aria-label={t.nav.menu}
        className="overflow-x-auto border-t border-line/60 lg:hidden"
      >
        <ul className="flex w-max gap-6 px-gutter py-2.5">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="whitespace-nowrap text-sm text-ink-muted transition-colors hover:text-brand-forest"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  const columns = [
    {
      title: t.footer.product,
      links: [
        { label: t.nav.howItWorks, href: localePath(locale, "/how-it-works") },
        { label: t.nav.solutions, href: localePath(locale, "/solutions") },
        { label: t.nav.forRestaurants, href: `${localePath(locale)}#for-restaurants` },
        { label: t.nav.writing, href: localePath(locale, "/blog") },
      ],
    },
    {
      title: t.footer.company,
      links: [
        { label: t.nav.successStories, href: localePath(locale, "/success-stories") },
        { label: t.nav.careers, href: localePath(locale, "/careers") },
        { label: t.nav.contact, href: localePath(locale, "/contact") },
      ],
    },
  ];

  return (
    <footer className="bg-brand-charcoal py-14 text-brand-sage">
      <div className="mx-auto max-w-content px-gutter">
        <ul className="flex flex-wrap gap-x-10 gap-y-3 text-sm">
          {t.footer.assurances.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo
              locale={locale}
              className="flex items-center gap-3 text-brand-ivory"
              markClassName="h-9 w-9"
              wordmarkClassName="font-display text-3xl leading-none"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              {t.locationLine}
            </p>
            <a
              className="mt-1 inline-block text-sm underline underline-offset-4 hover:text-brand-ivory"
              href={`mailto:${site.contact.email}`}
            >
              {site.contact.email}
            </a>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-brand-ivory/70">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-brand-ivory">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-brand-sage/70">
          © {new Date().getFullYear()} {locale === "ar" ? "سفرة" : brand.name}.{" "}
          {t.footer.rights} {t.footer.prototype}
        </p>
      </div>
    </footer>
  );
}

/**
 * Wraps a page in its writing direction and chrome.
 *
 * Every marketing page renders through this, so adding a locale is a matter
 * of adding routes, not of remembering to set `dir` in nine places.
 */
export function PageShell({
  locale,
  path,
  children,
}: ChromeProps & { children: React.ReactNode }) {
  return (
    <div dir={direction(locale)} lang={locale} className="flex min-h-[100dvh] flex-col">
      <SiteHeader locale={locale} path={path} />
      <main className="flex-1">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}
