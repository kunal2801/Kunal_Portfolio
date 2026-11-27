# Synthesis: sebg.ch × melon.studio → Kunal's portfolio

Sources: [`sebg-analysis.md`](./sebg-analysis.md) and [`melon-analysis.md`](./melon-analysis.md), and the raw captures behind them.

**Confidence labels:**
- **verified**: from computed styles, CSS rules or shipped JS
- **measured**: timed from recorded inline-style mutations
- **estimated**: judged from screenshots

## 1. What both sites share

| # | Principle | sebg | melon |
|---|---|---|---|
| 1 | **One strong signature device carries the identity.** Everything else stays quiet | dithered avatar narrator | blackletter wordmark + red liquid |
| 2 | **Same motion stack:** GSAP + ScrollTrigger + SplitText, smoothed by Lenis (~0.1 lerp). No paid-only plugins visible beyond SplitText (now free) | ✓ (Lenis defaults) | ✓ (`lerp .12`, `wheelMultiplier 1.1`) |
| 3 | **Masked text reveals:** words, lines or chars rise from `translateY(100%+)` inside overflow masks | words/chars, expo/power2.out | lines, power2.out |
| 4 | **Full-bleed 12-column grid with fluid margins** and `clamp()` type. No centred max-width container | col ≈ 94.8px, gutter 20px at 1440; the grid lines are drawn on the page | 24px gap, 40px margins |
| 5 | **Extreme type-scale contrast:** a ~100–140px display line next to 12–15px labels. Tight negative tracking (−0.03 to −0.055em). Sentence/lower case only | ✓ | ✓ (plus a mono label layer) |
| 6 | **Sections as chapters, signalled by colour** | per-project chapter backgrounds | body theme interpolates dark ↔ light ↔ red |
| 7 | **Context-preserving page transitions:** you never "leave" the site | View-Transition cover morph + circle flood | overlay sheet over a scaled-back home page |
| 8 | **Concise case studies:** meta row (year/role/stack or role/client/year/services), one-line statement headings, then evidence screens, then a next-project teaser | ✓ | ✓ |
| 9 | **Hover is micro, scroll is macro.** Hover effects are small and physical, gated by `(hover: hover)` | 2px lift, 1.04 zoom | arrow nudges, underline draws, fills |
| 10 | **Human, live details** | avatar talks, reacts to time of day | clock, "open to new projects", now playing |
| 11 | **No custom cursor** on either site | ✓ | ✓ |
| 12 | **Mobile keeps the experience, simplified.** Neither uses a hamburger: there is no nav on sebg, and melon's four short links fit | ✓ | ✓ |

## 2. What each does uniquely well

**sebg.ch**
- **Narrative work presentation.** Projects are *explained* in first-person bubbles while scrubbed device screens show the evidence. That turns a portfolio into a guided demo.
- **A single coherent art direction (1-bit dither)** applied to the avatar, image loading, shadows and edges.
- **Sticky stage plus scroll-scrubbed content inside it.** Screens scroll inside device frames and the phone flips to swap views.
- **Developer credibility through craft details:** RTL note, Storybook mention, console API, view-transition morphs, svh-based rhythm, visible column grid.

**melon.studio**
- **Theme interpolation as pacing.** Colour changes give a long single page a rhythm without hard section breaks.
- **Two-layer typography:** light-weight grotesk for voice, mono for data.
- **Interaction polish:** direction-aware fills, rolling labels, arrow swaps, a consistent easing token set (`--appear-ease`, `--ease-under`).
- **The contact page as a product:** a live "brief" summary that fills in as you type, plus reply-time and local-time expectations.
- **Reduced motion is handled most thoroughly:** Lenis is removed and transitions are nulled per component.

## 3. Motion language summary

| Tier | Duration | Easing (observed) | Used for |
|---|---|---|---|
| **Micro** | 150–350ms | `cubic-bezier(.4,0,.2,1)`; back-out `(.34,1.56,.64,1)` for playful lifts | colour/underline changes, button lift, arrow nudge |
| **Standard** | 450–750ms | expo-out-like `(.16,1,.3,1)` and `(.18,.83,.27,1)`; power2/power3.out in GSAP | text reveals (per line/word), image zoom on hover, clip-path reveals, theme crossfade |
| **Hero / route** | 900ms–1.5s | in-out for spatial moves: `(.65,0,.35,1)`, `(.87,0,.13,1)`; expo.out for type | page-transition morph/flood, overlay sheet, intro sequence |
| **Scrubbed** | tied to scroll | `ease: none` + Lenis smoothing | word highlight in paragraphs, device-screen scroll, crossfades |

- **Staggers:** lines 47–80ms (desktop) and 40–60ms (phone); words ~100–120ms (scrubbed); list rows 50–95ms; chars ~30ms (triggered).
- **Smooth scroll:** Lenis `lerp` 0.1–0.12, wheel multiplier 1–1.1, native touch. It feels light, not floaty: about 70% of a wheel tick lands within 100ms.
- **Reduced motion:** best practice is melon's (disable Lenis, null transitions). sebg zeroes durations but still scrubs.

## 4. Patterns to adapt (11), each made original

Each pattern is tuned to Kunal's positioning: a .NET developer whose strongest stories are the **data layer, APIs and performance**.

| # | Pattern (principle) | How to make it Kunal's own |
|---|---|---|
| 1 | **Signature device** carrying the identity | Not a mascot and not a wordmark. Use a **"request trace" motif**: a thin line with small nodes (UI → API → Data) that recurs as section dividers, the page-transition path and the case-study diagram spine. It comes directly from his work (requests flowing through controllers into stored procedures). |
| 2 | **Masked text reveals** | Lines rise in masks, but staggered like rows arriving from a query: short, even gaps and a slight left-to-right offset. Use one reveal style site-wide, from our own motion tokens. |
| 3 | **Sections as chapters, by colour** | **Scroll *down* the stack.** The home page starts light ("interface") and deepens through the API layer to a dark "data" layer for performance and migration, then resurfaces for contact. The colour progression *means* something, unlike decorative chapter colours. |
| 4 | **Sticky stage with scrubbed evidence** | His work modules are confidential, so there are no screenshots to scroll. Instead use a **sticky architecture diagram that assembles as you scroll**: request → controller → ADO.NET → stored procedure → SQL Server/PostgreSQL, with the case-study text beside it. This is original, honest about confidentiality, and shows backend thinking. |
| 5 | **Two-layer typography** | Large statements in a free grotesk; **facts in mono**: dates, stack, "−20% retrieval latency", "Feb 2024 – Present". Mono marks *verifiable data*, not decoration. |
| 6 | **Big-number moment** | The 20% latency cut gets one restrained count-up moment in the performance case study. It is the only metric on the resume, so it is shown once, not as a dashboard of fake stats. |
| 7 | **Context-preserving page transition** | Use the View Transitions API in Next.js (with a Flip/fade fallback). The project card's title and line **extend** into the case-study header along the trace line, using a straight horizontal wipe. No circle flood, no stacked sheet, no image morph. |
| 8 | **Concise case-study template** | Overview → problem → my role → stack → key decisions → outcome → links (MASTER_PROMPT §6.3), with one-line statement headings in the reference spirit. The meta row reads Role · Stack · Year · Links. Missing facts are marked `TODO(confirm)`. |
| 9 | **Micro hovers with custom tokens** | A small, consistent set: underline draw (left→right), arrow nudge (+3px), card lift 2–4px with a hairline brighten. All gated by `(hover: hover) and (pointer: fine)`, all from our own easing tokens. |
| 10 | **Live, human details** | Local time in Gurugram (IST), an "Open to …" status (pending Kunal's answer), and optionally the **latest public GitHub commit/repo** at build time. That is relevant to a developer; Spotify or "reading" widgets are not. |
| 11 | **Mobile keeps the experience** | Keep the stack-depth colour progression and the reveals. Collapse the sticky diagram into step-by-step stacked cards (no pinning on touch), and keep nav as 3–4 inline links if they fit at 320px, otherwise a simple sheet. |

**Two tensions to resolve in Phase 2:**
- **WebGL:** both references lean on it heavily (avatar, dither, liquid, ribbon). Our Lighthouse targets (mobile Performance ≥ 90) argue for **no WebGL by default**. The diagram, trace and reveals can all be SVG/CSS/GSAP.
- **Preloader:** MASTER_PROMPT asks for one (≤2.5s, skipped on repeat visits). Neither reference skips on repeat, so ours will be an improvement. Keep it very short and make it meaningful (for example, the trace line drawing once) rather than a percentage counter.

## 5. Do not copy

**Visual identity**
- Pixel/dither avatar or any mascot or speech-bubble narrator; 1-bit dither image "develop" reveal; dithered/scalloped section edges; dither button shadows
- The blue `#2261e9` + paper `#fbfbf8` + chapter-colour palette; the near-black-red `#0f0000` + pure red `#ff0000` palette
- **Fonts:** Funnel Display, Space Grotesk, early-sans, lekick and Geist Mono. Geist Mono is free, but we avoid it to keep distance from melon.
- Blackletter/gothic wordmarks; the liquid SVG-displacement heading effect; the red liquid/glow hero; WebGL bending card ribbon
- Drawn 12-column grid lines on the page (sebg's visible structure)

**Interactions and structure**
- Circular clip-path "flood" from the click point; cover-image morph into the case-study hero
- Case study as an overlay sheet with the page scaled back behind it
- `000%` mono loading counter bottom-right
- Direction-aware red fill on list rows; client-logo grid with "This spot's open"
- Rolling double-label links paired with double-arrow swaps
- The contact "Your brief · Draft" summary card with a "Written %" meter
- Nav superscript counts `work⁽⁷⁾`; "Now playing / Reading" footer widgets
- Device-mockup tour (browser and phone with a `9:41` bar, phone flip), scratch-card mini-game, console API, "Dress me up" 404, sound toggle

**Copy**
- Any of their text or phrasing, for example "I build websites that move", "Got a project?", "Let's talk", "details that make them click", "Open to new projects."

## 6. What we could not verify
- **Exact CustomEase curves** on melon (`reveal`, `hesitate`, `snappy`, `pj-glide`, `pj-out`): only the names were found in the bundle.
- **Felt smoothness and frame pacing:** captures ran with software WebGL under CPU contention, so frame-accurate screencasts had too few frames. Transition timings come from `document.getAnimations()` and the mutation log instead.
- **melon's natural preloader duration.** It follows asset loading: ~2s on a light run, ~22s under heavy contention.
- **Whether scrubbed reveals still run under reduced motion** on either site. Style mutations continued, but we did not trace which.
- **Hover behaviour of melon's WebGL work cards** beyond the texture/video swap seen in screenshots.

**Tooling for re-runs:** see `research/scripts/` (`extract`, `capture`, `transitions`, `pages`, `analyze-motion`, `summarize`, `contact-sheet`).
