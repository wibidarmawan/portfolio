import { cn } from "cn";
import { Scrub } from "@/components/night/scrub";
import type { Platform, Release } from "@/lib/resume";

const DOT: Record<Platform, string> = { iOS: "bg-ios", Android: "bg-android", Web: "bg-web" };

// Experience as a rail with a lit node per role, beside the platforms first shipped
// in that role. Scroll: the rail fills from the top, its tip 60% down the screen, and
// each role lights as the tip reaches it (its node grows in, its platform dots come to
// full colour, its words to full ink). Scrubbed, so it empties again on the way up.
// Without script or under reduced motion it stands finished: rail full, every role lit.
export function ExperienceTimeline({ releases }: { releases: Release[] }) {
  return (
    <Scrub start={0.6} end={0.6}>
      <ol className="relative border-y border-line">
        <div aria-hidden className="absolute bottom-0 left-[5px] top-0 w-px bg-line">
          <div className="m-rail-fill absolute inset-0 bg-gradient-to-b from-snow via-snow to-[#5a5a5a]" />
        </div>
        {releases.map((r, i) => (
          <Role key={r.id} release={r} first={i === 0} />
        ))}
      </ol>
    </Scrub>
  );
}

function Role({ release: r, first }: { release: Release; first: boolean }) {
  return (
    <li
      data-at
      className={cn(
        "m-role relative grid gap-x-10 gap-y-4 py-8 pl-8 md:grid-cols-[12rem_1fr] md:py-10",
        !first && "border-t border-line",
      )}
    >
      {/* Node on the rail */}
      <span
        aria-hidden
        className="absolute left-0 top-9 flex size-[11px] items-center justify-center rounded-full border border-[#3a3a3a] bg-night md:top-11"
      >
        <span className="m-role-node size-[5px] rounded-full bg-snow" />
      </span>

      <div className="space-y-2">
        <p className="font-mono text-sm text-fog">{r.period}</p>
        {r.newPlatforms.length > 0 && (
          <ul className="space-y-1">
            {r.newPlatforms.map((p) => (
              <li key={p.platform} className="flex items-center gap-2 text-sm">
                <span aria-hidden className={cn("m-role-dot size-1.5 rounded-full", DOT[p.platform])} />
                <span>
                  First shipped on {p.platform}
                  <span className="text-fog"> · {p.since}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="m-role-body">
        <h3 className="text-xl font-semibold tracking-[-0.02em]">{r.company}</h3>
        <p className="mt-1 text-fog">{r.role}</p>
        <ul className="mt-5 max-w-[44rem] space-y-2.5 text-[0.9375rem] leading-relaxed text-[#cfcfcf]">
          {r.changes.map((c) => (
            <li key={c} className="grid grid-cols-[1rem_1fr]">
              <span aria-hidden className="mt-[0.6rem] size-1 rounded-full bg-[#5a5a5a]" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2">
          {r.shipped.map((s) => (
            <li
              key={s.name}
              className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-fog"
            >
              <span aria-hidden className={cn("size-1.5 rounded-full", DOT[s.platform])} />
              <span className="text-snow">{s.platform}</span>
              {s.stack}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
