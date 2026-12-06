import { ArrowUpRight } from "lucide-react";

// App Store links read "App Store"; anything else shows its domain (kataxx.netlify.app).
function linkLabel(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return host === "apps.apple.com" ? "App Store" : host;
}

// A small pill beside a project's name that opens its public page in a new tab.
export function LinkLabel({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-1 rounded-full border border-line bg-panel px-2.5 py-0.5 font-mono text-xs font-normal tracking-normal text-fog transition-colors hover:border-line-strong hover:text-snow"
    >
      {linkLabel(href)}
      <ArrowUpRight aria-hidden className="m-arrow size-3.5" />
    </a>
  );
}
