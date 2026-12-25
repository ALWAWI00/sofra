import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { brand } from "@/config/brand";
import { getPost, posts } from "@/content/posts";

type Params = { slug: string };

/** Required for a static export: every post is prerendered at build time. */
export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const post = getPost((await params).slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default async function BlogPost({ params }: { params: Promise<Params> }) {
  const post = getPost((await params).slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    datePublished: post.publishedAt,
    inLanguage: "en",
    author: { "@type": "Organization", name: brand.name },
    publisher: { "@type": "Organization", name: brand.name },
    mainEntityOfPage: `${brand.baseUrl}/blog/${post.slug}`,
  };

  return (
    <main className="bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />

      <article className="mx-auto max-w-prose px-gutter py-20 md:py-28">
        <Link
          href="/blog"
          className="text-sm text-ink-muted underline underline-offset-4 hover:text-brand-forest"
        >
          ← Writing
        </Link>

        <p className="mt-10 text-xs uppercase tracking-wider text-ink-subtle">
          {dateFormat.format(new Date(post.publishedAt))} · {post.readingMinutes} min read
        </p>

        <h1 className="mt-4 font-display text-4xl leading-tight text-brand-forest md:text-5xl">
          {post.title}
        </h1>

        {/* The lead paragraph doubles as the answer an assistant will quote. */}
        <p className="mt-6 border-l-2 border-brand-sage pl-5 text-lg leading-relaxed text-ink-muted">
          {post.summary}
        </p>

        {post.sections.map((section, index) => (
          <section
            key={section.heading}
            data-reveal
            style={{ "--reveal-delay": `${index * 40}ms` } as React.CSSProperties}
            className="mt-12"
          >
            <h2 className="font-display text-2xl leading-snug text-brand-forest">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-base leading-relaxed text-ink">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <footer className="mt-16 border-t border-line pt-8">
          <p className="text-base text-ink-muted">
            Sofra is pay-at-table software for restaurants in Jordan.{" "}
            <Link href="/#contact" className="underline underline-offset-4">
              Talk to us
            </Link>
            .
          </p>
        </footer>
      </article>
    </main>
  );
}
