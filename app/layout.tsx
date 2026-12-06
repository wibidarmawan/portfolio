import type { Metadata } from "next";
import localFont from "next/font/local";
import { NightFooter } from "@/components/night/footer";
import { NightNav } from "@/components/night/nav";
import { PageTransition } from "@/components/night/page-transition";
import { SmoothScroll } from "@/components/night/smooth-scroll";
import { pageMetadata, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

// Self-hosted Geist variable fonts for zero-network builds and consistent metrics.
const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
  display: "swap",
});
const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
});

const description =
  "Software engineer in Jakarta who has shipped on iOS, Android and the web. Open to full-time roles and freelance projects, on any platform or stack.";

export const metadata: Metadata = {
  ...pageMetadata({ description, path: "/" }),
  metadataBase: siteUrl,
  title: {
    default: siteName,
    template: "%s · Christianto W. Darmawan",
  },
};

// Runs synchronously before first paint: applies saved or system color theme
// (dark by default) and starts the hero entrance unless reduced motion is set.
const BOOT_SCRIPT = `(function(){try{var d=document.documentElement;var pref=localStorage.getItem("portfolio-theme")||"dark";var resolved=pref==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):(pref==="light"?"light":"dark");d.setAttribute("data-theme",resolved);d.setAttribute("data-theme-pref",pref);d.classList.add("mo-js");setTimeout(function(){d.classList.add("mo-safe")},2500);if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("m-enter");window.__mEnterAt=performance.now();setTimeout(function(){d.classList.add("m-enter-done")},700)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-motion
      className={`${geist.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
      </head>
      {/* suppressHydrationWarning: browser extensions (ColorZilla's cz-shortcut-listen, Grammarly)
          add attributes to <body> before React hydrates. It covers <body>'s own attributes only. */}
      <body className="flex min-h-full flex-col bg-night text-snow" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-snow focus:px-4 focus:py-2 focus:text-night"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <NightNav />
        <div className="flex-1">
          <PageTransition>{children}</PageTransition>
        </div>
        <NightFooter />
      </body>
    </html>
  );
}
