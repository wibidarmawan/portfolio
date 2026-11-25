"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { person } from "@/lib/resume";

const LINKS = [
  { href: "/", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

// Sticky top bar on every page. On phones the links sit in a second row.
export function NightNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-night/75 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link href="/" className="whitespace-nowrap text-[0.9375rem] font-semibold tracking-[-0.01em] text-snow">
            {person.shortName}
          </Link>
          <div className="flex items-center gap-4">
            <NavLinks pathname={pathname} className="hidden sm:flex" />
            <Link
              href="/contact"
              className="press inline-flex h-9 shrink-0 items-center rounded-lg bg-snow px-3.5 text-sm font-medium text-night hover:bg-white"
            >
              Contact
            </Link>
          </div>
        </div>
        <NavLinks pathname={pathname} className="-mx-2.5 -mt-1 flex h-10 sm:hidden" />
      </nav>
    </header>
  );
}

// Words rest bare, brighten and draw a 1px line under them on hover; the current
// page wears a still 2px bar (Taste Skill: no gliding pill).
function NavLinks({ pathname, className }: { pathname: string; className?: string }) {
  return (
    <ul className={cn("items-center gap-1 text-sm", className)}>
      {LINKS.map((link) => {
        const current = isCurrent(pathname, link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "block px-2.5 py-1.5 transition-colors hover:text-snow",
                current ? "text-snow" : "text-fog",
              )}
            >
              <span className="m-uline">{link.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
