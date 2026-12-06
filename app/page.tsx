import { ArrowRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { EnterSection, MaskWords } from "@/components/night/hero-enter";
import { HeroTerminal } from "@/components/night/hero-terminal";
import { Moment } from "@/components/night/moment";
import { ExperienceTimeline } from "@/components/night/timeline";
import { GitHubIcon, LinkedInIcon } from "@/components/night/brand-icons";
import { ShowcaseRow } from "@/components/night/shipped-showcase";
import { Toolkit } from "@/components/night/toolkit";
import { person, releases } from "@/lib/resume";
import { absoluteUrl, jsonLd } from "@/lib/site";

const mailto = `mailto:${person.email}`;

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
  knowsAbout: [
    "Software development",
    "Mobile app development",
    "Web development",
    "iOS",
    "Swift",
    "SwiftUI",
    "Android",
    "Kotlin",
    "Vue.js",
    "TypeScript",
  ],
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
        <ToolkitSection />
      </main>
      <ContactBand />
    </>
  );
}

/* ── First screen: who he is, beside an interactive portfolio terminal ── */

function Hero() {
  return (
    // On the page's own ground, with a soft sunset glow behind the terminal (orange at its heart, violet around it). The glow is
    // centred on the terminal and masked to nothing before the hero's foot, and the hero
    // clips only sideways, so the terminal's halo can spill past its foot instead of being
    // cut on a line. It slides up under the floating nav pill.
    <EnterSection
      aria-labelledby="hero-title"
      className="relative isolate -mt-[var(--nav-h)] overflow-x-clip pt-[var(--nav-h)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(55%_32%_at_50%_72%,color-mix(in_oklab,var(--sunset-orange)_20%,transparent),transparent_75%),radial-gradient(85%_45%_at_50%_75%,color-mix(in_oklab,var(--sunset-violet)_14%,transparent),transparent_70%)] [mask-image:linear-gradient(to_bottom,#000_70%,transparent_98%)]"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-24 pt-14 text-center md:px-8 md:pb-32 md:pt-20">
        <h1
          id="hero-title"
          className="max-w-[16ch] text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] [text-wrap:balance]"
        >
          <MaskWords text={person.name} />
        </h1>
        <p className="m-follow mt-5 text-lg text-fog [--f:0]">
          {person.role} · {person.location.split(",")[0]}, {person.timezone}
        </p>
        <p className="m-follow mt-4 max-w-[38rem] text-[1.0625rem] leading-relaxed text-prose [--f:1]">
          I build and ship software end to end — native iOS and Android apps, web frontends, and
          whatever stack your project runs on. Explore my work through the terminal or scroll
          below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/contact"
            className="group m-follow press inline-flex h-11 items-center gap-2 rounded-xl bg-snow px-5 text-[0.9375rem] font-medium text-night hover:bg-snow-pure [--f:2]"
          >
            Contact me
            <ArrowRight aria-hidden className="m-arrow size-4" />
          </Link>
          <Link
            href="/projects"
            className="m-follow press inline-flex h-11 items-center rounded-xl border border-line bg-panel/80 px-5 text-[0.9375rem] font-medium text-snow hover:border-line-strong hover:bg-raised [--f:3]"
          >
            View projects
          </Link>
        </div>
        {/* The terminal sits in a light frame, tilted back; scrolling straightens and grows it
            (.hero-tilt in globals.css, tied to the scrollbar). */}
        <div className="m-settle mt-14 w-full max-w-[50rem] text-left [perspective:1400px] md:mt-16">
          <div className="hero-tilt rounded-[1.4rem] border border-line bg-panel/70 p-1.5 shadow-[0_30px_80px_-30px_rgb(26_14_8/0.35)] backdrop-blur-sm">
            <HeroTerminal />
          </div>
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
    <section id="experience" aria-labelledby="experience-title">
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
      className="border-t border-line"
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
        {/* Each app is a feature row (words beside its screen), sides alternating. The rows
            stand; as each comes on screen its words rise in and its screen rises out of the
            panel (see shipped-showcase.tsx). */}
        <ul className="grid gap-5">
          {shipped.map((s, i) => (
            <li key={s.name}>
              <ShowcaseRow s={s} flip={i % 2 === 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Toolkit & Education ── */

function ToolkitSection() {
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHead
          id="toolkit-title"
          title="Toolkit"
          lede="The stacks I've shipped with so far. A new one is just the next thing to learn."
        />
        <Toolkit />
      </div>
    </section>
  );
}

/* ── Contact ── */

function ContactBand() {
  return (
    <section aria-labelledby="contact-title" className="px-3 py-16 sm:px-5 md:py-24">
      {/* A dark card in both themes, warmed by a sunset glow from its top right corner. */}
      <div className="ts-dark relative isolate mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-line bg-night px-6 py-16 sm:px-10 md:px-14 md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(60%_70%_at_95%_0%,color-mix(in_oklab,var(--sunset-violet)_34%,transparent),transparent_70%),radial-gradient(40%_50%_at_100%_0%,color-mix(in_oklab,var(--sunset-orange)_26%,transparent),transparent_70%)]"
        />
        {/* The words start to turn once the heading's top is 90% down the screen (from: 0.9)
            and are all lit by the time its bottom is 70% down (to: 0.7), well before the
            middle, instead of the kit's 0.85 to 0.45. */}
        <Moment
          as="h2"
          id="contact-title"
          moment="word-highlight"
          opts='{"from":0.9,"to":0.7}'
          className="max-w-[18ch] text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] [text-wrap:balance]"
        >
          Let&apos;s build your next <strong>project</strong>, on any stack.
        </Moment>
        <p className="mt-5 max-w-[36rem] text-lg text-fog">{person.availability}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="group press inline-flex h-11 items-center gap-2 rounded-xl bg-snow px-5 text-[0.9375rem] font-medium text-night hover:bg-snow-pure"
          >
            Send a message
            <ArrowRight aria-hidden className="m-arrow size-4" />
          </Link>
          <a
            href={mailto}
            className="press inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow transition-colors hover:border-line-strong hover:bg-raised"
          >
            <Mail aria-hidden className="size-4 text-fog" />
            {person.email}
          </a>
          <a
            href={person.phoneHref}
            className="press inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow transition-colors hover:border-line-strong hover:bg-raised"
          >
            <Phone aria-hidden className="size-4 text-fog" />
            {person.phone}
          </a>
          <a
            href={person.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow transition-colors hover:border-line-strong hover:bg-raised"
          >
            <GitHubIcon aria-hidden className="size-4 text-fog" />
            GitHub
          </a>
          <a
            href={person.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-panel px-5 text-[0.9375rem] font-medium text-snow transition-colors hover:border-line-strong hover:bg-raised"
          >
            <LinkedInIcon aria-hidden className="size-4 text-fog" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
