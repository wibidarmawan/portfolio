"use client";

import { Fragment, useLayoutEffect, useRef, type ComponentProps } from "react";

// Taste Skill's hero entrance (references/motion.md): once a visit, on load, the h1
// rises line by line out of word masks (700ms each, lines 80ms apart, at most 240ms
// first to last), then each .m-follow fades up 12px (520ms, 60ms apart) from the
// moment the last line is half way up, and the .m-settle panel settles from .98.
// The CSS in globals.css does the moving; this only measures lines and starts it.

const WORD_MS = 480;
const LINE_GAP_MS = 60;
const MAX_SPREAD_MS = 180;
const FOLLOW_MS = 420;
const FOLLOW_GAP_MS = 45;
const MARK_MS = 700; // after this the CSS fallback has taken over

declare global {
  interface Window {
    __mEnterAt?: number;
  }
}

// One entrance a page a visit: a path whose hero has entered stands at once when the
// visitor comes back to it. The first page of a full load waits for the head script's
// 700ms mark; later pages, reached by client navigation, enter as they mount.
const seen = new Set<string>();
let booted = false;

export function EnterSection({ children, ...props }: ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || el.classList.contains("is-entering") || el.classList.contains("is-entered")) return;

    const at = window.__mEnterAt;
    const firstLoad = !booted;
    booted = true;
    const path = window.location.pathname;
    const again = seen.has(path);
    seen.add(path);

    // No head script (reduced motion, or it failed) or already seen: stand.
    if (at === undefined || again || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-entered");
      return;
    }
    // The first load, later than the mark: the CSS fallback fade is already playing.
    if (firstLoad && performance.now() - at >= MARK_MS) return;

    // Words on one line rise together; lines step 80ms, capped at 240ms.
    const words = Array.from(el.querySelectorAll<HTMLElement>("h1 .m-w"));
    const tops: number[] = [];
    for (const w of words) {
      const top = Math.round(w.offsetTop);
      if (!tops.includes(top)) tops.push(top);
      const delay = Math.min(tops.indexOf(top) * LINE_GAP_MS, MAX_SPREAD_MS);
      (w.firstElementChild as HTMLElement | null)?.style.setProperty("--line", String(delay / LINE_GAP_MS));
    }
    const lastLine = Math.max(0, Math.min((tops.length - 1) * LINE_GAP_MS, MAX_SPREAD_MS));
    // With no masked words (a title that morphs in from a list), what follows starts at once.
    const followAt = words.length ? Math.min(200, lastLine + 140) : 0;
    el.style.setProperty("--m-follow-at", `${followAt}ms`);

    const followers = el.querySelectorAll(".m-follow").length;
    const total = Math.max(words.length ? lastLine + WORD_MS : 0, followAt + Math.max(0, followers - 1) * FOLLOW_GAP_MS + FOLLOW_MS, 900);

    el.classList.add("is-entering");
    // Not cleared on unmount: Strict Mode's re-run must not strand the section mid-entrance.
    window.setTimeout(() => {
      el.classList.replace("is-entering", "is-entered");
    }, total + 50);
  }, []);

  return (
    <section ref={ref} data-enter {...props}>
      {children}
    </section>
  );
}

// Each word in its own mask, so it can rise from under its line.
export function MaskWords({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <Fragment key={i}>
      <span className="m-w">
        <span className="m-w-in">{word}</span>
      </span>
      {i < words.length - 1 && " "}
    </Fragment>
  ));
}
