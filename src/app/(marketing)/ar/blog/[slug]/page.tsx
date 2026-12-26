import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostPage } from "@/components/marketing/pages/BlogPages";
import { getPost, posts, postContent } from "@/content/posts";
import { alternatesFor, openGraphLocale, type Locale } from "@/i18n/config";

const locale: Locale = "ar";

type Params = { params: Promise<{ slug: string }> };

/** Every post is known at build time, so every URL is a real file. */
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return {};
  }

  const content = postContent(post, locale);

  return {
    title: content.title,
    description: content.summary,
    alternates: alternatesFor(locale, `/blog/${post.slug}`),
    openGraph: {
      title: content.title,
      description: content.summary,
      type: "article",
      locale: openGraphLocale[locale],
      publishedTime: post.publishedAt,
    },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostPage locale={locale} post={post} />;
}
