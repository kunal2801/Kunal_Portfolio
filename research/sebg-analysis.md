# sebg.ch: analysis

Observed 2026-11-27 with Playwright Chromium (headless, software WebGL) plus scripted DOM, computed-style and source inspection. All raw data is in `research/sebg/`: `design-digest.md`, `motion-log.md`, `extract.json`, `screenshots/`. Contact sheets are in `research/sheets/`.

**Confidence labels:**
- **verified**: read from computed styles, CSS rules or shipped JS
- **measured**: timed from recorded inline-style mutations, ±1 frame
- **estimated**: judged from screenshots

**Caveat:** WebGL ran in software, so frame rates during capture were low (about 10 to 30 fps). Measured durations are reliable because GSAP is time-based, but anything that "felt" smooth or janky was not judged.

---

## 1. Concept in one line

A one-page portfolio for a single frontend developer that works as a **guided tour**. A dithered, 1-bit cartoon avatar of the author narrates the selected work in speech bubbles while you scroll. Each featured project gets its own full-bleed colour "chapter" with sticky device mockups.

## 2. Technical stack (verified)

| Area | Finding | How detected |
|---|---|---|
| Framework | **Astro 5.18** (static), Astro `ClientRouter` with view transitions | `meta generator`, `/_astro/*` bundles, `astroFadeIn/Out` keyframes, `startViewTransition` in JS |
| Styling | **Tailwind v4** (`--spacing`, `--text-*`, `--default-transition-*` tokens; arbitrary-value classes such as `py-[14svh]`) | CSS custom properties |
| Animation | **GSAP** with **ScrollTrigger**, **SplitText** (`mask: "words"` / `"chars"`), **Flip**, **Observer**. Bundled as ES modules, not exposed on `window` | bundle file names and source greps |
| Smooth scroll | **Lenis 1.3.25**, library defaults (`lerp 0.1`, `wheelMultiplier 1`, `smoothWheel true`, `syncTouch false`) | `window.lenis.version`; options in bundle |
| WebGL | **Three.js** renders the avatar and the dither post-process (`dither.js`). 2 canvases on the home page | `WebGLRenderer` in source, canvas count |
| Media | Astro `<picture>` with AVIF/WebP `srcset`, `loading="lazy"` except the first image of each chapter (eager). Videos are MP4, `muted loop playsinline`, `preload="none"`, poster set, played only while their chapter is active | DOM attributes, `onToggle → play()/pause()` in source |
| Easter eggs | Console API (`seb.wave()`), sound toggle (muted by default), "Dress me up" outfit page, scratch-card mini-game | console log, DOM |

## 3. Information architecture

**Home is the whole site.** There is no nav menu: the header holds only the name and title on the left and a "Get in touch ↓" button on the right.

Section order and height at 1440×900:

| # | Section | Height | Background |
|---|---|---|---|
| 1 | Hero | 100svh | saturated blue `#2261e9` |
| 2 | About | 150svh; the text block is sticky | paper `#fbfbf8` |
| 3 | Tour chapter 1: Jaeger-LeCoultre | ~2140px | navy `#0a3149` |
| 4 | Tour chapter 2: Respawwwn | ~2520px | lavender `#c2a7f4` |
| 5 | Tour chapter 3: Sierre Anniviers | ~2140px | yellow `#ffe64e` |
| 6 | "All work" grid, 18 projects | ~3690px | stone `#f1f1ec` |
| 7 | Contact | 100svh | ink `#0b0b0c` |

**Path to a project:** use the "View project" pill in a chapter, or a card in the "All work" grid. Either goes to `/projects/<slug>` through an Astro view transition.

**Other pages:** `/projects/*` and a `/404` that doubles as the "Dress me up" outfit picker.

**Footer:** sits inside the contact section and holds the LinkedIn and GitHub links (large), a mailto link, "© 2026", and small links for the easter eggs.

## 4. Design system

### Typography (verified)
- **Display font:** *Funnel Display* (variable 300–800, Google Fonts, self-hosted woff2). Used at 600 for headlines, mixed with 300 for contrast within the same line: "I build **websites that**" in 600 and "move." in 300.
- **Text and UI font:** *Space Grotesk* (variable 300–700) for buttons, metadata and the year labels on cards.
- **Scale at 1440:**

| Role | Size | Line-height | Tracking |
|---|---|---|---|
| Hero | 136.8px | 0.9 | −0.045em (−6.16px) |
| Contact H2 | 115px | | |
| "All work" H2 | 100.8px | | |
| Body-statement | 47.5px | 1.05 | −0.03em |
| Bubble | 28.8px | | |
| Card title | 20px | | |
| UI | 15px | | |
| Meta | 12–14px | | |

- **Fluid sizing:** `clamp()` throughout, for example `clamp(1.75rem, 4vw, 4rem)` and `clamp(1.25rem, 2vw, 2rem)`. Margins are `clamp(1.25rem, 2.8vw, 3rem)` and gutters `clamp(.75rem, 1.4vw, 1.5rem)`.
- Tight negative tracking on all display text. No uppercase anywhere.

### Color (verified)
- **Palette:**

| Token | Value |
|---|---|
| `--color-ink` | `#0b0b0c` |
| `--color-paper` | `#fbfbf8` (warm off-white) |
| `--color-stone` | `#f1f1ec` |
| `--color-blue` | `#2261e9` (signature accent) |
| Chapter colours | `#0a3149`, `#c2a7f4`, `#ffe64e` |

- **Text accents:** project names inside bubbles take a per-project accent colour (purple `#762ed2`, teal `#0e6a9b`, ochre `#90661f`).
- **Grid lines:** a subtle `repeating-linear-gradient` draws 1px vertical column lines at 9% alpha over most sections. The grid is literally visible.
- **Dither as texture:** `--dither` is a 4×4px conic-gradient checker, used for button shadows and chapter edges.
- **Theme:** light only, with no dark-mode switch. Section backgrounds carry the colour changes.

### Layout (verified)
- **Grid:** 12 columns site-wide (`--cols: 12`). Column ≈ 94.8px and gutter 20.16px at 1440, so the page is full-bleed with fluid margins and no max-width container.
- **Spacing:** svh-based (`py-[14svh]`, `pt-[16svh]`, `pb-[24svh]`), so rhythm scales with viewport height.
- **Hero:** the headline sits bottom-left across about 7 columns, and the avatar fills the right third.
- **About:** the statement paragraph sits on the right half and stays sticky while words light up.
- **Tour stage:** a sticky 100vh stage. A browser mockup takes about 7 columns on the right and a phone mockup overlaps its lower-left edge. The avatar alternates sides between chapters.
- **All work grid:** alternating rows of 3 cards (4 cols each) and 2 cards (6 cols each). Images are 3:2 with a 10px radius. The title sits left and the year right, in muted text.

### Components
- **Buttons:** pill-shaped (`border-radius: 9999px`) on paper with a hard offset dither shadow (`::before` offset 6px). The hover state is described in §5.
- **Speech bubbles:** rounded rectangles (≈35px radius) with a tail and a dither drop shadow. Their width and position animate as the avatar moves.
- **Device mockups:** an HTML/CSS browser frame (traffic-light dots and a URL pill showing the client domain) and an iPhone frame with a `9:41` status bar. The phone flips in 3D (`rotateY 180°`, `backface-hidden`) to swap screens.
- **Sound toggle:** a fixed circle at bottom-right.
- **Custom cursor:** none. Only `cursor: grab` on the draggable avatar.

### Imagery
Client work is shown as 3D-rendered device scenes on dark, moody backgrounds: phones and laptops on sculptural surfaces. All are 3:2. Images and video first appear as **1-bit ordered dither** (black-and-white dot pattern) and "develop" into full colour as they enter the viewport. This is the signature image reveal.

## 5. Motion and interaction

**Library mix:** GSAP for choreography, CSS transitions for hover, Three.js for the avatar.

### Animation inventory

| Trigger | Element | Property | Duration | Easing | Stagger | Source |
|---|---|---|---|---|---|---|
| load (~1.3s after nav start) | Hero name and title words | `translateY 110% → 0` inside word masks (SplitText `mask: words`) | ~450ms per word | power2.out (fit err 0.037) | ~240ms between lines | measured |
| load | "Get in touch" button, sound toggle | `opacity 0 → 1`, `translateY 60% → 0` | ~450ms | estimated power2.out | together | measured |
| load (~1.7s) | Avatar | slides up into frame; hand waves | ~450ms | power2.in/out mix | n/a | measured |
| load (~2.3s) | First speech bubble words | `opacity 0.12 → 1`, word by word | ~115ms per word | linear | ~113ms | measured |
| scroll (scrub) | About paragraph and bubble text | per-word `opacity 0.12 → 1` | tied to scroll | `ease: "none"`, `scrub: true` | 0.5 relative stagger | verified in source |
| scroll | Avatar and bubble moving between sides and chapters | `translate`, `width/height`, bubble `max-width`, CSS var `--tail` | 0.8–1.5s | expo.out / power2.out | n/a | measured |
| scroll (velocity) | Tour bubbles | `skewY`, clamped ±7°, from `ScrollTrigger.getVelocity()/-350` | continuous | n/a | n/a | verified in source |
| scroll (scrub) | Device stage | CSS var `--device` 0→1 drives a browser↔phone crossfade (`opacity: clamp(0, 1 − 2·var(--device), 1)`) | tied to scroll | linear | n/a | verified CSS |
| scroll (scrub) | Screens inside mockups | `translateY` (scrolls the screenshot inside the frame) | tied to scroll | n/a | n/a | measured |
| scroll | Phone flip | `rotateY 0 → 180 → 360°` | ~0.9s | power3 | n/a | measured |
| scroll (enter) | Chapter titles | chars `translateY ~30–50% → 0` (SplitText `mask: chars`) | ~660–750ms | expo.out (err ≈0.02) | ~115ms per char (scroll-linked) | measured |
| scroll | Images and video | dither "develop" from 1-bit to full colour (WebGL uniform `develop` 0→1) | scrubbed from `top bottom` to `top top` | none | n/a | verified in source |
| scroll | Section edges | dithered/scalloped boundary between chapters | static texture | n/a | n/a | screenshot |
| hover | Pill buttons | `translate: -2px -2px`; shadow `::before` to 6px 6px. Feels like lifting off the shadow | 0.25–0.35s | `cubic-bezier(.34,1.56,.64,1)` (back-out overshoot) | n/a | verified CSS |
| hover | Work cards | image `scale 1 → 1.04` | 0.7s | `cubic-bezier(.16,1,.3,1)` (expo-out) | n/a | verified CSS and computed diff |
| hover | Text links | colour and text-decoration-colour change | 0.15s | `cubic-bezier(.4,0,.2,1)` | n/a | verified CSS |
| click | Contact email | copies to clipboard; the avatar reacts (thumbs) | n/a | n/a | n/a | source |
| click → route change | Page transition | **View Transitions API** (Astro ClientRouter). The clicked card's image has `view-transition-name: cover` and **morphs** to the case-study hero (`::view-transition-group(cover)`). At the same time the new page is revealed by a **circular flood** (`::view-transition-new(root)`, `clip-path: circle(80px at <click point>) → full`). The avatar keeps its own transition name and persists across pages. Root and avatar groups crossfade | cover morph **900ms**; flood **900ms**; root/avatar 250ms | cover `cubic-bezier(.87,0,.13,1)` (expo-in-out); flood `cubic-bezier(.65,0,.35,1)`; root `ease` | n/a | **verified** via `document.getAnimations()`, frames in `screenshots/sequences/click-*.png` |
| after transition | Case-study hero | title words rise in masks; meta columns (Year / Role / Stack) fade and translate up | ~1.3–1.5s total | power2/3.out (estimated) | per column | measured |
| idle | Avatar | blinks, tracks the cursor, reacts to scroll direction and time of day (`getHours()` 3–5am variant) | continuous | n/a | n/a | source |

### Smooth scroll
Lenis is on its defaults: inertial with `lerp 0.1`. A single 400px wheel tick settled in about 1.1s, with roughly 70% of the distance covered in the first 100ms. That is a light inertia, not a floaty one. Touch uses native scrolling (`syncTouch: false`).

### Scroll ranges are responsive
Start/end values switch with `matchMedia("(width >= 48rem) and (orientation: landscape)")`, for example `top 60%` on desktop and `top bottom` on mobile (verified).

### Reduced motion (partially verified)
- JS reads `prefers-reduced-motion` and sets a multiplier to `0`, so the timed intros resolve instantly.
- View-transition animations are disabled through CSS.
- The cover morph is skipped.
- Lenis stays active, and about 760 style mutations still occurred in the first 5s with reduce on (the scrubbed reveals and avatar idle still run).
- **Not verified:** whether the scrubbed word reveals are skipped.

### Performance techniques
- Transform/opacity animations everywhere. Layout properties (width/height/max-width) are animated **only** on the bubble and avatar handle.
- No `will-change` declared.
- Images: lazy-loaded AVIF/WebP. Video: `preload="none"`, played only while in view.
- A single WebGL context drives the avatar and dither. Chromium logged "GPU stall due to ReadPixels" warnings.

## 6. Case-study page template (`/projects/<slug>`)

Observed on Jaeger-LeCoultre at 1440.

1. **Hero in the project's chapter colour (navy).** "← All work" pill top-left, "Visit jaeger-lecoultre.com ↗" pill top-right. Large title (Funnel Display 600). A three-item meta row: **Year / Role / Stack**. A 3:2 cover image across about 7 columns. The avatar on the right says "This is Jaeger-LeCoultre."
2. **Intro.** A large statement about the client, then a smaller paragraph on what *he* built ("features… in the Laravel CMS and the Vue frontend… Storybook styleguide"). Both get the scroll-scrubbed word reveal.
3. **Evidence.** Full-width browser-frame screenshots of real screens.
4. **Short feature notes.** A heading and paragraph pair, for example "Right to left, too." explaining RTL (Arabic) support. Then 2-up browser mockups and a row of three phone mockups.
5. **A single interactive feature** shown large (the wrist-size comparator).
6. **"Next project" teaser** in the *next* project's colour, with a dithered cover. It links onward and keeps the loop going.

It is concise: no long-form prose, every section is a claim plus a screen. That suits a developer, because it shows *what was built*, not marketing copy.

## 6b. Intro / loading
- **No preloader.** First contentful paint was about 0.76s (measured, throttled headless).
- The hero is solid blue until the headline words rise at about 1.3s. At 390px the headline was already visible at 500ms.
- The avatar enters at about 1.6–2.0s, then the first bubble types out word by word.
- A repeat visit (`reload`) showed the same intro. There is no sessionStorage skip.

## 7. What makes it work
1. **One strong idea, executed everywhere.** The 1-bit dither runs through the avatar, the image reveals, button shadows and section edges, so the site feels authored, not templated.
2. **Personality without noise.** The palette is restrained (ink, paper, one blue) and each project gets one bold chapter colour.
3. **Narrative scroll.** Work is explained in first-person bubbles instead of a grid of thumbnails. The grid comes after, for completeness.
4. **Visible structure.** The 12-column grid lines are drawn on the page, which reads as "built by a developer".
5. **Restraint in hover.** Hover effects are small, physical micro-motions (a 2px lift, a 1.04 zoom). The big motion is saved for scroll.

## 8. Mobile and tablet adaptation (390×844, 768×1024)
- **The tour is kept; it isn't replaced by a list.** The experience is simplified rather than removed.
- **Hero:** stacks vertically. The headline is at the top (about 3 lines at 390), the bubble is centred, and the avatar is large at the bottom. "Get in touch" stays in the header. There is still **no hamburger menu**: there is nothing to navigate except anchors.
- **Tour chapters:**
  - The title and "View project" pill sit at the top.
  - **One device at a time**: the browser frame *or* the phone, which flips in to replace it.
  - The bubble sits bottom-right and the avatar bottom-left, half cropped.
  - Chapter colours and dither transitions are unchanged.
- **All work:** alternates one full-width card with a row of 2 small cards (instead of 3+2). The avatar docks as a small circular badge bottom-left.
- **Type:** the hero drops to about 40px; the body statement stays large (about 22px). Spacing still uses svh.
- **Touch:** native scroll (Lenis `syncTouch: false`). Hover effects are gated by `@media (hover: hover)`. The avatar bubble changes to "Hold me to pick me up" (a touch-specific copy variant).
- **At 1920:** the layout simply scales. Display type is capped by `clamp()`, so the hero reflows to 2 lines ("I build websites / that move.") with more air instead of growing indefinitely.
