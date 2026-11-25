import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { person } from "@/lib/resume";

export function NightFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-fog md:px-8">
        <span>© 2026 {person.shortName}</span>
        <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/projects" className="transition-colors hover:text-snow"><span className="m-uline">Projects</span></Link>
          <Link href="/blog" className="transition-colors hover:text-snow"><span className="m-uline">Blog</span></Link>
          <Link href="/contact" className="transition-colors hover:text-snow"><span className="m-uline">Contact</span></Link>
          <a href={`mailto:${person.email}`} className="group inline-flex items-center gap-1 transition-colors hover:text-snow">
            <span className="m-uline">Email</span>
            <ArrowUpRight aria-hidden className="m-arrow size-3.5" />
          </a>
        </span>
      </div>
    </footer>
  );
}
