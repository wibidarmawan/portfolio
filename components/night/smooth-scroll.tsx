"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

// Smooth wheel and trackpad scrolling (Lenis, as on tasteskill.dev): the page keeps gliding
// for a moment after the wheel stops instead of halting with it. The window still scrolls
// natively underneath, so scroll timelines, IntersectionObserver and the moments kit work as
// before. Touch scrolling stays native, and Lenis turns smoothing off under reduced motion.
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      // Scrollable boxes inside the page (the terminal log, wide code blocks) scroll themselves.
      allowNestedScroll: true,
      // Clicking an internal link stops the glide, so the next page opens at its own top.
      stopInertiaOnNavigate: true,
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
