import { ArrowRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Scrub } from "@/components/night/scrub";
import { cn } from "cn";
import { CodeMorph } from "@/components/night/code-morph";
import { EnterSection, MaskWords } from "@/components/night/hero-enter";
import { ExperienceTimeline } from "@/components/night/timeline";
import { compatibility, person, releases, type Platform } from "@/lib/resume";

const mailto = `mailto:${person.email}`;

const DOT: Record<Platform, string> = {
  iOS: "bg-ios",
  Android: "bg-android",
  Web: "bg-web",
};

// Shipped apps, newest role first, with the company and period they came from.
const shipped = releases.flatMap((r) =>
  r.shipped.map((s) => ({ ...s, company: r.company, period: r.period })),
);

export default function About() {
  return (
    <>
      <main id="main">
        <Hero />
        <Experience />
        <Shipped />
        <Toolkit />
      </main>
      <ContactBand />
    </>
  );
}

/* ── First screen: who he is, and the same component on three platforms ── */

function Hero() {
  return (
    <EnterSection aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Faint grid, fading out from the code panel. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_70%)]"
      />
      {/* Scroll: as the hero leaves, the words lift away and dim, and the panel sinks back a little. */}
      <Scrub
        start={0}
        end={0}
        className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pb-20 pt-12 md:px-8 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16 lg:pb-28 lg:pt-24"
      >
        <div className="m-exit-text">
          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,5.6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] [text-wrap:balance]"
          >
            <MaskWords text={person.name} />
          </h1>
          <p className="m-follow mt-5 text-lg text-fog [--f:0]">
            {person.role} · {person.location.split(",")[0]}, {person.timezone}
          </p>
          <p className="m-follow mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-[#cfcfcf] [--f:1]">
            I build and ship iOS apps end to end, and I&apos;ve shipped on Android and the
            web myself. Here is the same small button, the way I&apos;d write it on each.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group m-follow press inline-flex h-11 items-center gap-2 rounded-lg bg-snow px-5 text-[0.9375rem] font-medium text-night hover:bg-white [--f:2]"
            >
              Contact me
              <ArrowRight aria-hidden className="m-arrow size-4" />
            </Link>
            <Link
              href="/projects"
              className="m-follow press inline-flex h-11 items-center rounded-lg border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow hover:border-[#3a3a3a] hover:bg-[#161616] [--f:3]"
            >
              View projects
            </Link>
          </div>
          <p className="m-follow mt-6 flex items-center gap-2 text-sm text-fog [--f:4]">
            <span aria-hidden className="size-1.5 rounded-full bg-snow" />
            Open to senior iOS roles and freelance work
          </p>
        </div>
        <div className="m-exit-panel">
          <div className="m-settle">
            <CodeMorph />
          </div>
        </div>
      </Scrub>
    </EnterSection>
  );
}

/* ── Shared section heading ── */

function SectionHead({ id, title, lede }: { id: string; title: string; lede: string }) {
  return (
    <div className="mb-10 md:mb-12">
      <h2 id={id} className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-[-0.03em]">
        {title}
      </h2>
      <p className="mt-3 max-w-[40rem] text-fog">{lede}</p>
    </div>
  );
}

/* ── Experience: three roles, newest first ── */

function Experience() {
  return (
    <section aria-labelledby="experience-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHead
          id="experience-title"
          title="Experience"
          lede="Since 2021, across three companies: Android first, iOS the same year, and the web in 2024."
        />
        <ExperienceTimeline releases={releases} />
      </div>
    </section>
  );
}

/* ── Shipped apps ──
   The page's dealt moment (iris-opens): the section sits on its own blue-black
   ground, and as it scrolls in, a disc with a blue hairline ring opens through a
   panel of the page's ground to show it; each block fades in whole once the disc
   holds it. Scrubbed, so it closes again on the way up. Nothing inside moves. */

function Shipped() {
  return (
    <section
      aria-labelledby="shipped-title"
      data-moment="iris-opens"
      data-moment-opts='{"from": "base"}'
      className="border-t border-line bg-[color-mix(in_oklab,#0a84ff_9%,#0a0a0a)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-4">
          <SectionHead
            id="shipped-title"
            title="Shipped"
            lede="Apps I built and released, on the platform they shipped to."
          />
          <Link
            href="/projects"
            className="group mb-10 inline-flex items-center gap-1.5 text-sm text-fog transition-colors hover:text-snow md:mb-12"
          >
            <span className="m-uline">All projects</span>
            <ArrowRight aria-hidden className="m-arrow size-4" />
          </Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Five cards: the newest spans two columns so every row fills. */}
          {shipped.map((s, i) => (
            <li key={s.name} className={cn(i === 0 && "sm:col-span-2")}>
              {/* No link, so the card never moves (Taste Skill: a card without a link stays still). */}
              <div className="h-full rounded-xl border border-line bg-panel">
                <div className="flex h-full flex-col justify-between gap-10 p-6">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="inline-flex items-center gap-2 text-snow">
                      <span aria-hidden className={cn("size-2 rounded-full", DOT[s.platform])} />
                      {s.platform}
                    </span>
                    <span className="font-mono text-xs text-fog">{s.period}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] [text-wrap:balance]">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-sm text-fog">{s.company}</p>
                    <p className="mt-4 font-mono text-xs leading-relaxed text-[#8a8a8a]">{s.stack}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Toolkit ── */

function Toolkit() {
  const isPlatform = (label: string) => ["iOS", "Android", "Web"].includes(label);
  return (
    <section aria-labelledby="toolkit-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHead
          id="toolkit-title"
          title="Toolkit"
          lede="iOS is where I go deepest; Android and the web are where I've shipped too."
        />
        {/* Scroll: each platform draws a line in its colour along its top edge and rises into
            place, one after another, then the rows below slide in. */}
        <Scrub start={0.92} end={0.6}>
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
          {compatibility.filter((c) => isPlatform(c.label)).map((p, i) => (
            <div key={p.label} className="m-step relative bg-night p-6" style={{ "--i": i } as CSSProperties}>
              <span aria-hidden className={cn("m-step-line absolute inset-x-0 top-0 h-0.5", DOT[p.label as Platform])} />
              <p className="flex items-center gap-2 font-medium">
                <span aria-hidden className={cn("size-2 rounded-full", DOT[p.label as Platform])} />
                {p.label}
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-fog">{p.value}</p>
            </div>
          ))}
        </div>
        <dl className="mt-8 grid gap-x-10 gap-y-4 text-[0.9375rem] md:grid-cols-[8rem_1fr]">
          {compatibility.filter((c) => !isPlatform(c.label)).map((r, i) => (
            <div key={r.label} className="contents">
              <dt className="m-row text-fog" style={{ "--i": i + 3 } as CSSProperties}>{r.label}</dt>
              <dd className="m-row text-[#cfcfcf]" style={{ "--i": i + 3 } as CSSProperties}>{r.value}</dd>
            </div>
          ))}
        </dl>
        </Scrub>
      </div>
    </section>
  );
}

/* ── Contact ── */

function ContactBand() {
  return (
    // Scroll (Taste Skill's word-highlight moment): the statement rests at half ink and
    // turns to ink word by word as it crosses the middle of the screen, "iOS" to blue.
    <section aria-labelledby="contact-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <h2
          id="contact-title"
          data-moment="word-highlight"
          className="max-w-[18ch] text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] [text-wrap:balance]"
        >
          Let&apos;s build your next <strong>iOS</strong> release.
        </h2>
        <p className="mt-5 max-w-[36rem] text-lg text-fog">{person.availability}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="group press inline-flex h-11 items-center gap-2 rounded-lg bg-snow px-5 text-[0.9375rem] font-medium text-night hover:bg-white"
          >
            Send a message
            <ArrowRight aria-hidden className="m-arrow size-4" />
          </Link>
          <a
            href={mailto}
            className="press inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-panel px-5 text-[0.9375rem] font-medium transition-colors hover:border-[#3a3a3a] hover:bg-[#161616]"
          >
            <Mail aria-hidden className="size-4" />
            {person.email}
          </a>
          <a
            href={person.phoneHref}
            className="press inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-panel px-5 text-[0.9375rem] font-medium transition-colors hover:border-[#3a3a3a] hover:bg-[#161616]"
          >
            <Phone aria-hidden className="size-4" />
            {person.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
