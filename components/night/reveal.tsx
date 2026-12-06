"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes } from "react";

// Plays a CSS entrance once, the first time the element scrolls into view. It sets
// data-reveal="armed" after mount and "in" when the element is on screen; the CSS
// (see "4. Reveal on enter" in app/globals.css: .m-up lines, .m-chip chips, .m-bar
// bars and the Shipped panel) hides things only while "armed". So without script the content simply
// stands, and under reduced motion the CSS leaves it in place.
type Tag = "div" | "ul" | "section" | "article";

export function Reveal({ as = "div", ...rest }: { as?: Tag } & HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.reveal = "armed";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "in";
        io.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const El = as as ElementType;
  return <El ref={ref} {...rest} />;
}
