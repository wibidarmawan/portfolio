import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/night/article";
import { projects } from "@/lib/content";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/site";
import { person } from "@/lib/resume";

// Every published project is prerendered at build time (drafts are skipped).
export async function generateStaticParams() {
  const slugs = (await projects.all()).map(({ slug }) => ({ slug }));
  // Cache Components needs at least one entry; with nothing published yet, a
  // placeholder renders the 404 page (the page reads no cookies or headers).
  return slugs.length ? slugs : [{ slug: "__none" }];
}

// Params are read outside <Suspense> on purpose: unknown slugs then block and
// return a real 404 instead of a streamed 200. Real projects are prerendered,
// so they still load instantly. This only turns off the dev-time instant check.
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await projects.get(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.meta.title,
    description: project.meta.summary,
    path: `/projects/${slug}`,
    article: { publishedTime: project.meta.date, tags: project.meta.tags },
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await projects.get(slug);
  if (!project) notFound();
  const others = (await projects.all()).filter((p) => p.slug !== slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: project.meta.title,
    description: project.meta.summary,
    datePublished: project.meta.date,
    keywords: project.meta.tags?.join(", "),
    url: absoluteUrl(`/projects/${slug}`),
    author: { "@type": "Person", name: person.name, url: absoluteUrl("/") },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <Article
        entry={project}
        others={others}
        section={{ href: "/projects", label: "All projects", more: "More projects" }}
      />
    </>
  );
}
