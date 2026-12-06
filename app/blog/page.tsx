import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { DraftBadge } from "@/components/night/draft-badge";
import { PageHead } from "@/components/night/page-head";
import { SharedTitle } from "@/components/night/shared-title";
import { formatDay, posts } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: "Notes on iOS, Android and web development by Christianto Wibisono Darmawan.",
  path: "/blog",
});

export default async function BlogPage() {
  const all = await posts.all();

  return (
    <>
      <PageHead title="Blog" lede="Notes on building and shipping apps, mostly iOS." />
      <main id="main" className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        {all.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line p-10 text-center text-fog">
            No posts yet.
          </p>
        ) : (
          <ol className="border-t border-line">
            {all.map(({ slug, meta, minutes }) => (
              <li key={slug} className="border-b border-line">
                <Link
                  href={`/blog/${slug}`}
                  className="group grid gap-x-10 gap-y-2 py-8 md:grid-cols-[12rem_minmax(0,1fr)_auto] md:items-baseline"
                >
                  <time dateTime={meta.date} className="font-mono text-sm text-fog">
                    {formatDay(meta.date)}
                  </time>
                  <span>
                    <span className="flex flex-wrap items-center gap-2 text-xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-snow-pure">
                      <SharedTitle id={`/blog/${slug}`}>
                        <span>{meta.title}</span>
                      </SharedTitle>
                      {meta.draft && <DraftBadge />}
                    </span>
                    <span className="mt-1.5 block max-w-[60ch] text-fog">{meta.summary}</span>
                  </span>
                  <span className="flex items-center gap-2 font-mono text-xs text-fog">
                    {minutes} min read
                    <ArrowRight aria-hidden className="size-4 m-arrow" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </main>
    </>
  );
}
