import { ArrowRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { cn } from "cn";
import { EnterSection, MaskWords } from "@/components/night/hero-enter";
import { HeroTerminal } from "@/components/night/hero-terminal";
import { Moment } from "@/components/night/moment";
import { ExperienceTimeline } from "@/components/night/timeline";
import { GitHubIcon, LinkedInIcon } from "@/components/night/brand-icons";
import { ShowcaseRow } from "@/components/night/shipped-showcase";
import { Reveal } from "@/components/night/reveal";
import { compatibility, person, releases, type Platform } from "@/lib/resume";
import { absoluteUrl, jsonLd } from "@/lib/site";

const mailto = `mailto:${person.email}`;

const DOT: Record<Platform, string> = {
  iOS: "bg-ios",
  Android: "bg-android",
  Web: "bg-web",
};

// The three newest shipped apps, as feature rows, with the company and period they came
// from. The Projects page lists every app.
const HOME_SHIPPED_LIMIT = 3;
const shipped = releases
  .flatMap((r) =>
    r.shipped.map((s) => ({
      ...s,
      company: r.company,
      roleLabel: s.role ?? r.role,
      period: s.period ?? r.period,
    })),
  )
  .slice(0, HOME_SHIPPED_LIMIT);

// Tells search engines who this site is about, with the profiles that confirm it.
const personData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  alternateName: person.shortName,
  jobTitle: person.role,
  email: `mailto:${person.email}`,
  url: absoluteUrl("/"),
  address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
  sameAs: [person.github.url, person.linkedin.url],
  knowsAbout: ["iOS development", "Swift", "SwiftUI", "The Composable Architecture", "Android", "Vue.js"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Sam Ratulangi University" },
};

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(personData) }} />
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

/* ── First screen: who he is, beside an interactive portfolio terminal ── */

function Hero() {
  return (
    <EnterSection aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Faint architectural grid fading out from behind the terminal */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 [background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_70%)]"
      />
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pb-20 pt-12 md:px-8 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,38.5rem)] lg:gap-14 lg:pb-28 lg:pt-24">
        <div>
          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,5.4vw,4.15rem)] font-semibold leading-[1.02] tracking-[-0.04em] [text-wrap:balance]"
          >
            <MaskWords text={person.name} />
          </h1>
          <p className="m-follow mt-5 text-lg text-fog [--f:0]">
            {person.role} · {person.location.split(",")[0]}, {person.timezone}
          </p>
          <p className="m-follow mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-prose [--f:1]">
            I build and ship iOS apps end to end — from architecture and SwiftUI interfaces to App
            Store Connect — and I&apos;ve shipped on Android and the web myself. Explore my work
            through the terminal or scroll below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group m-follow press inline-flex h-11 items-center gap-2 rounded-lg bg-snow px-5 text-[0.9375rem] font-medium text-night hover:bg-snow-pure [--f:2]"
            >
              Contact me
              <ArrowRight aria-hidden className="m-arrow size-4" />
            </Link>
            <Link
              href="/projects"
              className="m-follow press inline-flex h-11 items-center rounded-lg border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow hover:border-line-strong hover:bg-raised [--f:3]"
            >
              View projects
            </Link>
          </div>
          <p className="m-follow mt-6 flex items-center gap-2 text-sm text-fog [--f:4]">
            <span aria-hidden className="size-1.5 rounded-full bg-snow" />
            Open to senior iOS roles and freelance work
          </p>
        </div>
        <div className="m-settle">
          <HeroTerminal />
        </div>
      </div>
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
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line">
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

/* ── Shipped apps ── */

function Shipped() {
  return (
    <section
      id="shipped"
      aria-labelledby="shipped-title"
      className="border-t border-line bg-[color-mix(in_oklab,var(--color-gold)_7%,var(--bg))]"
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
        {/* Each app is a feature row (words beside its screen), sides alternating; the rows
            rise into place one after another the first time the list is on screen. */}
        <Reveal as="ul" className="m-rise grid gap-5">
          {shipped.map((s, i) => (
            <li key={s.name} style={{ "--i": i } as CSSProperties}>
              <ShowcaseRow s={s} flip={i % 2 === 1} />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ── Toolkit & Education ── */

function Toolkit() {
  const isPlatform = (label: string) => ["iOS", "Android", "Web"].includes(label);
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHead
          id="toolkit-title"
          title="Toolkit"
          lede="iOS is where I go deepest; Android and the web are where I've shipped too."
        />
        {/* On first view each platform's colour bar draws out, its skills fade in under it,
            then the SDKs, Tooling and Education rows slide in. */}
        <Reveal className="m-bars">
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
          {compatibility
            .filter((c) => isPlatform(c.label))
            .map((p, i) => (
              <div key={p.label} style={{ "--i": i } as CSSProperties} className="bg-night p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 font-medium text-snow">
                    <span
                      aria-hidden
                      className={cn("size-2 rounded-full", DOT[p.label as Platform])}
                    />
                    {p.label}
                  </p>
                  <span
                    aria-hidden
                    className={cn("m-bar h-0.5 w-8 rounded-full", DOT[p.label as Platform])}
                  />
                </div>
                <p className="m-skills mt-4 text-[0.9375rem] leading-relaxed text-prose">{p.value}</p>
              </div>
            ))}
        </div>
        <dl className="mt-8 divide-y divide-line border-y border-line text-[0.9375rem]">
          {compatibility
            .filter((c) => !isPlatform(c.label))
            .map((r, j) => (
              <div
                key={r.label}
                style={{ "--j": j } as CSSProperties}
                className="m-row grid gap-x-10 gap-y-1.5 py-4 md:grid-cols-[10rem_1fr]"
              >
                <dt className="font-medium text-fog">{r.label}</dt>
                <dd className="text-prose">{r.value}</dd>
              </div>
            ))}
        </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Contact ── */

function ContactBand() {
  return (
    <section aria-labelledby="contact-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <Moment
          as="h2"
          id="contact-title"
          moment="word-highlight"
          className="max-w-[18ch] text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] [text-wrap:balance]"
        >
          Let&apos;s build your next <strong>iOS</strong> release.
        </Moment>
        <p className="mt-5 max-w-[36rem] text-lg text-fog">{person.availability}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="group press inline-flex h-11 items-center gap-2 rounded-lg bg-snow px-5 text-[0.9375rem] font-medium text-night hover:bg-snow-pure"
          >
            Send a message
            <ArrowRight aria-hidden className="m-arrow size-4" />
          </Link>
          <a
            href={mailto}
            className="press inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow transition-colors hover:border-line-strong hover:bg-raised"
          >
            <Mail aria-hidden className="size-4 text-fog" />
            {person.email}
          </a>
          <a
            href={person.phoneHref}
            className="press inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow transition-colors hover:border-line-strong hover:bg-raised"
          >
            <Phone aria-hidden className="size-4 text-fog" />
            {person.phone}
          </a>
          <a
            href={person.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow transition-colors hover:border-line-strong hover:bg-raised"
          >
            <GitHubIcon aria-hidden className="size-4 text-fog" />
            GitHub
          </a>
          <a
            href={person.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow transition-colors hover:border-line-strong hover:bg-raised"
          >
            <LinkedInIcon aria-hidden className="size-4 text-fog" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
