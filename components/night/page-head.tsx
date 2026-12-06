import type { CSSProperties, ReactNode } from "react";
import { cn } from "cn";
import { EnterSection, MaskWords } from "@/components/night/hero-enter";
import { Moment } from "@/components/night/moment";
import { SharedTitle } from "@/components/night/shared-title";

// The opening of every inner page: a title, an optional lede, and room for actions.
// It enters like the home hero (Taste Skill: every hero enters once): the title rises
// out of word masks, then the lede and actions fade up. A title that morphs in from a
// list (titleId) keeps its words whole, so the morph and the masks never fight.
export function PageHead({
  title,
  lede,
  titleId,
  children,
  moment,
}: {
  title: string;
  lede?: ReactNode;
  // Set when the same title appears in a list that links here, so it morphs across.
  titleId?: string;
  children?: ReactNode;
  // A dealt moment that lives on the title itself (liquid-type on the contact page).
  moment?: string;
}) {
  // A title the pointer can reshape rises whole (Taste Skill: masks would clip it).
  const whole = Boolean(moment);
  const className = cn(
    "max-w-[20ch] text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.04em] [text-wrap:balance]",
    whole && "m-follow [--f:0]",
  );
  const words = titleId || whole ? title : <MaskWords text={title} />;
  const heading = moment ? (
    <Moment as="h1" moment={moment} className={className}>
      {words}
    </Moment>
  ) : (
    <h1 className={className}>{words}</h1>
  );
  const after = whole ? 1 : 0;
  return (
    <EnterSection className="relative isolate overflow-hidden border-b border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_20%_0%,#000_10%,transparent_65%)]"
      />
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-14 md:px-8 md:pb-20 md:pt-20">
        {titleId ? <SharedTitle id={titleId}>{heading}</SharedTitle> : heading}
        {lede && <div className="m-follow mt-5 max-w-[44rem] text-lg leading-relaxed text-fog [text-wrap:balance]" style={{ "--f": after } as CSSProperties}>{lede}</div>}
        {children && <div className="m-follow" style={{ "--f": after + 1 } as CSSProperties}>{children}</div>}
      </div>
    </EnterSection>
  );
}
