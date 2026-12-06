import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "cn";
import { DraftBadge } from "@/components/night/draft-badge";
import { LinkLabel } from "@/components/night/link-label";
import { Moment } from "@/components/night/moment";
import { PageHead } from "@/components/night/page-head";
import { SharedTitle } from "@/components/night/shared-title";
import { formatMonth, projects } from "@/lib/content";
import { personal, releases, type Platform } from "@/lib/resume";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: "Apps shipped by Christianto Wibisono Darmawan on iOS, Android and the web.",
  path: "/projects",
});

const DOT: Record<Platform, string> = { iOS: "bg-ios", Android: "bg-android", Web: "bg-web" };

// Each shipped app with the role it came from and what he built in it. Uses the app's own
// `built` description when there is one, so this page doesn't repeat the home page's role bullets.
const shipped = releases.flatMap((r) =>
  r.shipped.map((s) => ({
    ...s,
    company: r.company,
    period: s.period ?? r.period,
    role: s.role ?? r.role,
    did: s.built ?? s.notes.map((n) => r.changes[n]),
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
        <Moment as="dl" moment="counter-rolls" className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-fog">{f.label}</dt>
              <dd className="text-[clamp(2.25rem,4vw,3rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums" data-count>
                {f.value}
              </dd>
            </div>
          ))}
        </Moment>
      </PageHead>
      <main id="main" className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <ol className="border-t border-line">
          {shipped.map((s) => (
            <ProjectRow
              key={s.name}
              name={s.name}
              href={s.writeup && published.has(s.writeup) ? `/projects/${s.writeup}` : undefined}
              link={s.link}
              platform={s.platform}
              period={s.period}
              source={s.company}
              subtitle={s.role}
              did={s.did}
              stack={s.stack}
            />
          ))}
        </ol>

        {personal.length > 0 && (
          <section aria-labelledby="personal-title" className="mt-20 md:mt-28">
            <h2 id="personal-title" className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-[-0.03em]">
              Personal projects
            </h2>
            <p className="mt-3 max-w-[60ch] text-fog">Built on my own time, outside any employer.</p>
            <ol className="mt-8 border-t border-line">
              {personal.map((p) => (
                <ProjectRow
                  key={p.name}
                  name={p.name}
                  href={p.writeup && published.has(p.writeup) ? `/projects/${p.writeup}` : undefined}
                  link={p.link}
                  platform={p.platform}
                  period={p.period}
                  source="Personal"
                  subtitle={p.summary}
                  did={p.did}
                  stack={p.stack}
                  draft={p.draft}
                  heading="h3"
                />
              ))}
            </ol>
          </section>
        )}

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

type ProjectRowProps = {
  name: string;
  // The title links to this: a write-up on this site.
  href?: string;
  // A public URL (live site, App Store, repo), shown as a label beside the title.
  link?: string;
  platform: Platform;
  period: string;
  source: string;
  subtitle: string;
  did: string[];
  stack: string;
  draft?: boolean;
  // h2 in the main list, h3 under a section heading.
  heading?: "h2" | "h3";
};

function ProjectRow({ name, href, link, platform, period, source, subtitle, did, stack, draft, heading: Heading = "h2" }: ProjectRowProps) {
  return (
    <li className="grid gap-x-10 gap-y-5 border-b border-line py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:py-12">
      <div className="space-y-1.5 text-sm">
        <p className="flex items-center gap-2 font-medium">
          <span aria-hidden className={cn("size-2 rounded-full", DOT[platform])} />
          {platform}
        </p>
        <p className="font-mono text-xs text-fog">{period}</p>
        <p className="pt-2 text-fog">{source}</p>
      </div>
      <div>
        <Heading className="flex max-w-[30ch] flex-wrap items-center gap-x-3 gap-y-2 text-[clamp(1.375rem,2.4vw,1.75rem)] font-semibold leading-snug tracking-[-0.03em] [text-wrap:balance]">
          {href ? (
            <Link href={href} className="group inline-flex items-start gap-2 hover:text-snow-pure">
              {name}
              <ArrowRight aria-hidden className="mt-1.5 size-5 shrink-0 text-fog m-arrow" />
            </Link>
          ) : (
            name
          )}
          {link && <LinkLabel href={link} />}
          {draft && <DraftBadge />}
        </Heading>
        <p className="mt-1.5 text-fog">{subtitle}</p>
        <ul className="mt-6 max-w-[46rem] space-y-2.5 text-[0.9375rem] leading-relaxed text-prose">
          {did.map((d) => (
            <li key={d} className="grid grid-cols-[1rem_1fr]">
              <span aria-hidden className="mt-[0.6rem] size-1 rounded-full bg-rule-dim" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2">
          {stack.split(", ").map((t) => (
            <li key={t} className="rounded-md border border-line bg-panel px-2 py-1 font-mono text-xs text-fog">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
