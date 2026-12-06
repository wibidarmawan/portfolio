import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";
import { Reveal } from "@/components/night/reveal";
import { LinkLabel } from "@/components/night/link-label";
import type { Platform, Release } from "@/lib/resume";

// One home page feature row per shipped app: the words on one side, and on the other a framed
// panel in the app's own colour with hairline guides, corner marks and a faint circle, the app's
// screen rising out of its bottom edge. Rows alternate sides on wide screens.
//
// Motion, after tasteskill.dev's feature cards: the row itself stands. The first time the
// words are on screen they rise in line by line (.m-up, --k) and the stack chips tick in
// one by one (.m-chip, --c); the first time the panel is on screen its circle and corner
// marks settle and the screen rises out of the bottom edge. Words and panel reveal on their
// own, so on a phone, where the panel sits under the words, it still plays when it arrives.
// Both wait until they are a quarter of the way up the screen (REVEAL_AT), a little later
// than the rest of the page, so the row is well in view when it plays.

type Shipped = Release["shipped"][number] & {
  company: string;
  roleLabel: string;
  period: string;
};

const DOT: Record<Platform, string> = { iOS: "bg-ios", Android: "bg-android", Web: "bg-web" };

const REVEAL_AT = 0.25;

// The order of a line or mark in its entrance (70ms apart).
const k = (n: number) => ({ "--k": n }) as CSSProperties;

export function ShowcaseRow({ s, flip }: { s: Shipped; flip: boolean }) {
  return (
    <article className="grid overflow-hidden rounded-[1.75rem] border border-line bg-panel p-2 md:grid-cols-2">
      <Reveal
        at={REVEAL_AT}
        className={cn(
          "flex flex-col justify-center px-5 py-8 sm:px-8 md:px-12 md:py-14",
          flip && "md:order-2",
        )}
      >
        <p className="m-up flex items-center gap-3 text-sm" style={k(0)}>
          <span className="inline-flex items-center gap-2 font-medium text-snow">
            <span aria-hidden className={cn("size-2 rounded-full", DOT[s.platform])} />
            {s.platform}
          </span>
          <span className="font-mono text-xs text-fog">{s.period}</span>
        </p>
        <h3 style={k(1)} className="m-up mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.03em]">
          {s.name}
          {s.link && <LinkLabel href={s.link} />}
        </h3>
        <p className="m-up mt-2 text-sm text-fog" style={k(2)}>
          {s.company} · {s.roleLabel}
        </p>
        {s.summary && (
          <p className="m-up mt-5 max-w-[32rem] text-[1.0625rem] leading-relaxed text-prose" style={k(3)}>
            {s.summary}
          </p>
        )}
        <ul className="mt-6 flex flex-wrap gap-1.5" style={{ "--m-chips-at": "380ms" } as CSSProperties}>
          {s.stack.split(", ").map((tech, c) => (
            <li
              key={tech}
              style={{ "--c": c } as CSSProperties}
              className="m-chip rounded-md border border-line bg-night px-2 py-0.5 font-mono text-[11px] text-dim"
            >
              {tech}
            </li>
          ))}
        </ul>
        {s.writeup && (
          <Link
            href={`/projects/${s.writeup}`}
            style={k(4)}
            className="m-up group mt-7 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-snow"
          >
            <span className="m-uline">Read the write-up</span>
            <ArrowRight aria-hidden className="m-arrow size-4" />
          </Link>
        )}
      </Reveal>

      <Panel tone={s.tone}>
        {s.visual &&
          (s.visual.framed ? (
            <div className="showcase-phone">
              <div className="showcase-phone__screen">
                <Image
                  src={s.visual.src}
                  alt={s.visual.alt}
                  width={s.visual.width}
                  height={s.visual.height}
                  sizes="270px"
                  className="w-full"
                />
              </div>
            </div>
          ) : (
            <Image
              src={s.visual.src}
              alt={s.visual.alt}
              width={s.visual.width}
              height={s.visual.height}
              sizes="280px"
              className="showcase-shot"
            />
          ))}
      </Panel>
    </article>
  );
}

function Panel({ tone = "var(--color-brand)", children }: { tone?: string; children: React.ReactNode }) {
  return (
    <Reveal at={REVEAL_AT} className="showcase-panel" style={{ "--tone": tone } as CSSProperties}>
      <span aria-hidden className="showcase-circle" />
      <span aria-hidden className="showcase-guides" />
      {(["tl", "tr", "bl", "br"] as const).map((c, i) => (
        <span key={c} aria-hidden className={`showcase-mark showcase-mark--${c}`} style={k(i)} />
      ))}
      <div className="showcase-stage">{children}</div>
    </Reveal>
  );
}
