"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { person } from "@/lib/resume";
import { ThemeSwitcher } from "./theme-switcher";

const LINKS = [
  { href: "/", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

// The lens behind the glass: a displacement map that is neutral grey in the middle and
// ramps at the edges, so the backdrop bends only along the rim. Drawn at the nav's own pixel
// size, so the bent band keeps the same width on a phone and on a desktop.
function lensMap(w: number, h: number) {
  const ex = Math.min(30, w * 0.08) / w;
  const ey = 0.34;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset="${ex}" stop-color="#800000"/><stop offset="${1 - ex}" stop-color="#800000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="${ey}" stop-color="#008000"/><stop offset="${1 - ey}" stop-color="#008000"/><stop offset="1" stop-color="#0f0"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#x)"/><rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// Only Chromium draws an SVG filter as a backdrop-filter; elsewhere the glass stays frosted.
function useLens(ref: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("userAgentData" in navigator)) return;
    const ro = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize[0];
      setSize({ w: Math.round(box.inlineSize), h: Math.round(box.blockSize) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

// A floating liquid glass pill at the top of every page (dark in both themes). On phones the
// links sit in a second row inside it.
export function NightNav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const lens = useLens(navRef);
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      {lens && (
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter
            id="lg-refract"
            x="0"
            y="0"
            width={lens.w}
            height={lens.h}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={lensMap(lens.w, lens.h)}
              x="0"
              y="0"
              width={lens.w}
              height={lens.h}
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="36"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}
      <nav
        ref={navRef}
        aria-label="Primary"
        data-refract={lens ? "" : undefined}
        className="liquid-glass ts-dark mx-auto max-w-6xl rounded-2xl px-4 sm:px-5"
      >
        <div className="flex h-16 items-center justify-between gap-4 sm:gap-6">
          <Link
            href="/"
            className="truncate whitespace-nowrap text-[0.9375rem] font-semibold tracking-[-0.01em] text-snow"
          >
            {person.shortName}
          </Link>
          <div className="flex items-center gap-2.5 sm:gap-4">
            <NavLinks pathname={pathname} className="hidden sm:flex" />
            <ThemeSwitcher />
          </div>
        </div>
        <NavLinks pathname={pathname} className="-mx-2.5 -mt-1 flex h-10 sm:hidden" />
      </nav>
    </header>
  );
}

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
