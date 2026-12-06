import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { person } from "@/lib/resume";

const LINK = "transition-colors hover:text-snow";

// Dark in both themes.
export function NightFooter() {
  return (
    <footer className="ts-dark bg-night">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-10 text-sm text-fog md:px-8">
        <span>© 2026 {person.shortName}</span>
        <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/projects" className={LINK}>
            <span className="m-uline">Projects</span>
          </Link>
          <Link href="/blog" className={LINK}>
            <span className="m-uline">Blog</span>
          </Link>
          <Link href="/contact" className={LINK}>
            <span className="m-uline">Contact</span>
          </Link>
          <a href={person.github.url} target="_blank" rel="noopener noreferrer" className={LINK}>
            <span className="m-uline">GitHub</span>
          </a>
          <a href={person.linkedin.url} target="_blank" rel="noopener noreferrer" className={LINK}>
            <span className="m-uline">LinkedIn</span>
          </a>
          <a href={`mailto:${person.email}`} className={`group inline-flex items-center gap-1 ${LINK}`}>
            <span className="m-uline">Email</span>
            <ArrowUpRight aria-hidden className="m-arrow size-3.5" />
          </a>
        </span>
      </div>
    </footer>
  );
}
