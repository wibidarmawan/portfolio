"use client";

import { useEffect, useRef, type ComponentProps } from "react";

// Scroll progress for one block, written to --p (0 to 1) and scrubbed to the scrollbar,
// so it runs back on the way up. p is 0 while the block's top is below `start` (a share
// of the screen's height) and 1 once its bottom has risen to `end`. Children marked
// [data-at] get --at, their own top as a share of the block, so each can react when the
// progress reaches it. CSS does the moving (globals.css, "Scroll scrubs"), and only under
// .is-scrub: without script or under reduced motion the block shows its finished state.

export function Scrub({
  start,
  end,
  children,
  ...props
}: ComponentProps<"div"> & { start: number; end: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const measure = () => {
      const box = el.getBoundingClientRect();
      el.querySelectorAll<HTMLElement>("[data-at]").forEach((child) => {
        const at = (child.getBoundingClientRect().top - box.top) / Math.max(1, box.height);
        child.style.setProperty("--at", at.toFixed(4));
      });
    };
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * start - r.top) / Math.max(1, r.height + vh * (start - end));
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    update();
    el.classList.add("is-scrub");
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.classList.remove("is-scrub");
    };
  }, [start, end]);

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}
