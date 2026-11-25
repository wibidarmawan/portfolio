// Marks an MDX draft. Drafts only appear while running `npm run dev`.
export function DraftBadge() {
  return (
    <span className="rounded-full border border-dashed border-[#5a5a5a] px-2 py-0.5 font-mono text-[0.6875rem] font-normal tracking-normal text-fog">
      Draft, dev only
    </span>
  );
}
