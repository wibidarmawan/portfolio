import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NightFooter } from "@/components/night/footer";
import { KitMount } from "@/components/night/kit-mount";
import { NightNav } from "@/components/night/nav";
import { PageTransition } from "@/components/night/page-transition";
import "./globals.css";

// Geist for text, Geist Mono only for code and data.
const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Christianto W. Darmawan, iOS Engineer",
    template: "%s · Christianto W. Darmawan",
  },
  description:
    "iOS engineer in Jakarta who has shipped on iOS, Android and the web. Open to senior iOS roles and freelance iOS work.",
};

// Runs before first paint on a full load. The kit's mark (mo-js, and its 2.5s safety
// net) lets a moment wait for its module instead of flashing.
// The hero's entrance is skipped under reduced motion, so the hero stands.
const ENTER_SCRIPT = `(function(){try{var d=document.documentElement;d.classList.add('mo-js');setTimeout(function(){d.classList.add("mo-safe")},2500);if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("m-enter");window.__mEnterAt=performance.now();setTimeout(function(){d.classList.add("m-enter-done")},700)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-motion
      className={`${geist.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* The hero's words wait for HeroEnter instead of flashing (see globals.css, Motion). */}
        <script dangerouslySetInnerHTML={{ __html: ENTER_SCRIPT }} />
        {/* Taste Skill's moments loader, fetched early; KitMount runs it. */}
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
      </head>
      <body className="flex min-h-full flex-col bg-night text-snow">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-snow focus:px-4 focus:py-2 focus:text-night"
        >
          Skip to content
        </a>
        <NightNav />
        <div className="flex-1">
          <PageTransition>{children}</PageTransition>
        </div>
        <NightFooter />
        <KitMount />
      </body>
    </html>
  );
}
