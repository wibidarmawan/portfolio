---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# About (home) page

## Scope

`/` (app/page.tsx) is the About page and the site's home. Visitor mode: Experience (portfolio). Audience: people hiring a senior iOS engineer, employee or freelance. Action: reach him (Contact page, email, phone). Proof: three roles and five shipped apps in lib/resume.ts. Site: About (home), Projects, Blog, Contact. The user pinned the look: dark, more visual, more animation, like Linear / Vercel. Must not show mock app screens, metrics, release numbers or invented claims. Photobooth stays out. Build order: this page first, shown to the user before Projects, Blog and Contact; the standard dark portfolio remains the user's named alternative.

## Direction contract

THESIS: His range is proven, not claimed: one small real component written for SwiftUI, Kotlin and Vue morphs between the three on the first screen; it refuses the gradient-headline-over-card-grid dark portfolio.

OWN-WORLD: Near-black #0a0a0a ground, #ededed text, #a1a1a1 secondary, 1px #262626 hairlines, 12px radii on panels. Geist for text, Geist Mono only for code and data. One soft blue glow (#0a84ff) behind the code panel; platform accents only inside code and tabs (iOS blue, Android green, Web amber). Crisp, bordered, no gradient text.

STORY: The visitor sees an iOS engineer whose same idea runs natively on three platforms, reads where he shipped what, and goes to Contact.

FIRST VIEWPORT: Sticky nav (wordmark, About, Projects, Blog, Contact, a white Contact button). Left: his name large, role and city, one sentence, Contact and View projects. Right: the code panel with three tabs (iOS · SwiftUI since 2021, Android · Kotlin since 2021, Web · Vue since 2024), the code, and a live, clickable preview rendered in that platform's style, labelled as example code.

FORM: Code Morph, position 1 of my ordered list (shown as IMPECCABLE'S PICK; the user chose it), seed:00e9b7f92c1a9bd3. Signature interaction: the panel auto-cycles every few seconds, lines morphing out and in with a short blur and stagger; it pauses on hover, focus or a tab click; the preview toggles state shared across all three; reduced motion keeps manual tabs only. Secondary motion: cursor spotlight on shipped-app panels.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
