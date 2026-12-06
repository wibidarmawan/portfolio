import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold tracking-[-0.04em]">Page not found</h1>
      <p className="mt-4 text-lg text-fog">There&apos;s no page at this address.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="press inline-flex h-11 items-center rounded-lg bg-snow px-5 text-[0.9375rem] font-medium text-night transition-colors hover:bg-snow-pure">
          Go to About
        </Link>
        <Link href="/projects" className="press inline-flex h-11 items-center rounded-lg border border-line bg-panel px-5 text-[0.9375rem] font-medium transition-colors hover:border-line-strong hover:bg-raised">
          See projects
        </Link>
      </div>
    </main>
  );
}
