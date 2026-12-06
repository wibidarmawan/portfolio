---
name: Christianto W. Darmawan
description: A software engineer's portfolio where one small component morphs between SwiftUI, Kotlin and Vue on a near-black, hairline-bordered night.
colors:
  night: "#0a0a0a"
  panel: "#111111"
  raised: "#161616"
  line: "#262626"
  line-strong: "#3a3a3a"
  rule-dim: "#5a5a5a"
  dim: "#8a8a8a"
  fog: "#a1a1a1"
  prose: "#cfcfcf"
  snow: "#ededed"
  white: "#ffffff"
  ios: "#0a84ff"
  android: "#3ddc84"
  web: "#f5a524"
  danger: "#ff6b6b"
typography:
  display:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(2.5rem, 5.6vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  page-title:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  prose:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.75
  mono:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.625
  code:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  control: "12px"
  panel: "16.8px"
  tag: "9.6px"
  pill: "9999px"
spacing:
  grid-gap: "16px"
  card: "24px"
  gutter: "20px"
  gutter-md: "32px"
  section: "80px"
  section-md: "112px"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.snow}"
    textColor: "{colors.night}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.white}"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.snow}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.raised}"
  nav-cta:
    backgroundColor: "{colors.snow}"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "36px"
  card-panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.snow}"
    rounded: "{rounded.panel}"
    padding: "{spacing.card}"
  chip-platform:
    textColor: "{colors.fog}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  chip-stack:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fog}"
    typography: "{typography.mono}"
    rounded: "{rounded.tag}"
    padding: "4px 8px"
  chip-topic:
    textColor: "{colors.fog}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
  chip-topic-selected:
    backgroundColor: "{colors.snow}"
    textColor: "{colors.night}"
  input:
    backgroundColor: "{colors.night}"
    textColor: "{colors.snow}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
---

# Design System: Christianto W. Darmawan

## Overview

**Creative North Star: "Code Morph"**

The site is a dark editor at night: a near-black ground, hairline borders, and type that stays quiet so the code can talk. Its single loud moment is on the first screen, where one small real component (a Save button) is shown in SwiftUI, Kotlin and Vue, morphing line by line between the three while a live preview below renders it in each platform's own button style. Range is proven by the artifact, not claimed in copy.

Everything else is restraint. Surfaces are flat panels separated by 1px hairlines; colour is almost entirely greyscale; the three platform hues appear only where a platform is being named. Depth comes from one soft blue glow and one drop shadow, both on the code panel and nowhere else. Density is generous: wide section padding, a single 72rem column, and long-form writing held to 68ch.

The system refuses the gradient-headline-over-card-grid dark portfolio: no gradient text, no colour washes across sections, no decorative accents.

**Key Characteristics:**
- Near-black ground (night), off-white text (snow), grey secondary (fog).
- 1px hairline borders do the structural work; tonal steps are tiny (night, panel, raised).
- Platform colour is semantic: iOS blue, Android green, Web amber mark a platform and nothing else.
- Geist for all reading text, Geist Mono for code and data only.
- One authored focal moment (the first-load boot of the code panel), one signature continuity (the preview button reshaping between platforms), one scroll moment (the Experience timeline) and quiet supporting motion: page transitions, the sliding nav pill, card reveals, press feedback. All of it follows the Motion (site-wide) rules under Components and their reduced-motion paths.

## Colors

A greyscale night with three semantic platform hues and one error red.

### Primary
- **Snow** (snow): primary text, and the fill of the primary action (the white "Contact" / "Send a message" button). Hovering a snow surface lifts it to pure white.

### Secondary (platform hues)
- **iOS Blue** (ios): marks iOS in dots, tab underlines and the iOS preview button. Also the one glow behind the code panel, the text caret and the text-selection tint.
- **Android Green** (android): marks Android in dots and tab underlines.
- **Web Amber** (web): marks Web in dots and tab underlines.

### Tertiary
- **Error Coral** (danger): form errors only: invalid field border, error message text.

### Neutral
- **Night** (night): page ground, input fill, the code panel's preview stage.
- **Panel** (panel): cards, the code panel, form panel, secondary button fill.
- **Raised** (raised): hover fill for secondary buttons; shadcn muted/accent.
- **Hairline** (line): every border and divider, 1px.
- **Hairline Strong** (line-strong): hover border on cards and secondary buttons.
- **Rule Dim** (rule-dim): list bullets, link underlines in prose and contact links, draft-badge dashed border, input focus border.
- **Dim** (dim): stack lists under cards, placeholder text.
- **Fog** (fog): secondary text, ledes, inactive nav links, metadata.
- **Prose** (prose): long-form body copy and résumé bullet text, a step softer than snow for comfortable reading.

### Named Rules
**The Platform Colour Rule.** iOS blue, Android green and Web amber encode the platform they name: a dot beside "iOS", a tab underline, a preview button. They are never decoration, never a section accent, never a status colour. The only non-platform uses of iOS blue are the single code-panel glow and the text caret and selection tint.

**The Greyscale Night Rule.** Everything that is not a platform marker or an error is greyscale. A new surface adds no hue.

## Typography

**Display Font:** Geist (via next/font, sans-serif fallback)
**Body Font:** Geist
**Label/Mono Font:** Geist Mono (monospace fallback)

**Character:** One neo-grotesque carries all reading text at semibold for headings and regular for body, tightened hard at display sizes; its mono sibling appears only where the content is machine-shaped.

### Hierarchy
- **Display** (600, clamp(2.5rem, 5.6vw, 4.25rem), 1.02, -0.04em): the name in the home hero; the closing contact statement uses the same voice at clamp(2rem, 4.4vw, 3.25rem).
- **Page Title** (600, clamp(2.25rem, 5vw, 3.5rem), 1.04, -0.04em): the h1 of every inner page and of 404; balanced wrap, max 20ch.
- **Headline** (600, clamp(1.75rem, 3vw, 2.25rem), -0.03em): section headings (Experience, Shipped, Toolkit, Write-ups).
- **Title** (600, 1.125 to 1.25rem, -0.02em): company names, card titles, list-entry titles.
- **Lead** (400, 1.0625 to 1.125rem, relaxed): hero sentence and page ledes, in fog or prose, max about 40rem.
- **Body** (400, 0.9375rem, relaxed): bullets, toolkit descriptions, button labels (at 500).
- **Label** (500, 0.875rem): nav links, form labels, small links.
- **Prose** (400, 1.0625rem, 1.75): MDX write-ups and posts, max 68ch; h2 at 1.5rem / 600 / -0.025em.
- **Mono** (400, 0.75 to 0.875rem): dates and periods, stack lists, reading time, file names, "since 2021", the draft badge.

### Named Rules
**The Mono Is Data Rule.** Geist Mono is for code, dates and stack data only: periods, publish dates, reading time, file names, tech-stack lists, and code itself. Headings, labels, buttons and prose are always Geist.

**The No Kicker Rule.** Headings stand alone. No eyebrow, kicker or small uppercase label sits above a heading; the build uses no uppercase or wide-tracked labels anywhere.

## Layout

A single centred column, max 72rem, with a 20px gutter on phones and 32px from md. Sections are full-bleed bands separated by a top hairline, padded 80px vertically on phones and 112px from md (the closing contact band 96 / 128px). The home hero is two columns from lg (text left, a 34rem code panel right) and stacks below it.

Lists of dated things (experience, posts) use a two- or three-column grid from md: a 12rem mono date column, the content, and a trailing mono reading-time column; the projects page widens that left column to 14rem. The projects page is a ruled list, not a card grid: hairline-divided rows with a 14rem meta column (platform dot and name, mono period, company) beside a body of app name (clamp(1.375rem, 2.4vw, 1.75rem), 600), role in fog, a prose-coloured bullet list of what he did, and a row of mono stack chips. The home Shipped grid uses a 16px gap at 1 / 2 / 3 columns, and its first (newest) card spans two columns from sm so five cards fill 2+1 / 3 with no empty cell. Article pages place a sticky back link in a 12rem left rail beside the prose column. Contact is a form plus a 20rem aside from lg.

The nav is sticky, 64px tall, with a translucent night fill and backdrop blur; below sm its links drop into a second 40px row.

A faint 56px grid of 4%-white lines sits behind the home hero and every inner page head, masked by a radial fade, so it reads as texture, not pattern.

## Elevation & Depth

Flat by default. Depth is carried by hairlines and three near-identical tones (night, panel, raised), never by shadow stacks. The code panel is the one lifted object.

### Shadow Vocabulary
- **Code panel lift** (`box-shadow: 0 24px 60px -20px rgba(0,0,0,0.8)`): the code panel only.
- **Code panel glow** (iOS blue at 25% opacity, blur-3xl, radially masked, extending 40px around the panel, 64px from md): behind the code panel only.
- **Spotlight** (`radial-gradient(360px circle at pointer, rgba(255,255,255,0.07), transparent 70%)`): a hover light inside spotlight cards, not a shadow.

### Named Rules
**The One Glow Rule.** There is exactly one coloured glow on the site: soft iOS blue behind the code panel. No other surface glows, and no other element gets a drop shadow.

## Shapes

Rounded, not soft. Controls (buttons, inputs, nav CTA) take the control radius; cards and big containers (spotlight cards, the code panel, the toolkit grid, the form panel, the "more" cards) take the panel radius; stack chips take the small tag radius; platform chips, tag pills, topic chips and dots are full pills. Every container has a 1px hairline border. The toolkit grid uses the 1px gap-on-line technique, so cells are divided by hairlines rather than outlined individually. Dashed hairlines mark provisional things: the draft badge and the empty-state box.

**The Hairline Rule.** Borders are 1px hairline at rest and step up to hairline-strong on hover. No thicker borders, no double rules.

## Components

### Buttons
Crisp and quiet; the white one is the only bright object outside the code panel.
- **Shape:** control radius, 44px tall, 20px horizontal padding, 0.9375rem medium label, trailing arrow icon on forward actions.
- **Primary:** snow fill, night text; hover goes to pure white. Used once or twice per screen (Contact me, Send a message, Send message, Open the project).
- **Secondary:** panel fill, hairline border, snow text; hover lifts the border to hairline-strong and the fill to raised. Used for View projects, email and phone.
- **Nav CTA:** a 36px primary button reading "Contact" in the sticky nav.
- **Focus:** a 2px snow outline at 3px offset site-wide.
- **Pending:** disabled at 70% opacity with a spinning loader (spin only when motion is allowed).

### Chips
- **Platform chip:** a hairline pill holding a platform dot, the platform name in snow and the stack in fog, 0.75rem.
- **Tag pill:** a hairline pill, 0.75rem, on article heads.
- **Stack chip:** a panel-filled, hairline-bordered tag-radius chip in Geist Mono 0.75rem fog, one per technology, under each project row.
- **Topic chip (contact form radio):** 36px hairline pill in fog; selected fills snow with night text.
- **Draft badge:** a dashed rule-dim pill, mono 0.6875rem, "Draft, dev only".

### Cards / Containers
- **Corner Style:** panel radius.
- **Background:** panel.
- **Shadow Strategy:** none (see Elevation).
- **Border:** hairline, hairline-strong on hover.
- **Internal Padding:** 24px (28px on projects from md).
- **Layout:** platform dot and name top-left, mono period top-right; title, company and mono stack bottom, separated by a 40px gap.

### Inputs / Fields
- **Style:** night fill inside the panel-coloured form, hairline border, control radius, 10 / 14px padding, 0.9375rem; placeholder in dim; iOS-blue caret.
- **Hover / Focus:** border to hairline-strong on hover, rule-dim on focus, plus the global 2px focus ring for keyboard focus.
- **Error:** border and message in danger; the message sits 6px under the field and is wired with aria-describedby.

### Navigation
Sticky top bar: wordmark (0.9375rem semibold) left; About, Projects, Blog, Contact links (0.875rem, fog, snow when current or hovered) and the white Contact CTA right. The current link sits on a soft raised pill (raised fill, hairline border, control radius) that slides to the next link on navigation (0.35s, expo-out; no slide under reduced motion). Below sm the links move to a second row under the bar. Footer mirrors it in fog at 0.875rem above a hairline.

### Spotlight Card (signature, secondary)
A bordered panel lit by a 360px soft white radial that follows the pointer; it fades in over 300ms on hover and the border steps up to hairline-strong. Used on the home Shipped cards; the projects page uses ruled rows instead. A project name links to its write-up only when a published write-up exists for it. Forward links inside nudge their arrow 2 to 4px right on hover, only when motion is allowed.

### Code Morph Panel (signature)
The home page's proof. A panel-radius container with the lift shadow and the one glow, holding:
- **Tabs:** three equal columns (iOS · SwiftUI, Android · Kotlin, Web · Vue), each with a platform dot and a mono "since" line. The selected tab gets a 1px underline in its platform colour that slides between tabs. Arrow keys move between tabs.
- **File bar:** mono 0.75rem file name left, "Example code" right.
- **Code:** a fixed 16rem block, mono 0.8125rem (0.875rem from sm) at 1.7 line height, dim line numbers (#4a4a4a), a restrained syntax palette (keyword #c792ea, string #a5e3a0, type #82aaff, attribute #f78c6c, tag #7fdbca, plain #d4d4d4). On phones long lines scroll sideways under a fade.
- **Stage:** a centred row under the code on night with a 14px dot grid, holding the live Save button drawn in the platform's own style (SwiftUI bordered-prominent blue, 52px, 14px radius; Material 3 filled lilac pill, 48px; a plain web button, 44px, 6px radius, hairline-strong border) and the caption "Live on iOS. Tap to try." The saved state is shared across all three.
- **Motion:** auto-advances every 5s. Each line enters from opacity 0, 6px blur and 4px down, over 350ms with a 35ms stagger per line on an expo-out curve. Cycling pauses on hover or focus, stops for good once a tab is clicked or arrowed, and also pauses off-screen or in a hidden tab. Under reduced motion there is no cycling, no line animation and no sliding underline; tabs still work by hand.
- **Reshape (signature continuity):** the preview is one button that reshapes into the next platform's style rather than being swapped: size by layout FLIP, fill, text colour, border colour and radius by a 450ms expo-out tween. The "Save article" / "Saved" label exits in 110ms (fade, 8px up) while the new one enters over 200ms; tap scales the button to 0.96. Reduced motion keeps a 150ms colour and radius change, swaps the label instantly and drops the FLIP and tap scale.

### Motion (site-wide)

One curve for arrivals, `cubic-bezier(0.16, 1, 0.3, 1)`; exits are faster than entrances; nothing bounces. Content renders visible by default: entrances are CSS keyframes that also play (and end visible) without JavaScript, and scroll reveals hide an item only from JavaScript and only while it starts below the fold.
- **First load (the focal moment):** the hero text rises 12px and fades in over 650ms, staggered 0 to 280ms; the code panel follows at 160ms; its lines boot with the morph's own blur grammar (420ms each, 45ms apart, from 420ms); the preview button lands (scale 0.94 to 1, 520ms at 1000ms) with one sweep of light across the stage, and its caption fades in at 1150ms. Classes `.rise`, `.boot-line`, `.boot-pop`, `.boot-sweep`, `.boot-cap`.
- **Experience timeline (the scroll moment):** a 1px rail on the left fills top to bottom with its tip pinned to the line 60% down the viewport; each role's node lights (opacity and scale 0.4 to 1) as the tip reaches it, and that role's "First shipped on <platform>" dots go from 35% to full colour, never hidden. The server-rendered, no-JS and reduced-motion state is the end state: rail full, nodes lit, dots full.
- **Page transitions:** a React ViewTransition keyed by route; the old page fades out in 140ms, the new one rises 10px and fades in over 380ms after 70ms. Titles that appear in a list and on the page they link to (posts, write-ups) morph over 420ms with a slight mid-flight blur. Reduced motion sequences opacity only (old out in 70ms, then new in over 130ms) and makes the title morph instant.
- **Supporting:** home Shipped cards reveal as a list (16px rise and fade, 600ms, 60ms stagger capped at five); buttons and button-like links scale to 0.97 on press (`.press`); the contact success panel pops in and its check stroke draws over 520ms.
- **Reduced motion everywhere:** entrances become a 200ms opacity fade, no sweep, no movement, no scroll-linking, no pill slide, no press scale; meaning-bearing colour and state changes stay.

## Do's and Don'ts

### Do:
- **Do** use iOS blue, Android green and Web amber only to name their platform: a dot, a tab underline, a preview button.
- **Do** separate everything with 1px hairlines; lift the border to hairline-strong on hover.
- **Do** put dates, periods, stack lists, reading time and code in Geist Mono, and everything else in Geist.
- **Do** keep one white primary button per cluster, with a panel-filled secondary beside it.
- **Do** give every new card the spotlight treatment and the panel radius.
- **Do** gate every animation on reduced motion with an intentional alternative (end state or opacity only); the code morph must keep working with manual tabs.
- **Do** keep content visible by default: CSS entrances that end visible without JS, and JS-only hiding for items below the fold.
- **Do** filter drafts out of production: a draft entry renders only under `npm run dev`, marked with the draft badge.

### Don't:
- **Don't** add a second glow, or a drop shadow anywhere but the code panel.
- **Don't** use a platform colour as an accent, a section tint, a link colour or a success state.
- **Don't** set gradient text or wash a section in colour.
- **Don't** put a kicker, eyebrow or small uppercase label above a heading.
- **Don't** use Geist Mono for headings, labels, buttons or prose.
- **Don't** publish a draft: no draft entry may appear in a production build.
- **Don't** add generic section-by-section scroll reveals, parallax or bounce easing; new motion must explain state, continuity or feedback, or belong to the focal moment.
