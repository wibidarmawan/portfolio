"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes } from "react";

// One of Taste Skill's dealt moments ([data-moment]), mounted on its own element.
// The kit lives in public/assets/moments as plain ES modules, copied from the
// design-taste-frontend skill. A moment rewrites its element (the counters turn
// into digit reels, the iris adds a stage), so it has to wait until React has
// hydrated that element: mounting from here, in an effect on the element itself,
// guarantees that. A page-wide mount from the layout ran before the page's own
// content had hydrated and broke hydration.

type KitElement = HTMLElement & {
  __moment?: { destroy?: () => void };
  __momentP?: Promise<unknown>;
};
type Kit = { mount: (el: HTMLElement) => Promise<unknown> };

declare global {
  interface Window {
    __momentsManual?: boolean;
  }
}

let kit: Promise<Kit> | null = null;
function loadKit(): Promise<Kit> {
  // Set before the import: the loader would otherwise mount the whole document itself.
  window.__momentsManual = true;
  // A plain file at runtime, never bundled (a variable, so TypeScript doesn't resolve it).
  const src = "/assets/moments/moments.js";
  kit ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ src) as Promise<Kit>;
  return kit;
}

type Tag = "section" | "div" | "dl" | "h1" | "h2";

export function Moment({
  as = "div",
  moment,
  opts,
  ...rest
}: { as?: Tag; moment: string; opts?: string } & HTMLAttributes<HTMLElement>) {
  const ref = useRef<KitElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gone = false;
    loadKit()
      .then((k) => {
        // Gone already (a route change, or React's development double run of effects).
        if (!gone) return k.mount(el);
      })
      .catch((error) => console.warn(`Taste Skill moment ${moment} failed to load:`, error));

    return () => {
      gone = true;
      const p = el.__momentP;
      if (!p) return;
      // Destroy once mounted (it drops its own scroll listeners), then clear the kit's
      // marks so the same element can mount again after a Fast Refresh.
      Promise.resolve(p).then(() => {
        el.__moment?.destroy?.();
        delete el.__moment;
        delete el.__momentP;
        el.removeAttribute("data-moment-mounted");
      });
    };
  }, [moment]);

  const El = as as ElementType;
  return <El ref={ref} data-moment={moment} data-moment-opts={opts} {...rest} />;
}
