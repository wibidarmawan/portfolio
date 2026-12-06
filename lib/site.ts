import type { Metadata } from "next";
import { person } from "@/lib/resume";

// The site's public address, used for share previews, canonical links and the sitemap.
// Set SITE_URL when deploying (e.g. https://yourname.dev). On Vercel the production
// domain is used automatically; locally it falls back to the dev server.
// `||`, not `??`: an empty SITE_URL (set but left blank) falls back too, instead of
// failing the build on new URL("").
export const siteUrl = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);

export const siteName = `${person.shortName}, ${person.role}`;

// Absolute URL for a path on this site.
export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl).toString();
}

// Serializes JSON-LD for a <script> tag. `<` is escaped so a string in the data can't
// close the tag (the approach the Next.js JSON-LD guide recommends).
export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// The site-wide share image (app/opengraph-image.tsx). Pages that set their own
// `openGraph` lose the inherited one, so they name it explicitly. Write-ups have their own.
const SITE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${person.name}, ${person.role} in ${person.location}`,
};

// Metadata for one page, with its own canonical link and share preview. Next replaces a
// parent's `openGraph` object instead of merging it, so every page sets the full object.
export function pageMetadata({
  title,
  description,
  path,
  article,
}: {
  title?: string;
  description: string;
  path: string;
  article?: { publishedTime: string; tags?: string[] };
}): Metadata {
  const shareTitle = title ? `${title} · ${person.shortName}` : siteName;
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName,
      locale: "en_US",
      ...(article
        ? { type: "article", publishedTime: article.publishedTime, authors: [person.name], tags: article.tags }
        : { type: "website", images: [SITE_IMAGE] }),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      ...(!article && { images: [SITE_IMAGE] }),
    },
  };
}
