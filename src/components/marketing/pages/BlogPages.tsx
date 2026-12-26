import Link from "next/link";

import { PageShell } from "@/components/marketing/Chrome";
import { OpenTableLine } from "@/components/marketing/OpenTableLine";
import { OrganisationSchema } from "@/components/marketing/StructuredData";
import { brand } from "@/config/brand";
import { htmlLang, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { posts, postContent, type Post } from "@/content/posts";

function delay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as React.CSSProperties;
}

function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-JO" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function BlogIndexPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <PageShell locale={locale} path="/blog">
      <OrganisationSchema locale={locale} />

      <section className="bg-surface">
        <div className="mx-auto max-w-content px-gutter py-16 md:py-24">
          <h1
            data-reveal
            className="font-display text-5xl leading-tight text-brand-forest md:text-6xl"
          >
            {t.blog.title}
          </h1>

          <OpenTableLine
            data-reveal
            style={delay(100)}
            className="mt-8 h-12 w-full max-w-md text-brand-sage"
          />

          <p
            data-reveal
            style={delay(140)}
            className="mt-6 max-w-prose text-lg leading-relaxed text-ink-muted"
          >
            {t.blog.body}
          </p>

          <ul className="mt-16 max-w-prose">
            {posts.map((post, index) => {
              const content = postContent(post, locale);

              return (
                <li
                  key={post.slug}
                  data-reveal
                  style={delay(index * 80)}
                  className="border-t border-line py-8"
                >
                  <article>
                    <p className="text-xs uppercase tracking-wider text-ink-subtle">
                      {formatDate(post.publishedAt, locale)} · {post.readingMinutes}{" "}
                      {t.blog.readingTime}
                    </p>
                    <h2 className="mt-3 font-display text-2xl leading-snug text-brand-forest">
                      <Link
                        href={localePath(locale, `/blog/${post.slug}`)}
                        className="hover:underline"
                      >
                        {content.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-ink-muted">
                      {content.summary}
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}

export function BlogPostPage({ locale, post }: { locale: Locale; post: Post }) {
  const t = getDictionary(locale);
  const content = postContent(post, locale);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: content.title,
    description: content.summary,
    inLanguage: htmlLang[locale],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { "@type": "Organization", name: brand.name },
    publisher: { "@id": `${brand.baseUrl}/#organization` },
    mainEntityOfPage: new URL(
      localePath(locale, `/blog/${post.slug}`),
      brand.baseUrl,
    ).toString(),
  };

  return (
    <PageShell locale={locale} path={`/blog/${post.slug}`}>
      <OrganisationSchema locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />

      <article className="bg-surface">
        <div className="mx-auto max-w-content px-gutter py-16 md:py-24">
          <Link
            href={localePath(locale, "/blog")}
            className="text-sm text-ink-muted underline underline-offset-4 hover:text-brand-forest"
          >
            {/* The arrow points back, which is rightwards in Arabic. */}
            {locale === "ar" ? "→" : "←"} {t.blog.backToWriting}
          </Link>

          <div className="mt-10 max-w-prose">
            <p className="text-xs uppercase tracking-wider text-ink-subtle">
              {formatDate(post.publishedAt, locale)} · {post.readingMinutes}{" "}
              {t.blog.readingTime}
            </p>

            <h1
              data-reveal
              className="mt-4 font-display text-4xl leading-tight text-brand-forest md:text-5xl"
            >
              {content.title}
            </h1>

            {/*
              The summary is the answer, set apart and first. A reader gets it
              without scrolling, and an assistant quoting this page quotes
              something true and complete rather than a fragment of paragraph
              three.
            */}
            <p
              data-reveal
              style={delay(80)}
              className="mt-8 border-s-2 border-brand-saffron ps-5 text-lg leading-relaxed text-brand-forest"
            >
              {content.summary}
            </p>

            {content.sections.map((section, index) => (
              <section
                key={section.heading}
                data-reveal
                style={delay(index * 50)}
                className="mt-12"
              >
                <h2 className="font-display text-2xl leading-snug text-brand-forest">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-4 text-base leading-relaxed text-ink-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>
    </PageShell>
  );
}
