import type { Metadata } from "next";
import Link from "next/link";

import { brand } from "@/config/brand";
import { posts } from "@/content/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Plain explanations of pay-at-table, QR code payments in Jordan, and how restaurant bills get split.",
  alternates: { canonical: "/blog" },
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function BlogIndex() {
  return (
    <main className="bg-surface">
      <div className="mx-auto max-w-content px-gutter py-20 md:py-28">
        <Link
          href="/"
          className="text-sm text-ink-muted underline underline-offset-4 hover:text-brand-forest"
        >
          ← {brand.name.toLowerCase()}
        </Link>

        <h1
          data-reveal
          className="mt-8 font-display text-5xl leading-tight text-brand-forest md:text-6xl"
        >
          Writing
        </h1>

        <p data-reveal className="mt-5 max-w-prose text-lg text-ink-muted">
          Straight answers about paying at the table, written for restaurant owners and
          the people who eat in their dining rooms.
        </p>

        <ul className="mt-16 max-w-prose">
          {posts.map((post, index) => (
            <li
              key={post.slug}
              data-reveal
              style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
              className="border-t border-line py-8"
            >
              <article>
                <p className="text-xs uppercase tracking-wider text-ink-subtle">
                  {dateFormat.format(new Date(post.publishedAt))} ·{" "}
                  {post.readingMinutes} min read
                </p>
                <h2 className="mt-3 font-display text-2xl leading-snug text-brand-forest">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {post.summary}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
