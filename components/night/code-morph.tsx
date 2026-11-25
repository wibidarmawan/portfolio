"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { cn } from "cn";
import { samples, tokenize, type Sample, type Token } from "./samples";

const DOT: Record<Sample["platform"], string> = {
  iOS: "bg-ios",
  Android: "bg-android",
  Web: "bg-web",
};

const TOKEN_CLASS: Record<Token["kind"], string> = {
  plain: "text-[#d4d4d4]",
  keyword: "text-[#c792ea]",
  string: "text-[#a5e3a0]",
  type: "text-[#82aaff]",
  attr: "text-[#f78c6c]",
  tag: "text-[#7fdbca]",
};

// The home page's signature: one small component in SwiftUI, Kotlin and Vue.
// The visitor picks a platform; nothing advances on its own (Taste Skill: tabs
// are click only, never timed). The panel stands from the first paint and settles
// with the hero (.m-settle on its wrapper); a click swaps the code in 200ms and one
// indicator travels to the picked tab by transform alone.
export function CodeMorph() {
  const [active, setActive] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  // The first render stands still; only a visitor's pick swaps the code with a fade.
  const [picked, setPicked] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const pick = (index: number) => {
    setPicked(true);
    setActive((index + samples.length) % samples.length);
  };

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + samples.length) % samples.length;
    pick(next);
    tabRefs.current[next]?.focus();
  };

  const sample = samples[active];
  const lines = sample.code.split("\n");

  return (
    <div className="relative">
      {/* One soft blue glow behind the panel. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-ios opacity-25 blur-3xl md:-inset-16"
        style={{ maskImage: "radial-gradient(closest-side, #000 20%, transparent)" }}
      />

      <div className="overflow-hidden rounded-xl border border-line bg-panel/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
        <div role="tablist" aria-label="Platform" className="relative grid grid-cols-3 border-b border-line">
          {samples.map((s, i) => {
            const selected = i === active;
            return (
              <button
                key={s.platform}
                ref={(node) => {
                  tabRefs.current[i] = node;
                }}
                role="tab"
                id={`morph-tab-${i}`}
                aria-selected={selected}
                aria-controls="morph-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => pick(i)}
                onKeyDown={onTabKey}
                className={cn(
                  "relative flex flex-col items-start gap-0.5 px-4 py-3 text-left transition-colors sm:px-5",
                  selected ? "text-snow" : "text-fog hover:text-snow",
                )}
              >
                <span className="flex items-center gap-2 text-sm font-medium">
                  <span aria-hidden className={cn("size-1.5 rounded-full", DOT[s.platform])} />
                  {s.platform}
                  <span className="hidden text-fog sm:inline">· {s.toolkit}</span>
                </span>
                <span className="font-mono text-xs text-fog">since {s.since}</span>
              </button>
            );
          })}
          {/* One indicator for all three tabs; it slides to the picked one. */}
          <span
            aria-hidden
            className={cn("m-tab-ind absolute -bottom-px left-0 h-px w-1/3", DOT[sample.platform])}
            style={{ transform: `translateX(${active * 100}%)` }}
          />
        </div>

        <div id="morph-panel" role="tabpanel" aria-labelledby={`morph-tab-${active}`}>
          <div className="flex items-center justify-between border-b border-line/70 px-4 py-2 font-mono text-xs text-fog sm:px-5">
            <span>{sample.file}</span>
            <span>Example code</span>
          </div>
          <div className="relative">
          <pre className="h-[16rem] overflow-x-auto px-4 py-4 font-mono text-[0.8125rem] leading-[1.7] sm:px-5 sm:text-sm">
            <code key={active} className={cn("block min-w-max", picked && "m-swap")}>
              {lines.map((line, i) => (
                <span key={i} className="grid grid-cols-[1.75rem_1fr]">
                  <span aria-hidden className="select-none text-[#4a4a4a]">
                    {i + 1}
                  </span>
                  <span>
                    {tokenize(line, sample.lang).map((t, j) => (
                      <span key={j} className={TOKEN_CLASS[t.kind]}>
                        {t.text}
                      </span>
                    ))}
                    {line === "" && " "}
                  </span>
                </span>
              ))}
            </code>
          </pre>
          {/* On narrow screens the longest lines scroll sideways; the fade says so. */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-panel to-transparent sm:hidden" />
          </div>
        </div>

        {/* The stage: the same toggle, drawn the way each platform draws it. */}
        <div className="relative flex flex-col items-center gap-3 overflow-hidden border-t border-line bg-night px-4 py-7 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:14px_14px]">
          <div className="flex h-[3.25rem] items-center">
            <PreviewButton platform={sample.platform} isSaved={isSaved} onToggle={() => setIsSaved((v) => !v)} />
          </div>
          <span className="text-xs text-fog">Live on {sample.platform}. Tap to try.</span>
        </div>
      </div>
    </div>
  );
}

// The same toggle, drawn in each platform's own button style. When the platform
// changes, its colours and corners ease to the next style while its size steps at
// once (Taste Skill never animates width or height).
const LOOK: Record<
  Sample["platform"],
  { className: string; backgroundColor: string; color: string; borderColor: string; borderRadius: number }
> = {
  // SwiftUI .borderedProminent
  iOS: {
    className: "h-[3.25rem] px-6 text-[1.0625rem] font-semibold",
    backgroundColor: "#0a84ff",
    color: "#ffffff",
    borderColor: "rgba(0,0,0,0)",
    borderRadius: 14,
  },
  // Material 3 filled button, dark theme
  Android: {
    className: "h-12 px-7 text-[0.9375rem] font-medium tracking-[0.01em]",
    backgroundColor: "#d0bcff",
    color: "#381e72",
    borderColor: "rgba(0,0,0,0)",
    borderRadius: 24,
  },
  // A plain web button
  Web: {
    className: "h-11 px-5 text-[0.9375rem] font-medium",
    backgroundColor: "#ededed",
    color: "#0a0a0a",
    borderColor: "#3a3a3a",
    borderRadius: 6,
  },
};

function PreviewButton({
  platform,
  isSaved,
  onToggle,
}: {
  platform: Sample["platform"];
  isSaved: boolean;
  onToggle: () => void;
}) {
  // Only a tap swaps the label with a fade; the first paint stands still.
  const [tapped, setTapped] = useState(false);
  const label = isSaved ? "Saved" : "Save article";
  const { className, ...look } = LOOK[platform];
  return (
    <button
      type="button"
      aria-pressed={isSaved}
      onClick={() => {
        setTapped(true);
        onToggle();
      }}
      style={look as CSSProperties}
      className={cn("press min-w-44 shrink-0 overflow-hidden whitespace-nowrap border", className)}
    >
      {/* A tap swaps the label in place: the old one gone, the new one fading in. */}
      <span key={label} className={cn("inline-block", tapped && "m-swap")}>
        {label}
      </span>
    </button>
  );
}
