import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "cn";
import { DraftBadge } from "@/components/night/draft-badge";
import { PageHead } from "@/components/night/page-head";
import { SharedTitle } from "@/components/night/shared-title";
import { formatMonth, projects } from "@/lib/content";
import { releases, type Platform } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Projects",
  description: "Apps shipped by Christianto Wibisono Darmawan on iOS, Android and the web.",
};

const DOT: Record<Platform, string> = { iOS: "bg-ios", Android: "bg-android", Web: "bg-web" };

// Each shipped app with the role it came from and what he did on it.
const shipped = releases.flatMap((r) =>
  r.shipped.map((s) => ({
    ...s,
    company: r.company,
    period: r.period,
    role: r.role,
    did: s.notes.map((n) => r.changes[n]),
  })),
);

// Proof figures, all counted from the résumé data.
const figures = [
  { value: shipped.length, label: "apps shipped" },
  { value: new Set(shipped.map((s) => s.platform)).size, label: "platforms" },
  { value: releases.length, label: "companies" },
];

export default async function ProjectsPage() {
  const writeups = await projects.all();
  const published = new Set(writeups.map((w) => w.slug));

  return (
    <>
      <PageHead
        title="Projects"
        lede="The apps I've built and shipped, what I did on each, and the stack it shipped with."
      >
        {/* The page's dealt moment (counter-rolls): the figures roll once like an odometer
            and stop on the real count, written here as their final value. */}
        <dl data-moment="counter-rolls" className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-fog">{f.label}</dt>
              <dd className="text-[clamp(2.25rem,4vw,3rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums" data-count>
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </PageHead>
      <main id="main" className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <ol className="border-t border-line">
          {shipped.map((s) => {
            const href = s.writeup && published.has(s.writeup) ? `/projects/${s.writeup}` : null;
            return (
              <li key={s.name} className="grid gap-x-10 gap-y-5 border-b border-line py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:py-12">
                <div className="space-y-1.5 text-sm">
                  <p className="flex items-center gap-2 font-medium">
                    <span aria-hidden className={cn("size-2 rounded-full", DOT[s.platform])} />
                    {s.platform}
                  </p>
                  <p className="font-mono text-xs text-fog">{s.period}</p>
                  <p className="pt-2 text-fog">{s.company}</p>
                </div>
                <div>
                  <h2 className="max-w-[30ch] text-[clamp(1.375rem,2.4vw,1.75rem)] font-semibold leading-snug tracking-[-0.03em] [text-wrap:balance]">
                    {href ? (
                      <Link href={href} className="group inline-flex items-start gap-2 hover:text-white">
                        {s.name}
                        <ArrowRight aria-hidden className="mt-1.5 size-5 shrink-0 text-fog m-arrow" />
                      </Link>
                    ) : (
                      s.name
                    )}
                  </h2>
                  <p className="mt-1.5 text-fog">{s.role}</p>
                  <ul className="mt-6 max-w-[46rem] space-y-2.5 text-[0.9375rem] leading-relaxed text-[#cfcfcf]">
                    {s.did.map((d) => (
                      <li key={d} className="grid grid-cols-[1rem_1fr]">
                        <span aria-hidden className="mt-[0.6rem] size-1 rounded-full bg-[#5a5a5a]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.stack.split(", ").map((t) => (
                      <li key={t} className="rounded-md border border-line bg-panel px-2 py-1 font-mono text-xs text-fog">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>

        {writeups.length > 0 && (
          <section aria-labelledby="writeups-title" className="mt-20 md:mt-28">
            <h2 id="writeups-title" className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-[-0.03em]">
              Write-ups
            </h2>
            <ol className="mt-8 border-t border-line">
              {writeups.map(({ slug, meta, minutes }) => (
                <li key={slug} className="border-b border-line">
                  <Link
                    href={`/projects/${slug}`}
                    className="group grid gap-x-10 gap-y-2 py-7 md:grid-cols-[14rem_minmax(0,1fr)_auto] md:items-baseline"
                  >
                    <span className="font-mono text-sm text-fog">{formatMonth(meta.date)}</span>
                    <span>
                      <span className="flex flex-wrap items-center gap-2 text-lg font-semibold tracking-[-0.02em]">
                        <SharedTitle id={`/projects/${slug}`}>
                          <span>{meta.title}</span>
                        </SharedTitle>
                        {meta.draft && <DraftBadge />}
                      </span>
                      <span className="mt-1 block max-w-[60ch] text-fog">{meta.summary}</span>
                    </span>
                    <span className="flex items-center gap-2 font-mono text-xs text-fog">
                      {minutes} min read
                      <ArrowRight aria-hidden className="size-4 m-arrow" />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}
      </main>
    </>
  );
}
