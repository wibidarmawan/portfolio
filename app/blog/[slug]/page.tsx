import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/night/article";
import { posts } from "@/lib/content";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/site";
import { person } from "@/lib/resume";

// Every published post is prerendered at build time (drafts are skipped).
export async function generateStaticParams() {
  const slugs = (await posts.all()).map(({ slug }) => ({ slug }));
  // Cache Components needs at least one entry; with nothing published yet, a
  // placeholder renders the 404 page (the page reads no cookies or headers).
  return slugs.length ? slugs : [{ slug: "__none" }];
}

// Params are read outside <Suspense> on purpose: unknown slugs then block and
// return a real 404 instead of a streamed 200. Real posts are prerendered,
// so they still load instantly. This only turns off the dev-time instant check.
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await posts.get(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.meta.title,
    description: post.meta.summary,
    path: `/blog/${slug}`,
    article: { publishedTime: post.meta.date, tags: post.meta.tags },
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await posts.get(slug);
  if (!post) notFound();
  const others = (await posts.all()).filter((p) => p.slug !== slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.meta.title,
    description: post.meta.summary,
    datePublished: post.meta.date,
    keywords: post.meta.tags?.join(", "),
    url: absoluteUrl(`/blog/${slug}`),
    author: { "@type": "Person", name: person.name, url: absoluteUrl("/") },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <Article
        entry={post}
        others={others}
        section={{ href: "/blog", label: "All posts", more: "More posts" }}
      />
    </>
  );
}
