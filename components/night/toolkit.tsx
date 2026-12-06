import type { CSSProperties, ReactNode } from "react";
import { cn } from "cn";
import { Reveal } from "@/components/night/reveal";
import {
  compatibility,
  firstShipped,
  iosToolkit,
  releases,
  type Platform,
} from "@/lib/resume";

// Home page Toolkit as a bento grid of cards: iOS large (its skills grouped), Android and
// Web beside it, then SDKs, tooling and education. Each platform card says when I first
// shipped on it and how many apps I shipped there. On first view each platform's colour bar
// draws out and its skills fade in, then the cards below fill in (.m-bars in globals.css).

const DOT: Record<Platform, string> = { iOS: "bg-ios", Android: "bg-android", Web: "bg-web" };

const valueOf = (label: string) =>
  compatibility.find((c) => c.label === label)?.value.split(", ") ?? [];

const shippedOn = (platform: Platform) =>
  releases.flatMap((r) => r.shipped).filter((s) => s.platform === platform);

const CARD = "rounded-[1.5rem] border border-line bg-panel";

export function Toolkit() {
  const [school, degree, years] = valueOf("Education");
  return (
    <Reveal className="m-bars grid gap-4 md:grid-cols-3">
      <PlatformCard platform="iOS" index={0} main className="md:col-span-2 md:row-span-2">
        <div className="m-skills grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {iosToolkit.map((group) => (
            <div key={group.label}>
              <p className="text-sm text-fog">{group.label}</p>
              <Chips items={group.items} className="mt-2.5" />
            </div>
          ))}
        </div>
      </PlatformCard>
      <PlatformCard platform="Android" index={1}>
        <Chips items={valueOf("Android")} className="m-skills" />
      </PlatformCard>
      <PlatformCard platform="Web" index={2}>
        <Chips items={valueOf("Web")} className="m-skills" />
      </PlatformCard>

      <div className={cn(CARD, "m-row p-6 md:col-span-2")} style={{ "--j": 0 } as CSSProperties}>
        <p className="text-sm font-medium text-snow">SDKs</p>
        <Chips items={valueOf("SDKs")} className="mt-4" />
      </div>
      <div className={cn(CARD, "m-row p-6")} style={{ "--j": 1 } as CSSProperties}>
        <p className="text-sm font-medium text-snow">Tooling</p>
        <Chips items={valueOf("Tooling")} className="mt-4" />
      </div>
      <div
        className={cn(CARD, "m-row flex flex-wrap items-baseline gap-x-6 gap-y-1 p-6 md:col-span-3")}
        style={{ "--j": 2 } as CSSProperties}
      >
        <p className="text-sm font-medium text-snow">Education</p>
        <p className="text-prose">
          {degree}, {school}
        </p>
        <p className="font-mono text-xs text-fog md:ml-auto">{years}</p>
      </div>
    </Reveal>
  );
}

function PlatformCard({
  platform,
  index,
  main = false,
  className,
  children,
}: {
  platform: Platform;
  index: number;
  main?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const apps = shippedOn(platform);
  const count = apps.length;
  return (
    <div
      className={cn(CARD, "flex flex-col p-6 md:p-7", className)}
      style={{ "--i": index } as CSSProperties}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2.5 font-medium text-snow">
          <span aria-hidden className={cn("size-2 rounded-full", DOT[platform])} />
          {platform}
          {main && (
            <span className="rounded-full border border-line bg-raised px-2.5 py-0.5 text-xs font-normal text-fog">
              Main platform
            </span>
          )}
        </p>
        <span aria-hidden className={cn("m-bar h-0.5 w-10 rounded-full", DOT[platform])} />
      </div>
      <p className={cn("mt-1.5 text-sm text-fog", main && "md:mb-2")}>
        Since {firstShipped[platform]} · {count} {count === 1 ? "app" : "apps"} shipped
      </p>
      <div className="mt-6 flex-1">{children}</div>
      {main && (
        <p className="m-skills mt-8 border-t border-line pt-5 text-sm leading-relaxed text-fog">
          <span className="text-snow">Shipped on {platform}:</span>{" "}
          {apps.map((a) => a.name).join(" · ")}
        </p>
      )}
    </div>
  );
}

function Chips({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg border border-line bg-night px-2.5 py-1 font-mono text-xs text-prose"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
