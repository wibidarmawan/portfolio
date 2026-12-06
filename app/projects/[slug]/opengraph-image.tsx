import { projects } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Project write-up by Christianto Wibisono Darmawan";
export const size = ogSize;
export const contentType = ogContentType;

// Prerendered at build time, one per published entry, like the pages themselves.
export async function generateStaticParams() {
  const slugs = (await projects.all()).map(({ slug }) => ({ slug }));
  return slugs.length ? slugs : [{ slug: "__none" }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = await projects.get(slug);
  return renderOgImage({
    eyebrow: "Project write-up",
    title: entry?.meta.title ?? "Christianto W. Darmawan",
    subtitle: entry?.meta.summary,
  });
}
