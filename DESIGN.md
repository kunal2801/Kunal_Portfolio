---
name: 'Darkroom Silver & Signal Crimson'
description: 'Silver-gelatin darkroom engineering monograph pairing alternating matte obsidian and warm bone-paper plates with 1px registration seams and signal crimson actions.'
colors:
  signal-crimson: '#e13825'
  crimson-ember: '#ff6250'
  crimson-press: '#b82616'
  obsidian-ground: '#08090b'
  darkroom-panel: '#0b0c10'
  silver-plate: '#101217'
  obsidian-elevated: '#121419'
  silver-field: '#8e887e'
  silver-muted: '#a7a198'
  warm-bone: '#f3efe8'
  bone-card: '#faf8f4'
  bone-panel: '#ede7dd'
  bone-surface: '#e8e2d7'
  graphite-muted: '#56514a'
  graphite-field: '#615b53'
typography:
  display:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(2.75rem, 1.3rem + 6.2vw, 7.5rem)'
    fontWeight: 500
    lineHeight: 0.94
    letterSpacing: '-0.045em'
    fontFeature: '"tnum" 1'
  headline:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(2.375rem, 1.55rem + 3.5vw, 4.75rem)'
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: '-0.038em'
  title:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.75rem, 1.32rem + 1.8vw, 3rem)'
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: '-0.03em'
  title-sm:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.25rem, 1.12rem + 0.55vw, 1.625rem)'
    fontWeight: 500
    lineHeight: 1.24
    letterSpacing: '-0.02em'
  lead:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)'
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: '-0.01em'
  body:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(0.9375rem, 0.91rem + 0.12vw, 1rem)'
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: '0em'
  label:
    fontFamily: 'JetBrains Mono, ui-monospace, Cascadia Mono, monospace'
    fontSize: 'clamp(0.75rem, 0.73rem + 0.08vw, 0.8125rem)'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '0.03em'
    fontFeature: '"tnum" 1'
  serif-italic:
    fontFamily: 'Instrument Serif, Georgia, serif'
    fontSize: 'clamp(2.75rem, 1.3rem + 6.2vw, 7.5rem)'
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: '-0.01em'
rounded:
  xs: '0px'
  sm: '2px'
  md: '2px'
  lg: '2px'
spacing:
  space-1: '4px'
  space-2: '8px'
  space-3: '12px'
  space-4: '16px'
  space-5: '24px'
  space-6: '32px'
  space-7: '48px'
  space-8: '64px'
  space-9: '96px'
  space-10: '128px'
  section-y: 'clamp(4.5rem, 11svh, 8rem)'
components:
  button-primary:
    backgroundColor: '{colors.signal-crimson}'
    textColor: '{colors.obsidian-ground}'
    rounded: '{rounded.xs}'
    padding: '0 24px'
    height: '44px'
  button-secondary:
    backgroundColor: '{colors.silver-plate}'
    textColor: '{colors.warm-bone}'
    rounded: '{rounded.xs}'
    padding: '0 24px'
    height: '44px'
  button-secondary-hover:
    backgroundColor: '{colors.obsidian-elevated}'
  header-nav:
    backgroundColor: '{colors.obsidian-ground}'
    textColor: '{colors.warm-bone}'
    height: '64px'
  work-row:
    backgroundColor: '{colors.warm-bone}'
    textColor: '{colors.obsidian-ground}'
    padding: '16px 20px'
  work-row-hover:
    backgroundColor: '{colors.crimson-press}'
    textColor: '{colors.warm-bone}'
  skill-tag:
    backgroundColor: '{colors.silver-plate}'
    textColor: '{colors.warm-bone}'
    rounded: '{rounded.xs}'
    padding: '0 12px'
    height: '36px'
  skill-tag-listed:
    backgroundColor: 'transparent'
    textColor: '{colors.silver-muted}'
    rounded: '{rounded.xs}'
    padding: '0 12px'
    height: '36px'
  brief-card:
    backgroundColor: '{colors.warm-bone}'
    textColor: '{colors.obsidian-ground}'
    rounded: '{rounded.xs}'
    padding: '24px 32px'
  trace-rail:
    backgroundColor: '{colors.silver-plate}'
    textColor: '{colors.warm-bone}'
    rounded: '{rounded.sm}'
    padding: '20px'
---

# Design System: Darkroom Silver & Signal Crimson

## Overview

**Creative North Star: "Darkroom Silver & Signal Crimson"**

This system is built like a silver-gelatin darkroom engineering monograph: alternating matte obsidian plates and warm archival bone-paper sheets locked into continuous 4-column `1px` registration seams, punctuated by Signal Crimson actions and optical darkroom transitions. Information density is managed through tonal polarity shifts and strict hairline geometry rather than stacked decorative cards or SaaS gradient washes.

Motion and interaction behave like precision optical hardware rather than springy consumer UI. Atmospheric WebGL ember grain grounds the opening plate, character-staggered roll links (`18ms` per letter) respond cleanly to fine pointers, scroll progress illuminates statement words and opens an expanding iris aperture into the backend data engine, work rows sweep solid crimson across `clip-path`, and manual theme changes radiate outward through circular `startViewTransition` wipes while yielding cleanly under `prefers-reduced-motion`.

Confirmed rejections enforced throughout the built interface include ambient drop-shadow card grids, multi-hue SaaS gradients, eyebrow kickers above headings, `>1px` colored left/right border stripes, pill-rounded buttons or chips, and blurred glass card clutter.

**Key Characteristics:**

- **Dual-Polarity Chapter Architecture:** Full-bleed darkroom obsidian (`#08090b`) and warm bone paper (`#f3efe8`) acts alternate naturally in editorial mode or lock uniformly via `Dark` / `Light` theme toggles.
- **Architectural Registration Seams:** Continuous 4-column `1px` vertical grid lines and equal-edge `1280px` containers keep dense technical typography aligned across every band.
- **Single-Hue Crimson Discipline:** Only one accent family—Signal Crimson (`#e13825`), Crimson Ember (`#ff6250`), and Crimson Press (`#b82616`)—marks primary actions, active execution nodes, and hover sweeps.
- **Zero-to-2px Plate Geometry:** Sharp `0px` buttons, tags, and work cards pair with `2px` architectural trace panels, avoiding soft pill chrome entirely.
- **Optical & Hardware Motion Grammar:** Blur-to-sharp rising line masks, scroll-scrubbed iris apertures, SVG packet tracing, and `clip-path` sweeps replace generic fade-up scroll entrances.

## Colors

An achromatic dual-ground palette—deep cool obsidian darkroom plates balanced against warm archival bone paper—anchored by a single Signal Crimson accent family that adjusts luminance between dark and light chapters.

### Primary

- **Signal Crimson** (`#e13825`): Primary CTA fill, active registration squares, progress bar fill, iris ring stroke, and active diagram path strokes on darkroom plates; pairs exclusively with `#08090b` button ink (`--on-accent`).
- **Crimson Ember** (`#ff6250`): High-contrast dark-chapter inline accent ink (`--accent-text`) used for active telemetry labels, illuminated statement terms, hover roll text, and metric callouts against obsidian surfaces.
- **Crimson Press** (`#b82616`): Deep editorial crimson used as both fill and text accent (`--l-accent` / `--l-accent-text`) on warm bone-paper chapters, paired with `#f3efe8` ink on solid hover sweeps and active chips to maintain WCAG AA contrast.

### Neutral

#### Darkroom Silver Chapter (`data-chapter="dark"` / `[data-ground="inverse"]`)

- **Obsidian Ground** (`#08090b`): Primary darkroom canvas (`--d-bg`), primary ink on warm bone paper (`--l-fg`), and text ink on Signal Crimson fills (`--d-accent-ink`).
- **Darkroom Panel** (`#0b0c10`): Inset container ground (`--d-panel`) behind architecture diagram canvases, filter wells, and tab tracks.
- **Silver Plate** (`#101217`): Primary card and rail surface (`--d-card`) for the Hero stack switcher, command palette dialog, skill tags, and secondary buttons.
- **Obsidian Elevated** (`#121419`): Secondary surface step (`--d-surface`) for hover states on secondary buttons and active command rows.
- **Silver Field** (`#8e887e`): Structural resting strokes (`--d-field`), dashed planned diagram nodes, unlit statement words, scrollbar thumbs, and form underlines on dark plates.
- **Silver Muted** (`#a7a198`): Secondary prose copy, inactive navigation items, and monospace metadata (`--d-muted`) on dark grounds.

#### Warm Bone Paper Chapter (`data-chapter="light"` / `[data-ground="base"]`)

- **Warm Bone** (`#f3efe8`): Primary light-chapter paper canvas (`--l-bg`), primary ink on darkroom plates (`--d-fg`), and inverted ink on Crimson Press fills (`--l-accent-ink`).
- **Bone Card** (`#faf8f4`): Crisp elevated paper surface (`--l-card`) for active tab pills, diagram nodes, and skill tags in light chapters.
- **Bone Panel** (`#ede7dd`): Inset well ground (`--l-panel`) behind filter groups, architecture canvases, and brief chips on light grounds.
- **Bone Surface** (`#e8e2d7`): Secondary warm stone band ground (`--l-surface`) used to alternate consecutive light sections cleanly.
- **Graphite Muted** (`#56514a`): Secondary copy, inactive links, and technical subtitles (`--l-muted`) on bone paper.
- **Graphite Field** (`#615b53`): Active form underlines, resting strokes, and tag borders (`--l-field`) on bone paper.

Derived translucent hairlines (`rgba(243, 239, 232, 0.12)` on dark plates and `rgba(8, 9, 11, 0.13)` on bone paper) form all `1px` borders and row dividers, while `6%` foreground ink draws the continuous 4-column registration seams. Manual theme switching (`Auto` -> `Dark` -> `Light`) overrides chapter alternating grounds uniformly via root `[data-theme]` tokens (`#0e1014` / `#14171d` secondary dark steps; `#e8e2d7` / `#f3efe8` secondary light steps).

**The Polarity Contrast Rule.** Accent and ink values invert strictly by chapter polarity: Signal Crimson (`#e13825`) carries Obsidian Ground (`#08090b`) ink while Crimson Ember (`#ff6250`) handles dark-ground accent text; on warm bone paper, Crimson Press (`#b82616`) handles both text and solid sweeps with Warm Bone (`#f3efe8`) ink so every interactive state clears WCAG AA contrast.

**The Single-Accent Signal Rule.** Signal Crimson is the sole chromatic hue in the system and is reserved for primary actions, active route/track indicators, live request packets, and emphasized technical terms—never diluted across decorative backgrounds or competing secondary accents.

## Typography

**Display Font:** Bricolage Grotesque (`500`, `600`, `700`; fallback `ui-sans-serif, system-ui, sans-serif`)
**Editorial Accent Font:** Instrument Serif (`400` italic; fallback `Georgia, serif`)
**Body Font:** Bricolage Grotesque (`500`; fallback `ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** JetBrains Mono (`400`, `500`; fallback `ui-monospace, 'Cascadia Mono', monospace`)

**Character:** Tight, architectural grotesque headlines with assertive negative tracking carry engineering authority, while an italic serif accent voice punctuates monumental signatures and monospace telemetry enforces tabular alignment across metrics, timestamps, and system coordinates.

### Hierarchy

- **Display** (`500`, `clamp(2.75rem, 1.3rem + 6.2vw, 7.5rem)`, line-height `0.94`, tracking `-0.045em`, `tabular-nums`): Normative display scale (`.t-display`) used on large quantitative metrics (`−20%`). Note: the Hero `<h1>` wordmark scales up to `clamp(3.85rem, 10.5vw, 9.5rem)` (`700` weight, `0.86` line-height, `-0.055em` tracking) and the Footer signature wordmark renders in italic serif up to `clamp(3.75rem, 14vw, 11.5rem)`.
- **Headline** (`500`, `clamp(2.375rem, 1.55rem + 3.5vw, 4.75rem)`, line-height `1.02`, tracking `-0.038em`): Route hero headings and closing footer statements (`.t-statement`).
- **Title** (`500`, `clamp(1.75rem, 1.32rem + 1.8vw, 3rem)`, line-height `1.1`, tracking `-0.03em`): Major section headings and scroll-lit thesis statements (`.t-h2`).
- **Subhead** (`500`, `clamp(1.25rem, 1.12rem + 0.55vw, 1.625rem)`, line-height `1.24`, tracking `-0.02em`): Work row titles, case-study chapter headings, and experience roles (`.t-h3`).
- **Lead** (`500`, `clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)`, line-height `1.5`, tracking `-0.01em`): Introductory summaries and editorial lead paragraphs (`.t-lead`).
- **Body** (`500`, `clamp(0.9375rem, 0.91rem + 0.12vw, 1rem)`, line-height `1.6`): Primary reading voice constrained to `62ch` max measure (`.measure`) with `text-wrap: pretty`, while `h1–h3` enforce `text-wrap: balance`.
- **Label** (`500`, `clamp(0.75rem, 0.73rem + 0.08vw, 0.8125rem)`, line-height `1.4`, tracking `+0.03em`, `tabular-nums`): Indices, stack metadata, timestamps, coordinates, form labels, and compact controls (`.t-mono`).
- **Editorial Italic** (`400` italic, tracking `-0.01em`): `Instrument Serif` reserved strictly for the Hero punctuation dot and oversized Footer wordmark signature (`.t-serif-italic`).

**The Tabular Telemetry Rule.** Monospace `JetBrains Mono` (`tabular-nums`, `+0.03em` tracking) is strictly reserved for real telemetry—indices, latencies, timestamps, coordinates, stack tags, and keyboard hints—never used to stylize prose body copy.

**The Heading Self-Sufficiency Rule.** Headings stand directly without decorative eyebrow kickers above them; contextual metadata sits cleanly in a parallel grid column (`3/9` split) or directly beneath the heading as a structural subtitle.

## Layout

Content locks into a centered equal-edge `.shell` container (`min(100% - 2 * margin, 1280px)`) subdivided into a 12-column responsive CSS grid (`.grid-page`). Horizontal margins and column gutters step cleanly across viewport breakpoints: `20px` margin / `16px` gutter on mobile (`< 640px`), `40px` margin / `24px` gutter at `sm` (`640px+`), and `clamp(40px, 5vw, 72px)` margin / `24px` gutter at `lg` (`1024px+`).

Every section band uses generous vertical breathing room (`clamp(4.5rem, 11svh, 8rem)`) and carries the 4-column `1px` architectural registration grid (`.arch-lines`) behind its content. Above `64px` (`4rem`) fixed header offset (`pt-16` on `<main>`, `scroll-padding-top: 4.5rem`), pages alternate full-bleed darkroom (`data-chapter="dark"`) and bone-paper (`data-chapter="light"`) grounds. Asymmetric `5/7` and `6/6` desktop splits keep sticky inspection previews (`WorkShowcase` preview rail and `CaseStudy` architecture diagram) anchored alongside scrolling project rows and prose chapters at `>= 1024px`, collapsing into linear vertical stacks with inline path lists below `1024px`.

**The Registration Seam Rule.** Every full-bleed section aligns strictly to the centered `1280px` `.shell` and its continuous 4-column `1px` vertical registration seams, preventing jagged card edges or mismatched container widths across routes.

**The Alternating Chapter Rule.** Sequential page bands alternate between Darkroom Silver (`#08090b`) and Warm Bone Paper (`#f3efe8`) separated by `1px` hairline borders, letting tonal polarity structure long-form engineering narratives without heavy wrapper boxes.

## Elevation & Depth

**This system uses no resting drop shadows.** Depth is established through flat tonal plate stepping (`bg` -> `panel` -> `card` -> `surface`), crisp `1px` hairline borders, and subtle `1px` top-edge inset specular highlights (`inset 0 1px 0 var(--highlight)` — `rgba(243, 239, 232, 0.06)` on dark plates and `rgba(255, 255, 255, 0.85)` on bone cards).

Atmospheric separation relies on subtle `180deg` vertical washes (`linear-gradient(180deg, var(--bg) 0%, var(--card) 100%)`), a `6px × 6px` dual-dot darkroom micro-grain overlay (`.film-grain`), and a `24px` dot-matrix texture rather than blurred chromatic radial blobs. Backdrop blur (`backdrop-blur-md`) is confined strictly to floating/fixed chrome (`site-header`, `CommandPalette` modal scrim, `ActIndicator`, and diagram coordinate overlay).

### Specular & Hover Depth Vocabulary

- **Flat Plate Specular Edge** (`box-shadow: inset 0 1px 0 var(--highlight)`): Applied to resting surface cards (`.card-surface`), secondary buttons (`.btn-secondary`), and diagram nodes to give `1px` plates subtle physical edge thickness.
- **Primary Action Hover Glow** (`box-shadow: 0 8px 24px -8px color-mix(in oklab, var(--accent) 50%, transparent)`): The sole drop shadow in the system, appearing exclusively on fine-pointer `.btn:hover` alongside a `-1px` vertical lift. Secondary buttons clear shadow to `none` on hover and step surface tone + border contrast instead.

**The Flat-Plate Rule.** Surfaces rest completely flat on `1px` borders (`box-shadow: none` beyond the `1px` inset top highlight); ambient card drop shadows and hard offset block shadows are strictly excluded.

**The Hairline Boundary Rule.** All dividers, row seams, and form edges are `1px` borders; thick (`>1px`) colored left or right accent stripes on cards, rows, or callouts are excluded.

## Shapes

Form language is architectural and sharp: cut darkroom plates and film sheets with zero-to-2px corners. Primary buttons, secondary buttons, filter containers, topic chips, skill tags, work index cards, media frames, floating indicators, and progress tracks all use `0px` (`--radius-xs`). Architectural panels, `Active Stack` switchers, command palette dialogs, diagram canvases, and copy-email controls soften almost imperceptibly to `2px` (`--radius-sm` / `--radius-md` / `--radius-lg`).

Although a `999px` pill token exists in `tokens.css`, no interactive button, chip, or badge renders with rounded pill corners in production. Circular geometry appears strictly as optical hardware metaphors: the expanding `50%` radial `iris-ring` aperture (`1.5px` crimson stroke), the `5.5px` SVG request packet dot, and the `startViewTransition` circular clip-path theme wipe. Solid `6px`–`8px` Signal Crimson squares (`size-1.5` / `size-2`) and the `20px` nested-square registration logo mark serve as recurring structural punctuation.

**The Sharp-Plate Corner Rule.** Every interactive component, tag, and card adheres strictly to `0px` (`--radius-xs`) or `2px` (`--radius-sm`–`lg`) corners; circular forms are reserved strictly for radial optical masks and packet dots.

## Components

### Buttons

Crisp rectangular triggers engineered for tactile zero-radius precision and `18ms`-staggered `RollText` micro-interaction.

- **Shape:** Sharp `0px` architectural corners (`--radius-xs`).
- **Primary:** Signal Crimson fill (`#e13825` on dark / `#b82616` on light) with inverted ground ink (`#08090b` / `#f3efe8`), `44px` minimum height (`40px` compact in header with `16px` horizontal padding and `12px` mono label), `0 24px` horizontal padding, weight `500`, `15px` label paired with a `3px` directional arrow nudge (`180ms`).
- **Hover / Focus:** Translates `-1px` with localized crimson underside glow on fine-pointer hover; depresses `translateY(1px) scale(0.985)` on `:active`; keyboard focus draws a `2px` solid crimson outline offset by `2px`.
- **Secondary:** Silver Plate (`#101217`) or Bone Card (`#faf8f4`) fill with `1px` hairline border and `1px` top inset highlight; hover shifts fill to Obsidian Elevated (`#121419`) or Bone Surface (`#e8e2d7`) and deepens border to `--field`.

### Chips & Skill Tags

Distinguishes verified production capabilities from resume-listed familiarity through border solidity rather than color noise.

- **Skill Tag (Used):** `36px` min-height (`29.6px` compact), `0 12px` padding, `0px` radius, Silver Plate / Bone Card background, `1px solid` field border, `14px` monochrome stroke SVG icon in `--accent-text`, `14px` (`13px` compact) weight `500` label.
- **Skill Tag (Listed):** Identical geometry with transparent background, `1px dashed` hairline border, and muted ink/icon (`400` weight) to recede behind proven skills.
- **Interactive Topic / Filter Chips:** `0px` radius inside a `1px` bordered panel well (`4px` inner padding); selected chips invert to solid crimson fill (`--accent`) with `--on-accent` ink or slide an active `layoutId` surface plate behind the label (`180ms`).

### Cards & Work Rows

Flat `1px` delimited surfaces prioritizing clear hierarchy and dramatic hover state inversion over shadow depth.

- **Corner Style:** `2px` (`--radius-lg`) on `.card-surface` containers, `0px` on 2-column `/work` index cards.
- **Background:** `--card` (`#101217` dark / `#faf8f4` light) or transparent/ground (`--bg`) over registration seams.
- **Shadow Strategy:** Flat `1px` border + `1px` top inset highlight at rest; index cards lift `-2px` and darken border to `--field` on hover without casting drop shadows.
- **Internal Padding:** `24px` mobile (`p-6`) stepping to `28px–32px` (`p-7`/`p-8`) on desktop, with `12px`–`16px` row spacing.
- **Work Row Crimson Sweep (`.work-sweep`):** Full-width `1px`-divided editorial project rows (`16px 20px` padding) overlaid with a `::before` crimson sheet (`clip-path: inset(0 100% 0 0)`). Hover or `:focus-within` wipes the fill across in `340ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) while inverting index, title, summary, stack tags, and diagonal arrow cleanly to `--on-accent`.

### Inputs & Live Brief Receipt

Borderless-box underline inputs paired live with a sticky brief dossier on `/contact`.

- **Style:** Transparent background, `0px` radius, bottom-only `1px solid` field underline (`10px 2px` padding, `16px` text, crimson caret, muted placeholder at `70%` opacity).
- **Focus / Error:** Bottom border transitions smoothly to `--accent`; invalid fields (`aria-invalid="true"`) hold crimson underline and surface a `JetBrains Mono` error caption below.
- **Live Brief Receipt:** Sticky `6`-column companion panel (`24px–28px` padding, `1px` border) tracking completion percentage across an `8px` sharp `0px` crimson progress meter, `1px`-divided key-value readout, `READY`/`DRAFT`/`SENT` badge, and full-width copy-email trigger (`2px` radius).

### Navigation & Overlays

Fixed darkroom chrome engineered for keyboard speed and non-blocking orientation.

- **Fixed Header:** `64px` height, `92%` obsidian ground with `backdrop-blur-md` and `1px` bottom hairline, `20px` nested-square registration mark + uppercase monospace name left, centered `RollText` links (`Work (4)`, `About`, `Contact`) with `2px` crimson `layoutId` active underline bar, `⌘K` palette button (`40px` min-height), `ThemeToggle` (`Auto` / `Dark` / `Light` cycling via circular `startViewTransition` wipe), and compact `Start a brief` primary CTA; collapses below `640px` to a full-viewport `100dvh` architectural overlay menu.
- **Command Palette (`⌘K` / `Ctrl+K`):** Centered `560px` max-width `2px`-radius dialog over `65%` black `backdrop-blur-md` scrim, live search filter, solid crimson active option highlight, and bottom keyboard legend.
- **Scroll & Act Chrome:** Fixed `2px` spring scroll-progress hairline pinned at `top: 0` plus a bottom-right `ACT 0X` darkroom badge (`0px` radius, hidden on mobile and when the footer enters view).

### Signature Engineering Visualizers

Domain-native interactive components proving full-stack architecture without fabricated mockups.

- **Active Stack Trace Switcher (`HeroStackTabs`):** `2px`-radius darkroom plate (`16px–20px` padding) inside the hero viewport offering 3 interactive layer tabs (`01 Interface`, `02 Services`, `03 Data Layer`) with a `6px` crimson square marker, `1px` active indicator bar, and animated architectural readout.
- **Interactive Execution Rail (`DataEngineMetro`):** Tabbed backend trace visualizer (`SQL Server Tuning`, `PostgreSQL Migration`, `ASP.NET Core Web API`) animating a `PKT` badge and `2px` crimson rail across 5 `12px` square station nodes (`border-2`) on desktop, flattening to a `1px`-divided vertical step list below `640px`.
- **Assembling Architecture Diagram:** Uniformly scaled (`xMidYMid meet`) SVG + percentage-positioned node graph (`2px` radius `--panel` canvas, optional `28px` coordinate grid + `TRACE //` telemetry chip, `1.5px` resting / `2.5px` active crimson edges animated via GSAP `strokeDashoffset` + traveling `5.5px` dot, collapsing cleanly to a vertical `DiagramPath` step list below `1024px`).

## Do's and Don'ts

### Do:

- **Do** preserve the strict Darkroom Silver (`#08090b`) and Warm Bone Paper (`#f3efe8`) chapter alternation via `[data-chapter]` / `[data-ground]` tokens while letting manual theme locks (`Dark` / `Light`) override cleanly.
- **Do** align every section band inside the `1280px` `.shell` and continuous 4-column `1px` architectural registration seams (`.arch-lines`).
- **Do** keep corners sharp at `0px` (`--radius-xs`) for interactive buttons, tags, and work cards, and `2px` (`--radius-sm`–`lg`) for recessed diagram canvases and trace panels.
- **Do** distinguish proven stack capabilities (solid `1px` border + `--accent-text` SVG icon) from resume-listed familiarity (`1px dashed` hairline + muted ink) via `.tag` / `.tag--listed`.
- **Do** honor `prefers-reduced-motion` across every optical effect by collapsing animations to `0.01ms`, keeping text readable at full ink (`opacity: 1`), and disabling smooth scroll and radial wipes.

### Don't:

- **Don't** add ambient drop shadows (`box-shadow`), frosted-glass cards, or hard offset block shadows to content containers—rely exclusively on tonal ground steps, `1px` borders, and `1px` top inset highlights.
- **Don't** place decorative eyebrow kickers above headings or `>1px` colored left/right accent stripes on cards, rows, or callouts.
- **Don't** introduce secondary or tertiary chromatic accent hues—Signal Crimson (`#e13825` / `#ff6250` / `#b82616`) is the sole accent color across the entire site.
- **Don't** apply pill rounding (`999px`) to buttons, filter chips, skill tags, or status badges, or use `JetBrains Mono` for body copy.
- **Don't** replace real monochrome stroke SVG icons with emoji/Unicode glyphs or hide case-study content behind `opacity: 0` scroll triggers.
