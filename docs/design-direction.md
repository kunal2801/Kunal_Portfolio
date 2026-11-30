# Design direction: "Down the Stack"

Phase 2 deliverable. Inputs:

- [`resume-extract.md`](./resume-extract.md) and [`content-draft.md`](./content-draft.md) (what is true about Kunal)
- [`research/synthesis.md`](../research/synthesis.md) (patterns to adapt and things to avoid)

Anything inferred, not taken from the resume, is marked **[inferred]**.

---

## 1. Concept

### Mood words

**Precise · Layered · Calm · Load-bearing · Quietly fast**

### The idea

Kunal's real work happens _below_ the interface: controllers, ADO.NET data layers, stored procedures, indexes, a live SQL Server → PostgreSQL migration. Most portfolios show the surface. This one **takes the visitor down the stack**:

| Layer  | Name      | Content on the Home page                       | Feel                |
| ------ | --------- | ---------------------------------------------- | ------------------- |
| **L0** | Interface | who he is, the hero line                       | light, paper        |
| **L1** | Service   | selected work: modules, APIs                   | light, cooler stone |
| **L2** | Data      | the stack, the performance work, the migration | dark graphite       |
| **L3** | Core      | contact                                        | darkest             |

A single **request trace**, a thin accent line with nodes, runs through the page from top to bottom, connecting the layers like a request travelling from the UI to the database. It is the site's signature device:

- it marks layer changes
- it becomes the route-transition wipe
- it is the spine of the case-study architecture diagrams

### Why it fits Kunal

- **Discipline:** backend-leaning .NET. Layers, requests and data flow are his everyday vocabulary, so the metaphor is earned, not decorative.
- **Seniority (2+ years):** the tone is confident and specific, not grandiose. Small claims backed by real facts: one metric (−20% latency), one migration, four projects.
- **Confidentiality:** the work modules can't show screenshots. Architecture diagrams that assemble as you scroll show _how he thinks_ without exposing client UI.
- **Tone:** calm and engineered. Motion is deliberate and fast-settling, the way good infrastructure behaves: it doesn't call attention to itself.

### How it differs from the references

- **Colour carries meaning.** The light-to-dark progression is semantic (depth in the stack), not decorative chapter colours (sebg) or brand-red theming (melon).
- **No mascot, no wordmark gimmick.** The signature device is a functional line and diagram language.
- **Work presented as a "result set."** Projects are typeset rows, not a dithered device tour or a WebGL ribbon.
- **No WebGL.** Everything is SVG, CSS and GSAP, which keeps us inside the Lighthouse budget.

## 2. Design tokens

### 2.1 Color

Each layer has its own set of tokens. A section declares `data-layer="0…3"`, and its colours come from that layer. The palette is original: warm paper, cool stone, graphite and a single **"trace" orange** accent. It is neither sebg's blue nor melon's pure red.

```css
:root {
  /* L0 Interface */
  --l0-bg: #f2f1ec;
  --l0-fg: #121417;
  --l0-muted: #5b5f66;
  --l0-line: #cfcdc4;
  --l0-field: #83878d;
  --l0-accent: #b4400f;
  /* L1 Service */
  --l1-bg: #e3e5e1;
  --l1-fg: #121417;
  --l1-muted: #50555c;
  --l1-line: #c3c7c2;
  --l1-field: #7a7f85;
  --l1-accent: #a83b0c;
  /* L2 Data */
  --l2-bg: #171a1e;
  --l2-fg: #ecede8;
  --l2-muted: #9ba1a8;
  --l2-line: #2c3137;
  --l2-field: #6a7179;
  --l2-accent: #ff8a4c;
  /* L3 Core */
  --l3-bg: #0c0e10;
  --l3-fg: #ecede8;
  --l3-muted: #8e959c;
  --l3-line: #23272c;
  --l3-field: #646b73;
  --l3-accent: #ff8a4c;

  /* resolved per section via [data-layer] → --bg --fg --muted --line --field --accent */
  --focus-ring: var(--accent);
}

/* Dark theme: the same descent, as a strict lightest → darkest graphite ramp.
   Applied under prefers-color-scheme: dark (unless data-theme="light") and under [data-theme="dark"]. */
:root[data-theme='dark'] {
  --l0-bg: #1e2125;
  --l1-bg: #171a1d;
  --l2-bg: #111316;
  --l3-bg: #0b0c0e;
  --l0-fg: #ecede8;
  --l1-fg: #ecede8; /* L2/L3 fg unchanged */
  --l0-muted: #a3a9b0;
  --l1-muted: #a3a9b0;
  --l2-muted: #a3a9b0;
  --l3-muted: #a3a9b0;
  --l0-line: #2f3338;
  --l1-line: #2a2e33;
  --l2-line: #24282d;
  --l3-line: #1e2125;
  --l0-field: #70777e;
  --l1-field: #70777e;
  --l2-field: #70777e;
  --l3-field: #70777e;
  --l0-accent: #ff8a4c;
  --l1-accent: #ff8a4c;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    /* same values as above */
  }
}
```

**WCAG check** (computed with `research/scripts/contrast.mjs`):

| Layer                   | fg       | muted   | accent text | field border (UI, needs 3:1) |
| ----------------------- | -------- | ------- | ----------- | ---------------------------- |
| L0 light                | 16.31 ✅ | 5.67 ✅ | 5.04 ✅     | 3.19 ✅                      |
| L1 light                | 14.55 ✅ | 5.93 ✅ | 5.02 ✅     | 3.18 ✅                      |
| L2 dark                 | 14.83 ✅ | 6.70 ✅ | 7.47 ✅     | 3.53 ✅                      |
| L3 dark                 | 16.43 ✅ | 6.38 ✅ | 8.28 ✅     | 3.58 ✅                      |
| Dark-theme L0 `#1E2125` | 13.73 ✅ | 6.82 ✅ | 6.92 ✅     | 3.56 ✅                      |
| Dark-theme L1 `#171A1D` | 14.85 ✅ | 7.37 ✅ | 7.48 ✅     | 3.85 ✅                      |
| Dark-theme L2 `#111316` | 15.81 ✅ | 7.85 ✅ | 7.97 ✅     | 4.10 ✅                      |
| Dark-theme L3 `#0B0C0E` | 16.63 ✅ | 8.26 ✅ | 8.38 ✅     | 4.31 ✅                      |

**Buttons:** white on `#B4400F` is 5.71 ✅; `#0C0E10` on `#FF8A4C` is 8.28 ✅.

`--line` hairlines (≈1.3:1) are **decorative only**. They are never the only indicator of a control or state.

**Theme toggle:** follows the system setting by default, with an optional manual toggle in the footer (`data-theme` on `<html>`, stored in `localStorage`).

### 2.2 Typography

| Role           | Font                                                          | Source                                   | Why                                                                                                                                                |
| -------------- | ------------------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Display + text | **Instrument Sans** (variable: `wght` 400–700, `wdth` 75–100) | Google Fonts via `next/font` (free, OFL) | Neutral, precise grotesk. The **width axis** lets display lines run slightly condensed (`wdth 88`), a distinct texture neither reference uses.     |
| Data / labels  | **IBM Plex Mono** (400, 500)                                  | Google Fonts via `next/font` (free, OFL) | Engineering heritage. Used **only for factual data**: dates, stack, metrics, layer labels. Uppercase with tracking, unlike melon's lowercase mono. |

**Fluid scale.** Linear from 360px to 1600px viewport, capped at both ends:

| Token       | Range      | CSS                                             | Line-height | Tracking                  | Use                              |
| ----------- | ---------- | ----------------------------------------------- | ----------- | ------------------------- | -------------------------------- |
| `--step--1` | 12 → 13px  | `clamp(.75rem, .7319rem + .0806vw, .8125rem)`   | 1.4         | +0.06em, UPPERCASE (mono) | labels, meta                     |
| `--step-0`  | 16 → 18px  | `clamp(1rem, .9637rem + .1613vw, 1.125rem)`     | 1.55        | 0                         | body                             |
| `--step-1`  | 19 → 24px  | `clamp(1.1875rem, 1.0968rem + .4032vw, 1.5rem)` | 1.4         | −0.005em                  | lead, bio                        |
| `--step-2`  | 22 → 32px  | `clamp(1.375rem, 1.1936rem + .8065vw, 2rem)`    | 1.2         | −0.015em                  | H3, row titles                   |
| `--step-3`  | 30 → 56px  | `clamp(1.875rem, 1.4032rem + 2.0968vw, 3.5rem)` | 1.05        | −0.025em                  | H2                               |
| `--step-4`  | 36 → 80px  | `clamp(2.25rem, 1.4516rem + 3.5484vw, 5rem)`    | 1.0         | −0.03em, `wdth 88`        | hero line, statements            |
| `--step-5`  | 44 → 136px | `clamp(2.75rem, 1.0806rem + 7.4194vw, 8.5rem)`  | 0.92        | −0.04em, `wdth 85`        | single big numbers ("−20%"), 404 |

**Weights:**

- 500 for display
- 400 for body
- 600 for inline emphasis
- Plex Mono 500 for labels

**Rules:** maximum line length is 68ch for body. Use `text-wrap: balance` on headings and `pretty` on paragraphs. Use sentence case for all prose; uppercase is reserved for mono labels.

### 2.3 Spacing, grid, radii, borders

**Spacing scale** (4px base):

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 48px;
--space-8: 64px;
--space-9: 96px;
--space-10: 128px;
--space-11: 192px;
--section-y: clamp(5rem, 14svh, 10rem); /* vertical padding per section */
```

**Grid:**

| Breakpoint | Columns | Margin                   | Gutter                     |
| ---------- | ------- | ------------------------ | -------------------------- |
| ≥ 1024px   | 12      | `clamp(24px, 4vw, 64px)` | `clamp(16px, 1.6vw, 28px)` |
| 640–1023px | 8       | 32px                     | 20px                       |
| < 640px    | 4       | 16px                     | 16px                       |

- **Page max width 1680px**, centred above that. At 2560px the page sits in a calm field of `--bg` instead of stretching lines to 2000px+.
- The trace runs in a **dedicated left rail**: column 1 on desktop, a 16px inset on mobile. Content starts at column 2 or 3.

**Radii:**

- `--radius-xs: 2px` (tags)
- `--radius-sm: 6px` (images, cards, buttons)
- `--radius-pill` for the status dot only

There are no pill buttons, because those are sebg's signature.

**Borders:**

- `1px solid var(--line)` for structure
- `1px solid var(--field)` for inputs
- focus ring: `2px solid var(--focus-ring)` with `outline-offset: 3px`

**Elevation:** none. Depth comes from layers and lines, not shadows.

### 2.4 Motion tokens

```css
--dur-instant: 120ms; /* state flips, colour */
--dur-micro: 220ms; /* hover, focus, small UI */
--dur-base: 450ms; /* fades, row lines, wipes */
--dur-reveal: 700ms; /* masked line reveals, diagram node entry */
--dur-route: 900ms; /* full route transition (exit 350 + enter 550) */
--dur-intro: 1600ms; /* preloader total, hard cap; MASTER_PROMPT allows ≤2.5s */

--ease-out: cubic-bezier(0.22, 1, 0.36, 1); /* GSAP ≈ power4.out: reveals, entries */
--ease-micro: cubic-bezier(0.33, 1, 0.68, 1); /* GSAP ≈ power2.out: hovers */
--ease-inout: cubic-bezier(0.76, 0, 0.24, 1); /* GSAP ≈ power3.inOut: wipes, spatial moves */
/* scrubbed timelines use ease: "none"; smoothing comes from Lenis */

--stagger-line: 60ms; /* masked text lines */
--stagger-row: 80ms; /* work rows, timeline nodes */
--stagger-tag: 25ms; /* skill tags */

--shift-sm: 3px; /* hover lift / arrow nudge */
--shift-md: 16px; /* fade-up distance */
```

**Lenis:**

- `lerp: 0.1`, `wheelMultiplier: 1`, `smoothWheel: true`, `syncTouch: false` (native touch)
- driven by the GSAP ticker so ScrollTrigger stays in sync
- **not initialised** under `prefers-reduced-motion: reduce`

**Rules:**

- Animate only transform, opacity, clip-path, `stroke-dashoffset` and colour.
- No values outside these tokens.
- No easing outside the three curves.

## 3. Sitemap

| Route          | Purpose                                                                               | Layer usage                                   |
| -------------- | ------------------------------------------------------------------------------------- | --------------------------------------------- |
| `/`            | Home: hero → selected work → about teaser → the stack → contact                       | L0 → L1 → L2 → L3                             |
| `/work`        | Work index: all 4 projects as a result-set table, filterable (All / Work / Personal)  | L1                                            |
| `/work/[slug]` | Project case study (template)                                                         | header L0; diagram chapters L2; links/next L1 |
| `/about`       | Bio, experience timeline (trace), skills by layer, education, certification, training | L0 → L2                                       |
| `/contact`     | Form (Resend), mailto fallback, links, local time                                     | L3                                            |
| `/not-found`   | 404 ("Route not found"), the trace ending in an open node, back link                  | L2                                            |

**Slugs:**

- `lis-platform-modules`
- `query-performance-postgres-migration`
- `dotnet-web-api`
- `chat-room-app`

**Not added:** a blog, a uses page or a résumé page. Nothing in the resume supports them yet. A sanitized résumé download can be added to `/about` if approved.

## 4. Wireframes

### 4.1 Home: desktop (1440)

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ KUNAL                                               Work   About   Contact   ◐   │ header: sticky, transparent → --bg
│                                                                                  │
│ ●─ L0 / INTERFACE                                                                │ trace node + mono layer label
│ │                                                                                │
│ │    I build the APIs and data layers                                            │ --step-4, 2–3 lines, masked line reveal
│ │    that keep products fast.                                                    │
│ │                                                                                │
│ │    .NET DEVELOPER · GLOBAL CHECKS AI        GURUGRAM 17:42 IST                 │ mono meta row
│ │    Email ↗   GitHub ↗   LinkedIn ↗          ● OPEN TO — TODO(confirm)          │
│ │                                                                                │
├─●─ L1 / SERVICE ─────────────────────────────────────────────────────────────────┤ layer boundary: bg interpolates
│ │    Selected work                                              View all (4) →   │
│ │    ┌────┬──────────────────────────────────┬────────────────────────┬──────┐   │ result-set table
│ │    │ 01 │ LIS platform modules             │ ASP.NET CORE · ADO.NET │ 2024–│   │ row = link; hover → preview
│ │    │ 02 │ Query performance & PG migration │ SQL SERVER · POSTGRES  │ 2024–│   │
│ │    │ 03 │ .NET Web API (CRUD)              │ EF CORE · JWT · SWAG.  │ TODO │   │
│ │    │ 04 │ Chat Room Web App                │ REACT · FIREBASE       │ TODO │   │
│ │    └────┴──────────────────────────────────┴────────────────────────┴──────┘   │
│ │                                                                                │
│ │    About                                   I'm Kunal, a .NET Core developer …  │ about teaser: label left, blurb right
│ │                                            More about me →                     │
├─●─ L2 / DATA ────────────────────────────────────────────────────────────────────┤ dark
│ │    The stack                                                                   │
│ │    ┌ FRONTEND ── React · Next.js · JavaScript · HTML/CSS · SCSS ─────────────┐ │ skills drawn as stacked layers
│ │    ├ BACKEND ─── C# · ASP.NET Core MVC · Web API · ADO.NET · EF Core · LINQ ─┤ │ (top = closest to user)
│ │    ├ DATA ────── SQL Server · PostgreSQL · MySQL · Stored procs · Indexing ──┤ │
│ │    └ DELIVERY ── Git · GitHub Actions · Docker · Jira · Agile/Scrum ─────────┘ │
│ │                                                                                │
│ │          −20%            data-retrieval latency, from tuning procedures        │ one big metric (--step-5)
│ │                          and indexes on SQL Server.                            │
├─●─ L3 / CORE ────────────────────────────────────────────────────────────────────┤ darkest
│      Let's build something reliable.  [inferred copy]                            │
│      work.kunal.s@gmail.com ↗                                     [ Contact → ]  │
│ ─────────────────────────────────────────────────────────────────────────────────│
│ © 2026 KUNAL      GITHUB  LINKEDIN       ◐ THEME          BUILT WITH NEXT.JS     │ footer (mono)
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Home: mobile (390)

```
┌──────────────────────────────┐
│ KUNAL                  Menu  │  3 links collapse into a sheet below 640px
│ ●─ L0 / INTERFACE            │
│ │ I build the APIs           │
│ │ and data layers            │  --step-4 ≈ 38px
│ │ that keep products         │
│ │ fast.                      │
│ │ .NET DEVELOPER             │
│ │ GURUGRAM 17:42 IST         │
│ │ Email ↗ GitHub ↗ In ↗      │
├─●─ L1 / SERVICE ─────────────┤
│ │ Selected work              │
│ │ 01  LIS platform modules   │  rows become 2-line cards:
│ │     ASP.NET CORE · ADO.NET │  title, then mono stack line
│ │ ─────────────────────────  │  (inline thumbnail, no hover)
│ │ 02  Query performance …    │
│ │ …                          │
├─●─ L2 / DATA ────────────────┤
│ │ The stack                  │
│ │ FRONTEND                   │  stacked bands, tags wrap
│ │ React · Next.js · …        │
│ │ −20%                       │
├─●─ L3 / CORE ────────────────┤
│   Let's build something…     │
│   [ Contact → ]              │
└──────────────────────────────┘
```

### 4.3 Project detail: desktop

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ ← All work                                                         02 / 04       │
│ ●─ CASE STUDY                                                                    │
│ │  Query performance &                                                           │ --step-4
│ │  the PostgreSQL migration                                                      │
│ │  ROLE  Software Developer   STACK  SQL Server · ADO.NET · PostgreSQL           │ mono meta row
│ │  YEAR  2024–present         LINKS  internal (no public link)                   │
├─●──────────────────────────────────────────────────────────────────────────────── ┤ L2
│ │ ┌───────── sticky diagram (5 cols) ─────────┐   01 Overview                    │ right column scrolls:
│ │ │  [Client] → [Controller] → [ADO.NET]      │      …                           │ each chapter activates
│ │ │                   ↓                       │   02 Problem                     │ diagram nodes
│ │ │          [Stored procedure] → [Index]     │      TODO(confirm)               │
│ │ │                   ↓                       │   03 My role                     │
│ │ │       [SQL Server] ⇢ [PostgreSQL]         │   04 Key decisions               │
│ │ └───────────────────────────────────────────┘   05 Outcome  −20% latency       │
├─●──────────────────────────────────────────────────────────────────────────────── ┤ L1
│ │  Next project →   .NET Web API (CRUD)                                          │
└──────────────────────────────────────────────────────────────────────────────────┘
```

On mobile the diagram renders **inline before each chapter**, showing that step's state. There is no pinning.

Personal projects (03, 04) swap the diagram for screenshots or code excerpts when assets exist. Until then the diagram shows their architecture: Client → API → EF Core → SQL Server, or React → Firebase.

### 4.4 About: desktop

```
│ ●─ ABOUT                                                                        │
│ │  Kunal                                    bio (--step-1, 2–3 paragraphs)      │
│ │  .NET developer, Gurugram                                                     │
├─●─ EXPERIENCE ──────────────────────────────────────────────────────────────────┤
│ │  ● FEB 2024 — PRESENT   Software Developer · Global Checks AI (BLYD Group)     │ trace timeline
│ │  │                      5 bullets (resume wording, tightened)                  │
│ │  ● AUG 2019 — JUL 2023  B.Tech CSE · Dronacharya College of Engineering        │
├─●─ STACK (same layered bands as home, full list) ───────────────────────────────┤
│ ├─●─ CERTIFICATION & TRAINING ──────────────────────────────────────────────────┤
│ │  Microsoft Certified: Azure AI Fundamentals                                   │
│ │  J.P. Morgan SE Job Simulation (Forage) · Internshala ReactJS · freeCodeCamp  │
```

### 4.5 Contact: desktop (L3)

```
│ ●─ CONTACT                                                                      │
│ │  Have a backend problem worth solving?  [inferred copy]                        │
│ │  ┌ NAME ───────────────┐ ┌ EMAIL ──────────────┐                               │ underline fields (--field border)
│ │  ┌ MESSAGE ─────────────────────────────────────┐                              │
│ │  [ Send message → ]        or email work.kunal.s@gmail.com                     │ mailto fallback always visible
│ │                                                                                │
│ │  GURUGRAM · IST (UTC+5:30)   GITHUB ↗   LINKEDIN ↗                              │
│ │  Status: sending… → 200 Sent ✓ / error with retry + mailto                      │ aria-live region
```

## 5. Signature interactions (6)

| #   | Name                                  | Trigger                                    | Behaviour                                                                                                                                                                                                                                                                                                   | Touch fallback                                                                      | Reduced-motion fallback                                                                                      |
| --- | ------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1   | **The trace**                         | scroll                                     | An SVG line in the left rail draws downward (`stroke-dashoffset`, scrubbed) as you scroll. Each layer **node** fills with `--accent` when its section heading crosses 60% of the viewport, and its mono label (L0 / INTERFACE…) slides in 8px.                                                              | Same, simplified: the line lives in a 16px inset; nodes act as horizontal dividers. | Rendered **fully drawn and static**; nodes filled.                                                           |
| 2   | **Descending layers**                 | scroll                                     | Each section's colours come statically from `[data-layer]`, so it works without JS. With JS, a ScrollTrigger tweens the document-level `--bg/--fg/--accent` from layer N to N+1 across the boundary (top 70% → top 30%), so the page _darkens as you go deeper_. The direction is always one way (L0 → L3). | Same (cheap, colour only).                                                          | No interpolation: hard section colours.                                                                      |
| 3   | **Assembling diagram** (case studies) | scroll (pinned on desktop ≥1024)           | A sticky SVG diagram. As each chapter enters, its nodes fade and scale in (`--dur-reveal`, `--ease-out`), their connectors draw, and a **request dot** travels the active path once (`--dur-base` per hop). On the performance study the final step counts `0 → −20%` once.                                 | No pinning: a static diagram per chapter showing that step's state.                 | Full diagram shown; the active step is highlighted by colour only; no dot or count.                          |
| 4   | **Result-set reveal** (text and rows) | enter viewport (once)                      | Headings: lines rise from masks (`--dur-reveal`, `--stagger-line`). Work rows: the rule draws (`scaleX`), then cells rise (`--stagger-row`). SplitText keeps the full text in `aria-label` and marks split spans `aria-hidden`.                                                                             | Same.                                                                               | Opacity fade 220ms, or none. Content is never hidden if JS fails (the `.js` class gates the initial states). |
| 5   | **Trace wipe** (route transition)     | internal link click                        | Exit: the current content fades and shifts −16px (350ms) while a 2px accent line sweeps the viewport left → right (`--ease-inout`). Enter: the new page's trace node and title lines reveal (550ms). Focus moves to the new `<h1>`; the route is announced.                                                 | Same.                                                                               | Instant route change, or a 150ms crossfade.                                                                  |
| 6   | **Row preview**                       | hover / focus on a work row (fine pointer) | A small framed preview (diagram thumbnail or screenshot, 4:3, 6px radius) follows the pointer with lerp 0.15 and is clamped inside the table. The row's arrow nudges `--shift-sm` and its index turns `--accent`. Keyboard focus shows the preview docked at row end.                                       | No follower: a static thumbnail in the row card.                                    | Preview appears docked with no follow motion.                                                                |

**Preloader** (spec item, not a signature):

- **First visit only** (`sessionStorage`), ≤1.6s.
- The trace line draws across the screen once while "KUNAL · .NET DEVELOPER" fades in mono, then the line drops into the left rail and becomes the page trace.
- An inline script adds it only when the flag is absent, so there is no flash and content stays visible without JS.
- Skipped entirely under reduced motion.

**Custom cursor:**

- **No global cursor replacement.** Neither reference uses one, and it costs accessibility.
- The `<Cursor>` primitive from MASTER_PROMPT §6.2 becomes the **row-preview follower** (#6), fine pointer only.
- _Deviation from MASTER_PROMPT; please confirm._

**Magnetic:**

- Applied only to the primary CTA ("Contact →") and the theme toggle.
- Maximum pull is 6px with `--ease-micro`; fine pointer only.

**Marquee:** not used. It doesn't serve the concept. The `<Marquee>` primitive is skipped unless you want one.

## 6. Stack decision

The default stack is kept. Choices within it:

| Area              | Choice                                                                                                                                                                    | Reason                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework         | **Next.js (App Router) + TypeScript strict**, all pages statically generated; Vercel                                                                                      | Default; SSG gives the best Lighthouse odds.                                                                                                  |
| Styling           | **Tailwind CSS v4** with tokens as CSS variables (`@theme` maps to the vars above)                                                                                        | Default; layer tokens switch through `[data-layer]`.                                                                                          |
| Animation         | **GSAP** + `@gsap/react` (`useGSAP`), **ScrollTrigger**, **SplitText**                                                                                                    | Default. GSAP and all its plugins, including SplitText, are free since 2025, so no licensing issue. Loaded client-side only; split per route. |
| Scroll            | **Lenis**, synced to the GSAP ticker                                                                                                                                      | Default; off for reduced motion and on touch.                                                                                                 |
| WebGL             | **None**                                                                                                                                                                  | Not earned. The concept is lines and diagrams: SVG is sharper, accessible and about 0kb extra. Protects the mobile Performance ≥ 90 target.   |
| Route transitions | Custom `TransitionLink` + `app/template.tsx` with GSAP                                                                                                                    | Works in all browsers today. View Transitions API (`experimental.viewTransition`) is a progressive enhancement later, not a dependency.       |
| Content           | Typed TS data in `src/data/*.ts` (profile, projects with case-study sections, experience, skills)                                                                         | Four projects don't justify MDX. Types keep `TODO(confirm)` fields explicit.                                                                  |
| Fonts             | `next/font/google`: Instrument Sans (variable, `wdth` axis) + IBM Plex Mono 400/500                                                                                       | Free, self-hosted at build, no layout shift.                                                                                                  |
| Contact           | **Route handler + Resend**, zod validation, honeypot, simple rate limit; `mailto:` fallback always visible. `.env.local` holds `RESEND_API_KEY`; `.env.example` committed | A backend developer's site should have a real, validated endpoint. Formspree remains the zero-config alternative if you prefer no API key.    |
| OG images         | `next/og` (`ImageResponse`) per page, built from tokens                                                                                                                   | Consistent cards without manual design.                                                                                                       |
| Quality           | ESLint + Prettier; Playwright + axe in Phase 4 (reusing `research/` tooling)                                                                                              | Matches the quality bar.                                                                                                                      |

**Dependencies beyond the default:** `zod` (~13kb, server only) and `resend` (server only). Nothing ships extra to the client.

## 7. Content decisions used by this direction

| Item                                      | Value                                                                  | Status                                                 |
| ----------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------ |
| Hero line                                 | "I build the APIs and data layers that keep products fast." (option A) | **[inferred]** framing of the 20% fact                 |
| Name                                      | "Kunal"                                                                | `TODO(confirm)` full name                              |
| Title                                     | ".NET Developer" (hero), "Software Developer" (timeline)               | `TODO(confirm)`                                        |
| Location                                  | "Gurugram, India", shown with live IST time                            | `TODO(confirm)`                                        |
| Links                                     | email, GitHub, LinkedIn                                                | `TODO(confirm)`                                        |
| "Open to"                                 | placeholder                                                            | `TODO(confirm)`                                        |
| Contact CTA and contact-page heading copy | —                                                                      | **[inferred]**; written fresh, not from the references |

## 8. Originality guardrails

| Ours                                                                 | sebg                            | melon                                       |
| -------------------------------------------------------------------- | ------------------------------- | ------------------------------------------- |
| Semantic light → dark descent (L0–L3)                                | per-project chapter colours     | dark/light/red theme flips                  |
| Request-trace line and diagrams                                      | dithered mascot                 | blackletter wordmark + liquid               |
| Work as a typeset result-set table with hover preview                | device-mockup tour + 3/2 grid   | WebGL bending ribbon                        |
| Horizontal trace-wipe route transition                               | circle flood + cover morph      | overlay sheet over scaled page              |
| Instrument Sans (condensed `wdth`) + IBM Plex Mono, uppercase labels | Funnel Display + Space Grotesk  | early-sans + lekick + Geist Mono, lowercase |
| Orange trace accent on paper/graphite                                | `#2261e9` blue on paper         | `#ff0000` red on `#0f0000`                  |
| Square-ish 6px buttons                                               | pill buttons with dither shadow | rolling labels + arrow swaps                |
| No WebGL                                                             | Three.js avatar + dither        | OGL/Three liquid + ribbon                   |
