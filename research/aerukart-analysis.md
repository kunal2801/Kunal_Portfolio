# aerukart.com: Forensic Design & Interaction Analysis

Observed in Chromium (`1440×900` desktop and `390×844` mobile) on 2026-12-01. All tokens and measurements come from live DOM inspection, computed styles, and loaded stylesheets (`1yzli1wfeltj_.css`, `2tl6agn_fcprd.css`, `03nyx-9f0swno.css`).

---

## 1. Concept & First Impression

A dark, precision-lit digital craft studio portfolio for **Doomin (aka Aeruk)**. Rather than a SaaS split hero, it opens into a deep black/cobalt blueprint field (`#000` with `#0c477f` → `#17c1fe` atmospheric glow and subtle animated grain) with centered typographic alias contrast and a **`500vh` scroll-pinned 4-beat emblem story** inside the first viewport.

---

## 2. Design Tokens (Verified)

### Color System
| Token | Value | Role |
|---|---|---|
| `--bg` | `#000` | Primary ground across Home, Work, About, Contact |
| `--white` | `#f5f5f2` | Primary ink (warm off-white, not pure `#fff`) |
| `--muted` | `#afb1b6` | Secondary copy and metadata |
| `--blue` | `#0c477f` | Deep blueprint / volumetric mid-stop |
| `--cyan` | `#17c1fe` | Primary accent, selection highlight, focus & glow peak |
| `--glow-ramp` | `var(--cyan) 0%, var(--blue) 50%, #000 100%` | Volumetric backdrop gradient |
| `--line` | `#ffffff0b` | Subtle 12-column vertical structural grid hairlines |
| `--transition-surface` | `#080d14` | Route transition backdrop |
| `::selection` | `#17c1fe` bg / `#000` text | Branded text selection |

### Typography
| Role | Family / Treatment | Notes |
|---|---|---|
| **Sans display & UI** | `Satoshi` (`Regular`, `Medium`, `Bold` `.woff2` preloaded) | Clean geometric grotesk |
| **Italic contrast (`em`)** | `Cormorant Garamond` (`400 italic`) | Paired inline inside `<h1>` / headings (`"I'm Doomin, aka *Aeruk.*"`) at `1.25em`, `letter-spacing: -0.025em` |

### Grid & Spacing Architecture
- `--grid-columns: 12`, `--content-columns: 10`
- `--margin: clamp(24px, 3.3333vw, 80px)`, `--gutter: 24px`
- `--grid-track: calc((100% - 2 * var(--margin)) / 12)`
- `--content-inset: calc(var(--margin) + var(--grid-track))` (content starts cleanly 1 track inward from outer margin)
- `--header-height: 100px`, `--button-height: 40px`
- Subtle persistent 12-column vertical lines (`--line: #ffffff0b`) + animated `256px` grain tile (`background-grain.webp` at `opacity: 0.02`, `400%×400%` shifted via `@keyframes background-grain-shift`).

---

## 3. Navigation & Chrome

- **Header (`100px` high):**
  - Left: Aeruk monogram/wordmark.
  - Center: Bordered pill/capsule navigation (`WORK`, `ABOUT`, `APPROACH`, `CONTACT`).
  - Right: Electric-blue `"Start a project"` CTA (`40px` height) with `RollText` + sweep hover.
- **Mobile (`390×844`):**
  - Center nav collapses into a compact bordered menu trigger with a 4-square grid icon (`.menu-toggle`).
  - Opening the menu reveals a full-height bordered grid drawer (`327.2px × 760px` inset `24px`, `y = 84px`) while hiding `.AwwwardsBadge` (`html.mobile-menu-open`).
- **Footer (`932.94px` tall):**
  - Editorial closing statement (`"Tell me about your project..."`) reveal, `© 2026 Aeruk`, and `RollText` social links.

---

## 4. Hero & Scroll Choreography

1. **No Blocking Preloader:** Renders immediately on `domcontentloaded`; bottom marquee is already running at `t = 0`.
2. **`500vh` Scroll-Pinned Narrative Hero (`4500px` desktop, `3882.4px` mobile):**
   - Pinned viewport remains locked at `900px` while vertical scroll scrubs a central 3D/layered Aeruk emblem through 4 story beats:
     - `0%` (`y = 0`): `"I'm Doomin, aka Aeruk."` (`opacity: 1, scale(1), blur(0)`) with `"It starts with curiosity."`
     - `25%` (`y = 1125`): `.hero-copy` smoothly recedes (`opacity: 0.960`, `translate3d(0, -3.96px, 0) scale(0.996)`, `blur(0.24px)`).
     - `50%–75%` (`y = 2250..3375`): Central emblem morphs/rotates across `"A point of view."` → `"Made for people."`
     - `95%–100%` (`y = 4275`): Beats conclude with `"Ideas into experiences."` and release cleanly into Selected Work.
3. **Hero Bottom Anchor:** Full-width horizontal client logo marquee (`.clients`, `1107.35px × 64px` at `y = 804`) pinned directly inside the bottom edge of the Hero viewport (`C-ESIUM`, `EGO`, `JOBBRR`, `PHOQ.TV`, `AS Cannes`, `Govot`, `Annaïs Paris`) sized via `--client-ratio`.

---

## 5. Every Micro-Interaction & Animation

| Trigger | Element | Mechanism & Verified Values |
|---|---|---|
| **Load** | `.hero-line > span[data-hero-line]` | Rising masked line reveal (`translateY` inside overflow mask) |
| **Ambient** | Film grain overlay | `background-grain.webp` (`256px` tile, `0.02` opacity) via `@keyframes background-grain-shift` |
| **Scroll (scrub)** | Hero `.hero-copy` + 3D emblem | `500vh` sticky/pinned scroll stage scrubbing translate3d, scale, blur, rotation, and beat captions |
| **Scroll (enter)** | `.project-card[data-reveal]` | `clip-path: inset(12% 0px)` + `translateY(32px)` animating open into full frame |
| **Hover (fine pointer, ≥801px)** | `.RollText` nav & CTA labels | Each letter renders duplicate `::after { content: attr(data-letter); top: calc(100% + .3em) }`; translates `translateY(calc(-100% - .3em))` over `0.52s cubic-bezier(.22,.61,.36,1)` with `calc(index * 18ms)` stagger (`--roll-delay`) + blue fill sweep on CTAs |
| **Hover** | `.project-card` / `.curved-image` | Interactive video/media preview (`webVideo.mp4` / `mobileVideo.mp4`) and subtle zoom/lift |
| **Click** | **Approach (`01` / `02` / `03`) tabs** | Instant active indicator switch swapping discipline copy (`01 UX/UI`, `02 3D & Motion`, `03 Creative Dev`) |
| **Click (Route)** | Nav / project cards | Lenis (`scroll-padding-top: 110px`) + Next.js App Router transition over `--transition-surface: #080d14` |

---

## 6. Page Sections & Inner Routes

- **Home Sequence:** Pinned 4-Beat Hero + Bottom Client Marquee → Selected Work (`Bandy` `885.88×570.30px` featured video cards) → Behind Aeruk (editorial bio) → My Approach (`01/02/03` interactive tabs) → Testimonials & Awards → Footer (`Tell me about your project...`).
- **`/work`:** `"A selection of my work."` with discipline filter pills (`3D Design`, `Art Direction`, `Motion Design`, `UX/UI Design`) over 13+ project cards.
- **`/work/bandy`:** Case study with title (`64px` h1), metadata (`App concept · Figma prototype`), discipline tags, narrative media, and next-project card (`Junita`).
- **`/about`:** `"Hi, I'm Aeruk."` (`125.6px` display) + `"Along the way"` chronological timeline (`2013 Cannes` → `2019–2022 CIV` → `2022–2025 Ynov`).
- **`/approach`:** `"Working with me."` + numbered deliverables (`01 / UX/UI design`, etc.) and workflow checklist.
- **`/contact`:** `"Let's make something together."` + 9 structured brief inputs.
