"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

// Keyed by route, so navigating swaps pages with an exit and an enter
// (see .page-out / .page-in in globals.css) while in-page transitions,
// like submitting the contact form, leave the page alone.
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
