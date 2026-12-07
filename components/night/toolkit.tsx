import type { CSSProperties, ReactNode } from "react";
import { cn } from "cn";
import { Reveal } from "@/components/night/reveal";
import { PlatformIcon } from "@/components/night/platform-icon";
import {
  compatibility,
  firstShipped,
  iosToolkit,
  releases,
  type Platform,
} from "@/lib/resume";

// Home page Toolkit as a bento grid of cards: iOS large (its skills grouped), Android and
// Web beside it, then SDKs, tooling and education. Each platform card says when I first
// shipped on it and how many apps I shipped there.
//
// Motion, after tasteskill.dev's feature cards: the cards stand. The first time each card is
// on screen its words rise in line by line (.m-up, --k), its colour bar draws out (.m-bar),
// and its skills tick in one by one (.m-chip, --c), like a list being checked off. Each card
// reveals on its own, so on a phone each plays as it scrolls in.

const DOT: Record<Platform, string> = { iOS: "bg-ios", Android: "bg-android", Web: "bg-web" };

const valueOf = (label: string) =>
  compatibility.find((c) => c.label === label)?.value.split(", ") ?? [];

const shippedOn = (platform: Platform) =>
  releases.flatMap((r) => r.shipped).filter((s) => s.platform === platform);

const CARD = "rounded-[1.5rem] border border-line bg-panel";

// The order of a line in its card's entrance (70ms apart).
const k = (n: number) => ({ "--k": n }) as CSSProperties;

// The iOS groups, each with the number of its first chip, so the chips tick in across the
// whole card in reading order rather than restarting in every group.
const iosGroups = iosToolkit.map((group, g) => ({
  ...group,
  start: iosToolkit.slice(0, g).reduce((n, prev) => n + prev.items.length, 0),
}));

export function Toolkit() {
  const [school, degree, years] = valueOf("Education");
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <PlatformCard platform="iOS" main className="md:col-span-2 md:row-span-2">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {iosGroups.map((group, g) => (
            <div key={group.label}>
              <p className="m-up text-sm text-fog" style={k(2 + g)}>
                {group.label}
              </p>
              <Chips items={group.items} start={group.start} className="mt-2.5" />
            </div>
          ))}
        </div>
      </PlatformCard>
      <PlatformCard platform="Android">
        <Chips items={valueOf("Android")} />
      </PlatformCard>
      <PlatformCard platform="Web">
        <Chips items={valueOf("Web")} />
      </PlatformCard>

      <Reveal className={cn(CARD, "p-6 md:col-span-2")}>
        <p className="m-up text-sm font-medium text-snow">SDKs</p>
        <Chips items={valueOf("SDKs")} className="mt-4" />
      </Reveal>
      <Reveal className={cn(CARD, "p-6")}>
        <p className="m-up text-sm font-medium text-snow">Tooling</p>
        <Chips items={valueOf("Tooling")} className="mt-4" />
      </Reveal>
      <Reveal
        className={cn(CARD, "flex flex-wrap items-baseline gap-x-6 gap-y-1 p-6 md:col-span-3")}
      >
        <p className="m-up text-sm font-medium text-snow">Education</p>
        <p className="m-up text-prose" style={k(1)}>
          {degree}, {school}
        </p>
        <p className="m-up font-mono text-xs text-fog md:ml-auto" style={k(2)}>
          {years}
        </p>
      </Reveal>
    </div>
  );
}

function PlatformCard({
  platform,
  main = false,
  className,
  children,
}: {
  platform: Platform;
  main?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const apps = shippedOn(platform);
  const count = apps.length;
  return (
    <Reveal className={cn(CARD, "flex flex-col p-6 md:p-7", className)}>
      <div className="m-up flex items-center justify-between gap-3">
        <p className="flex items-center gap-2.5 font-medium text-snow">
          <PlatformIcon platform={platform} className="size-4" />
          {platform}
          {main && (
            <span className="rounded-full border border-line bg-raised px-2.5 py-0.5 text-xs font-normal text-fog">
              Main platform
            </span>
          )}
        </p>
        <span aria-hidden className={cn("m-bar h-0.5 w-10 rounded-full", DOT[platform])} />
      </div>
      <p className={cn("m-up mt-1.5 text-sm text-fog", main && "md:mb-2")} style={k(1)}>
        Since {firstShipped[platform]} · {count} {count === 1 ? "app" : "apps"} shipped
      </p>
      <div className="mt-6 flex-1">{children}</div>
      {main && (
        <p
          className="m-up mt-8 border-t border-line pt-5 text-sm leading-relaxed text-fog"
          style={k(2 + iosGroups.length)}
        >
          <span className="text-snow">Shipped on {platform}:</span>{" "}
          {apps.map((a) => a.name).join(" · ")}
        </p>
      )}
    </Reveal>
  );
}

// The skills tick in from 300ms, 45ms apart; start continues the count from an earlier list.
function Chips({ items, start = 0, className }: { items: string[]; start?: number; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} style={{ "--m-chips-at": "300ms" } as CSSProperties}>
      {items.map((item, c) => (
        <li
          key={item}
          style={{ "--c": start + c } as CSSProperties}
          className="m-chip rounded-lg border border-line bg-night px-2.5 py-1 font-mono text-xs text-prose"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
