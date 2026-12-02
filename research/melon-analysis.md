# melon.studio: analysis

Observed 2026-11-27 with Playwright Chromium (headless, software WebGL) plus scripted DOM, computed-style and source inspection. All raw data is in `research/melon/`: `design-digest.md`, `motion-log.md`, `extract.json`, `screenshots/`. Contact sheets are in `research/sheets/`.

**Confidence labels:**
- **verified**: computed style, CSS rule or shipped JS
- **measured**: timed from recorded style mutations, ±1 frame
- **estimated**: judged from screenshots

**Caveats:**
- WebGL ran in software, so capture frame rates were low.
- The cookie banner was **declined** in every run.

---

## 1. Concept in one line

The portfolio of a one-person product/UX design studio (Poznań). It feels like a **dark, red-hot editorial magazine** with live WebGL. A blackletter wordmark melts in a liquid gradient, work cards ride a bending 3D ribbon, and section headings start as red "liquid" blobs that condense into crisp type as you scroll.

## 2. Technical stack (verified)

| Area | Finding | How detected |
|---|---|---|
| Framework | **Next.js** (App Router, Turbopack chunks, RSC `?_rsc=` prefetches for `/work`, `/about`, `/contact`, `/insights`); i18n (`/pl`) | script URLs, network |
| Animation | **GSAP** with **ScrollTrigger**, **SplitText**, **CustomEase** (named eases `reveal`, `hesitate`, `snappy`, `pj-out`, `pj-glide`; curves not extracted), **Flip**, **Observer** | source greps |
| Smooth scroll | **Lenis 1.3.26** with custom config `{ lerp: 0.12, wheelMultiplier: 1.1, touchMultiplier: 1.4 }` | source (verified) |
| WebGL | **OGL** and Three.js markers. A fixed full-screen `canvas.gl` (z-index 1, `pointer-events: none`) renders the hero liquid, the work ribbon and the contact wave. A "paper shader" (`data-paper-shader`) is also present | DOM and source |
| Page transitions | View Transitions API (`startViewTransition`, `ptx-vt-hold` keyframe) plus a project **overlay** (`#overlay`, `pj-open`) that opens case studies above the home page | CSS keyframes, DOM |
| Fonts | **early-sans-variable** (Adobe Fonts/Typekit, licensed), **lekick** (blackletter display, used for the wordmark; licensed), **Geist Mono** (free; via `next/font`) | `document.fonts`, Typekit CSS |
| Media | `next/image` (`data-nimg`). Hover/preview videos are **WebM** with `requestVideoFrameCallback` feeding them into WebGL textures | DOM and network |
| Live data | `/api/now-playing` (Spotify "Now playing" in the footer), a local clock with time zone, and "Open to new projects" status | network and DOM |

## 3. Information architecture

**Top nav** (fixed, `mix-blend-mode: difference` on some states): `work⁽⁷⁾ · articles⁽⁷⁾ · about · contact`. Lowercase, with superscript counts in mono. The wordmark sits on the left.

Home section order at 1440 (doc height ≈10.9k px):

| # | Section | Theme |
|---|---|---|
| 1 | Preloader: dark screen, small wordmark, large mono percentage counter bottom-right ("000%"), thin progress bar | n/a |
| 2 | Hero (≈100svh): giant blackletter wordmark in a red→white gradient, cut off at the edges, over a WebGL liquid red glow that fades to near-black. Under it, a one-line positioning statement on the left; local time, city and "● Open to new projects." in mono on the right | dark |
| 3 | "Latest Work" (~3.7k px): oversized heading, then 7 project cards on a WebGL ribbon that bends with scroll velocity. Small caption (client / type, year) beside each card | dark |
| 4 | About | **theme flips to light** (warm off-white) |
| 5 | Experience: company rows with logo tile, role, years; a "freelance" list | **flips back to dark** |
| 6 | Insights (articles): list rows plus a sticky preview image on the left that swaps per row | **light** |
| 7 | Clients: 8-column logo grid with hairline borders. The last cell reads "This spot's open." | **dark** |
| 8 | Testimonials | **red** (`#ff0000`) |
| 9 | Contact: giant `hello@melon.studio` over a WebGL red wave, plus "Start a project" | dark |
| 10 | Footer: mono column labels (Contact / Services / Social / Listening & Reading), a live Spotify track, a book cover, the wordmark and legal links | dark |

About (row 4) opens "I'm Piotr" with an inline circular avatar, then a large lede where one fragment is red. Two small body columns follow.

**Path to a project:** a card in "Latest Work" (or `/work`) opens the case study as an **overlay** with its own theme colour (Mastercard → orange) and a "Close" pill top-right.

**Case-study structure:** a title and meta table (Role, Client, Agency, Year, Services), then numbered chapters ("01 — Context"…) each led by a one-line statement heading ("Rules people understand in seconds"). Large mockup images follow, and a "What I designed" table near the end.

**Contact page:** "Let's talk" form with name/email/company fields, project-type, budget and timeline selectors, and a percentage meter that fills as the form is completed (estimated from the "0%" counter).

## 4. Design system

### Typography (verified)
- **Text and display:** *early-sans* (variable 300–900). Display sizes use **weight 300** (light) with strong negative tracking.

| Role | Size / leading | Tracking |
|---|---|---|
| Hero lede | `clamp(2.25rem, 5.15vw, 6.5rem)` / 1.02 (74px at 1440) | −0.038em |
| Section titles (`--f-title-size`) | `clamp(3.25rem, 7.4vw, 8.75rem)` | |
| Contact email | `clamp(2.6rem, 8vw, 9.5rem)` / 0.95 | −0.055em |
| Project titles | `clamp(40px, 5.6vw, 96px)` | −0.04em |
| Body | 16–18px / 1.45 | |

- **Wordmark only:** *lekick*, a blackletter face, as a brand device.
- **Meta and labels:** *Geist Mono* 500 at 12–13px for dates, read times, tags, the counter, the clock and footer labels. This mono layer is a big part of the "technical" texture.
- Sentence case and lowercase only.

### Color (verified, from `:root`)

| Token | Value |
|---|---|
| `--black` | `#0f0000` (near-black tinted red) |
| `--white` | `#f6efed` (warm, slightly pink off-white) |
| `--red` | `#ff0000` (pure) |
| `--red-3` | `#e5524a` |
| `--liquid-pink` | `#ffb3b3` |
| `--ink` | `#fff` |
| `--muted` | ink at 55% |
| `--rule` | ink at 12% |

- **Theming per section:** the background and text colours are written as CSS variables on `<body>` (`--f-bg`, `--f-fg`, `--f-fg2`, `--f-rule`) and **interpolated** as sections cross the viewport. The crossfade takes ~750ms (power2.out, measured).
- Modern colour functions throughout (`oklch(from var(--ink) l c h / .55)`, `lab()`, `color-mix`).

### Layout (verified)
- 12-column grid (`f-grid`) with a 24px column gap and 40px side margins at 1440. Mobile margins are 20px (`--gutter: 20px`).
- **Mixed asymmetry:**
  - Section titles span the left half while their supporting copy sits right.
  - Experience and insight rows use an inner 3-column grid (date | content | meta).
  - The Clients grid uses 8 columns of equal cells.
- **Big type against tiny mono labels.** The scale contrast is roughly 10:1.

### Components
- **Rolling-text links** (`f-roll`): two copies of the label stacked; on hover the first slides up out of a mask as the second slides in (`translateY(-100%)`). They pair with a **double-arrow swap**: one arrow exits right while another enters.
- **Underline links** (`f-u`, `bl-u`): `::after` line with `scaleX(0 → 1)` from the left on hover.
- **Insight rows:** a **direction-aware red fill** on hover (`clip-path: inset()` animates from the side the pointer enters) with text inverting to white. A sticky image peek on the left swaps to the hovered row's image.
- **Client logo cells:** muted monochrome logos; on hover the cell fills with the brand colour (or white) and the logo shows in colour, with a ↗ arrow nudging `translate(2px,-2px)`.
- **Live status widgets:** clock, "Open to new projects" dot, now-playing (with a CSS equaliser keyframe `f-eq`).
- **Cookie banner:** a dark bar bottom-left with Accept / Decline / Cookie policy. Decline is visually equal to Accept.
- **Custom cursor:** none.

### Imagery
Project screens are shown flat (web pages, app screens) but **mapped onto bending WebGL planes**. The case studies use big device-free screenshots and phone mockups on brand-coloured fields. A red liquid/blob texture appears as a WebGL overlay during image reveal (seen mid-transition in the case-study captures).

## 5. Motion and interaction

### Animation inventory

| Trigger | Element | Property | Duration | Easing | Stagger | Source |
|---|---|---|---|---|---|---|
| load | Preloader (`.f-ld`) | dark screen. The small wordmark fills from dim to white (stroke/fill reveal). A big mono counter `000% → 100%` sits bottom-right with a "LOADING" label, plus a red progress bar along the bottom edge | **bound to real asset loading**, not a fixed timeline. At 390 (lightly loaded) it reached 080% at about 1.0s and showed the hero by about 2.0s. Under heavy CPU contention it took ~22s | bar `sine.inOut` (measured fit) | n/a | measured (`transitions.json`, load frames) |
| load → hero | Hero | the preloader lifts. The WebGL blackletter wordmark and red liquid glow appear, then nav items rise (`f-nav__in`). The statement and status lines follow | ≈0.6–1.0s (estimated) | not verified | nav items staggered (estimated) | frames plus motion log |
| repeat visit | Preloader | reappeared on reload in the same session (no sessionStorage skip observed) | n/a | n/a | n/a | estimated from the reload run |
| scroll (enter) | Paragraph lines (`f-line`, SplitText lines) | `translateY ~100% → 0` in line masks | ~860ms total | power2.out (err 0.03) | ≈47–80ms (`stagger {desk: .08, phone: .06}` in source) | measured and verified |
| scroll (enter) | Section headings (`data-liquid-head`) | "liquid" distortion var `--liquid 25 → 0` plus colour red → ink. Blurry red blobs condense into crisp letters | ~600ms per segment, scroll-linked | power2.out | n/a | measured |
| scroll | Body theme | `--f-bg`/`--f-fg` interpolate dark ↔ light ↔ red | ~750ms | power2.out | n/a | measured |
| scroll (enter) | Experience rows (`f-m__in`) | `translateY 102% → 0` (masked) | ~600ms | power2.out | ~50–58ms | measured |
| scroll (enter) | Divider rules (`f-rule`) | `scaleX 0 → 1` | ~600–775ms | sine.out / power1.out | ~93ms | measured |
| scroll (enter) | Insight thumbnails | `clip-path: inset(94% 0 0) → inset(0)` plus inner image `translateY 17% → 0` (counter-move) | ~800ms | power4.out | ~95ms | measured |
| scroll (enter) | Meta chips (date, tag, read time) | clip-path plus translateY reveal | ~400–450ms | sine.out | ~90ms | measured |
| scroll | Work ribbon | cards on a WebGL plane bend/curl with scroll velocity and parallax | continuous | lerped | n/a | screenshot and source (`translate3d(0, -s·parallax·h)`) |
| scroll | Generic parallax | `translate3d` by distance from viewport centre | continuous | n/a | n/a | verified in source |
| hover | Rolling link labels | `translateY(-100%)` | 0.45s | `cubic-bezier(.11,.06,.18,1)` (`--appear-ease`) | n/a | verified CSS |
| hover | Underlines | `scaleX 0 → 1`, origin left | 0.45–0.7s | `cubic-bezier(.18,.83,.27,1)` (`--ease-under`) | n/a | verified CSS |
| hover | Insight rows | direction-aware `clip-path` red fill plus colour invert | ~0.36–0.45s | circ.out/expo.out (measured), `--ease-under` | n/a | measured and CSS |
| hover | Client cells | background fill plus logo colour, arrow `translate(2px,-2px)` | 0.4–0.6s | `--ease-under` | n/a | verified CSS |
| hover | Work cards | WebGL texture swaps from cover to a playing WebM preview, plus a plane-distortion change | not verified | not verified | n/a | screenshots |
| hover | Now-playing cover | `translateY(-4px) rotate(-1.2deg)` plus a deeper shadow | 0.6s | `--appear-ease` | n/a | verified CSS |
| click | Project card → case study | The case study opens as a **sheet overlay** (`#overlay`, inset 24px, 80px top bar with a "× Close" pill). The sheet rises from the bottom (`transform-origin: 50% 100%`). The home page behind scales to **0.967 and drops 80px**, like stacked cards. Lenis is stopped. The URL becomes `/work/<slug>` (history push). Theme vars switch to the project's colour (Mastercard → orange). The project video plays inside the sheet first, then the **huge project title** fills the frame. The title uses an SVG displacement filter (`filter: url(#liquid-N)`). Meta labels (Role / Client / Agency / Year / Services) rise from `translateY(105%)` in masks | sheet and title ≈1.5–1.9s; overlay bar fade 0.25s | `pj-glide`/`pj-out` custom eases (curves not extracted); close button `ease` 0.25s | meta labels staggered | **measured** (`transitions.json`) and frames `screenshots/sequences/click-*.png` |

### Smooth scroll
Lenis with `lerp 0.12` and a 1.1× wheel multiplier is slightly snappier than defaults (verified). Lenis is **removed entirely** under `prefers-reduced-motion: reduce`: the `lenis` class was absent in the reduced run.

### Easing language (verified CSS custom properties)

| Token | Curve | Character |
|---|---|---|
| `--appear-ease` | `cubic-bezier(.11,.06,.18,1)` | slow start, long soft landing |
| `--ease-under` | `cubic-bezier(.18,.83,.27,1)` | fast out, gentle settle |
| `--ease-reveal` | `cubic-bezier(.18,.66,.18,1)` | |

Durations cluster at **0.25 / 0.45 / 0.55–0.7 / 0.9s**.

### Reduced motion (verified)
- 9 `@media (prefers-reduced-motion: reduce)` blocks remove the hover transitions.
- The cookie banner switches to a plain fade.
- Lenis is disabled.
- Case-study overlay transforms are only applied under `no-preference`.
- About 440 style mutations still ran in 5s with reduce on, mostly WebGL-driven variables. **Not verified** whether the liquid headings still animate.

### Performance techniques
- `will-change: transform` on 28 elements (the ribbon proxies and line reveals).
- A single fixed WebGL canvas shared by all effects (one context).
- WebM previews feed textures through `requestVideoFrameCallback`.
- Fonts use `display: swap` (mono) and `auto` (Typekit). The console warned "SplitText called before fonts loaded" twice.

## 6. What makes it work
1. **Brand tension:** a medieval blackletter wordmark against clean grotesk text and mono metadata. The result is memorable and still professional.
2. **Theme as rhythm:** sections switch dark/light/red as you scroll, with smooth colour interpolation, so the long page reads as chapters.
3. **Two-layer typography:** huge light-weight statements carry the voice, and tiny mono labels carry the data (dates, counts, time, status).
4. **Living details:** the clock, open-for-work status, now playing and live counts make a static portfolio feel inhabited.
5. **Craft in micro-interactions:** direction-aware fills, rolling labels, arrow swaps, consistent custom easing tokens.

## 7. Inner pages
- **`/work`:** a plain index with no WebGL ribbon. A big "Work" title and a short positioning paragraph sit on the right. Below is a 3-column grid of dark rounded tiles holding device mockups, captioned "Client · year / discipline" (1 column on mobile). A "← Back to home" link in mono.
- **`/about`:** light theme. The headline uses the name, an inline avatar and the title ("— UX/UI & Product Designer in Poznań"). Below are long-form paragraphs in two narrow columns (one column on mobile, set large, about 20px).
- **`/contact`:** dark. "● Open to new projects." / "Let's talk" / one line of guidance ("Two things about your project and a rough budget are enough to start"). A definition list holds Email, Reply ("within two working days") and Local time. The form uses underline-only fields. A **"Your brief · Draft" summary card** fills in as you type (From, Reply to, Company, Type, Budget, Timing) and shows a "Written 0%" meter with a red fill. This is the most distinctive UX idea on the site.
- **Case study (overlay):** see §3 and the click row in §5. The structure runs: title and meta table, numbered chapters with one-line statement headings and short paragraphs, large screen imagery, a "What I designed" table (Flow / Platform / Hand-offs / Brand / Motion), then a next-project teaser.

## 8. Mobile adaptation (390×844, 768×1024)
- **Nav:** no hamburger. The four lowercase links stay inline in the header at every width (they are short enough).
- **Preloader:** the same counter and bar. It is quicker on a lighter page.
- **Hero:** the blackletter wordmark is cropped larger; the statement and the mono status sit beneath it.
- **Latest Work:** still a WebGL-curved stack, one card per row with the caption below. Cards bend as they scroll.
- **Theme interpolation** between sections is kept, including mid-transition brownish frames in the captures.
- **Type:** section titles drop to about 52px through `clamp()`; body paragraphs stay about 16px.
- **Lists:**
  - Experience rows collapse to logo + company + role + years.
  - Insights rows become stacked cards with a square thumbnail on the right.
  - The Clients grid goes from 8 to 3 columns.
- **Testimonials:** red, with a "01 / 03" pager and arrow buttons.
- **Footer:** columns stack.
- **Hover-only effects:** client-cell fills are wired to `:active`/`:focus-visible` as well, so they work on tap (verified CSS). The direction-aware row fills are hover-only.

---

## 9. Forensic Update (2026-12-01 Live Walkthrough)

Additional tokens, routes, and interactive mechanics verified directly in Chromium (`1440×900` and `390×844`):

- **Exact Extended Tokens & Lab/OKLCH Progressive Enhancement:**
  - `--black: #0f0000` (`lab(.9669% 4.29 1.54)`), `--white: #f6efed`, `--red: red` (`#FF0000` / `lab(54.3% 80.8 69.9)`), `--red-3: #e5524a`, `--liquid-pink: #ffb3b3`, `--sil-color: #b80000`, hero shader stops `--wm-stop0: #45e0ea`, `--wm-stop1: #1497ac`.
  - Layout & timing helpers: `--gutter: 40px` (`20px` mobile), `--f-gap: 24px`, `--st-gap: clamp(72px, 9.5vw, 144px)`, `--atf-hero: max(83svh, calc(.8vh + 32.4vw + 64px))` (yields `747px` inside `900px` viewport so the first project card peeks cleanly at the fold), `--col-w: min(52vw, 92svh)`.
- **Header Blend Mode (`2xl8lostbsxm4.css`):** Fixed top bar at `top: 22px` using `mix-blend-mode: difference` (`@keyframes topbar-blend` scroll-timeline) so nav links invert cleanly across dark red, cream, and black chapters (`work (7)`, `services (4)`, `pricing`, `articles (6)`, `about`, `contact`).
- **Preloader Stroke-Fill Mechanics (`27hyzowjsbws7.css`):** `.f-ld__mark-fill` reveals horizontally via `clip-path: inset(0% 100% 0% 0%) -> inset(0)` synced with the `000% -> 100%` slashed-zero mono counter and bottom red bar.
- **Testimonials Carousel (`3bhf79un3idq6.css`):** Full-bleed red grained shader (`kind-words-grain-desktop.webp`), giant quotation marks, and interactive `← 01/03 →` pager swapping client quotes immediately.
- **Inner Routes Verified:**
  - **`/services`:** 4 structured offerings (`SaaS & product design`, `Web design`, `Design for agencies`, `Website & product audit`) with red-blur-to-crisp heading morph (`data-liquid-head`).
  - **`/pricing`:** `"Start small, then stay"` (`Audit` `$3,000` fixed / ~1 wk; `Project` from `$8,000` / 2–10 wks; `Monthly partner` from `$3,200/mo`), 4 numbered packages with `lekick-regular` red numerals (`01..04`: `$3,000`, `$8,000`, `$10,000`, `$15,000`), `"Agencies: $650 a day"`, monthly plans, and FAQ.
  - **`/insights`:** 6 articles on `--white: #f6efed` cream with category filters (`All`, `Pricing`, `Web design`, `Product design`) and blackletter `W` drop-cap thumbnails.
  - **`/about`:** Inline circular red-tinted portrait `.f-face` (`1.2136em`, `border-radius: 50%`) inside `"Piotr Brzeziński [avatar] — UX/UI & Product Designer in Poznań"`.
  - **`/contact`:** Project-type pills (`Product / SaaS`, `Website`, `E-commerce`, `Design system`, `App`, `Audit`, `Something else`), underline-only inputs, and sticky `YOUR BRIEF / DRAFT` receipt card whose red spray fill rises dynamically with completion (`0% -> 43% Written`).
  - **`@modal` Intercepting Route (`Mastercard Music`):** Opens a full-bleed brand-tinted `<dialog>` (`01 — Context` through `06 — Outcome`), floating `× Close` link, `pj-close-b` exit animation, and `lekick-regular` liquid headings while preserving underlying `/work` scroll state.
