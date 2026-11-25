import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";

// Project write-ups and blog posts are .mdx files that export `metadata`.
export type EntryMeta = {
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  tags?: string[];
  link?: string;
  // Drafts show only in development (`npm run dev`), never on the live site.
  draft?: boolean;
};

export type Entry = {
  slug: string;
  Content: ComponentType;
  meta: EntryMeta;
  minutes: number;
};

const showDrafts = process.env.NODE_ENV === "development";

type Loader = (slug: string) => Promise<{ default: ComponentType; metadata: EntryMeta }>;

function collection(folder: string, load: Loader) {
  const dir = path.join(process.cwd(), "content", folder);

  function slugs(): string[] {
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => file.replace(/\.mdx$/, ""));
  }

  // Returns null for unknown slugs (and for drafts outside development),
  // so pages can call notFound().
  async function get(slug: string): Promise<Entry | null> {
    if (!slugs().includes(slug)) return null;
    const mod = await load(slug);
    if (mod.metadata.draft && !showDrafts) return null;
    const words = fs.readFileSync(path.join(dir, `${slug}.mdx`), "utf8").split(/\s+/).length;
    return {
      slug,
      Content: mod.default,
      meta: mod.metadata,
      minutes: Math.max(1, Math.round(words / 220)),
    };
  }

  async function all(): Promise<Entry[]> {
    const entries = await Promise.all(slugs().map(get));
    return entries
      .filter((e): e is Entry => e !== null && (showDrafts || !e.meta.draft))
      .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
  }

  return { slugs, get, all };
}

export const projects = collection("projects", (slug) => import(`@/content/projects/${slug}.mdx`));
export const posts = collection("blog", (slug) => import(`@/content/blog/${slug}.mdx`));

// "2026-11-24" → "Nov 2026".
export function formatMonth(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// "2026-11-24" → "24 Nov 2026".
export function formatDay(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
