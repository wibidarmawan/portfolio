import type { MetadataRoute } from "next";
import { posts, projects } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

// Every public page, including published write-ups and posts (drafts are left out).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [writeups, articles] = await Promise.all([projects.all(), posts.all()]);
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/projects"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];
  return [
    ...pages,
    ...writeups.map((e) => ({ url: absoluteUrl(`/projects/${e.slug}`), lastModified: e.meta.date, priority: 0.8 })),
    ...articles.map((e) => ({ url: absoluteUrl(`/blog/${e.slug}`), lastModified: e.meta.date, priority: 0.6 })),
  ];
}
