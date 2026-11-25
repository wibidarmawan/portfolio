"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Mounts Taste Skill's dealt moments ([data-moment]) on every route. The kit lives in
// public/assets/moments as plain ES modules, copied from the design-taste-frontend
// skill; its loader would otherwise only run once on a full page load, so client
// navigations mount here instead.

type KitElement = HTMLElement & {
  __moment?: { destroy?: () => void };
  __momentP?: Promise<unknown>;
};
type Loader = { mountAll: (root?: ParentNode) => unknown };

declare global {
  interface Window {
    __momentsManual?: boolean;
  }
}

export function KitMount() {
  const pathname = usePathname();

  useEffect(() => {
    window.__momentsManual = true;
    let gone = false;
    let mounted: KitElement[] = [];

    // A plain file at runtime, never bundled.
    const load = (src: string) => import(/* webpackIgnore: true */ /* turbopackIgnore: true */ src) as Promise<Loader>;
    load("/assets/moments/moments.js")
      .then(async (moments) => {
        if (gone) return;
        mounted = Array.from(document.querySelectorAll<KitElement>("[data-moment]"));
        // document.body, not document: the loader caches its first whole-document
        // mount, which would leave every later route unmounted.
        await moments.mountAll(document.body);
      })
      .catch((error) => console.warn("Taste Skill kit failed to load:", error));

    // React has already removed the old page's nodes by now, so destroy by reference:
    // each moment drops its own scroll listeners.
    return () => {
      gone = true;
      for (const el of mounted) Promise.resolve(el.__momentP).then(() => el.__moment?.destroy?.());
    };
  }, [pathname]);

  return null;
}
