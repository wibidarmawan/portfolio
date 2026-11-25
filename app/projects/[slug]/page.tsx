import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/night/article";
import { projects } from "@/lib/content";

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
  return { title: project.meta.title, description: project.meta.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await projects.get(slug);
  if (!project) notFound();
  const others = (await projects.all()).filter((p) => p.slug !== slug);

  return (
    <Article
      entry={project}
      others={others}
      section={{ href: "/projects", label: "All projects", more: "More projects" }}
    />
  );
}
