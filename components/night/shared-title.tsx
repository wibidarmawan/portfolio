import { ViewTransition, type ReactNode } from "react";

// A title that appears both in a list and as the page heading it links to.
// Navigating between them morphs one into the other.
export function SharedTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <ViewTransition name={`title-${id}`} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
