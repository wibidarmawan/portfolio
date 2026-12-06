import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { DraftBadge } from "@/components/night/draft-badge";
import { PageHead } from "@/components/night/page-head";
import { formatDay, type Entry } from "@/lib/content";

// Shared layout for a project write-up or a blog post.
export function Article({
  entry,
  others,
  section,
}: {
  entry: Entry;
  others: Entry[];
  section: { href: string; label: string; more: string };
}) {
  const { Content, meta } = entry;
  return (
    <>
      <PageHead title={meta.title} lede={meta.summary} titleId={`${section.href}/${entry.slug}`}>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-fog">
          <time dateTime={meta.date} className="font-mono">
            {formatDay(meta.date)}
          </time>
          <span className="font-mono">{entry.minutes} min read</span>
          {meta.draft && <DraftBadge />}
          {meta.tags?.length ? (
            <ul className="flex flex-wrap gap-2">
              {meta.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 text-xs">
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {meta.link && (
          <a
            href={meta.link}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-snow px-5 text-[0.9375rem] font-medium text-night transition-colors hover:bg-snow-pure"
          >
            Open the project
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        )}
      </PageHead>

      <main id="main" className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-x-10 py-14 md:grid-cols-[12rem_minmax(0,1fr)] md:py-20">
          <div className="mb-8 md:mb-0">
            <Link
              href={section.href}
              className="group inline-flex items-center gap-1.5 text-sm text-fog transition-colors hover:text-snow md:sticky md:top-24"
            >
              <ArrowLeft aria-hidden className="size-4 m-arrow-back" />
              {section.label}
            </Link>
          </div>
          <article className="writeup prose min-w-0">
            <Content />
          </article>
        </div>

        {others.length > 0 && (
          <nav aria-labelledby="more-title" className="border-t border-line py-14 md:py-20">
            <h2 id="more-title" className="text-xl font-semibold tracking-[-0.02em]">
              {section.more}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {others.slice(0, 4).map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`${section.href}/${o.slug}`}
                    className="group m-card flex h-full items-start justify-between gap-4 rounded-xl border border-line bg-panel p-5"
                  >
                    <span>
                      <span className="block font-medium">{o.meta.title}</span>
                      <span className="mt-1 block text-sm text-fog">{o.meta.summary}</span>
                    </span>
                    <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-fog m-arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </main>
    </>
  );
}
