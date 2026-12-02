# 3-Site Synthesis: aerukart.com × justkamalthings.com × melon.studio → Kunal's Portfolio Redesign

Sources: [`aerukart-analysis.md`](./aerukart-analysis.md), [`justkamalthings-analysis.md`](./justkamalthings-analysis.md), [`melon-analysis.md`](./melon-analysis.md), and direct Chromium captures (`1440×900` and `390×844`).

---

## 1. Comparative Matrix Across All 3 Sites

| Dimension | `aerukart.com` | `justkamalthings.com` | `melon.studio` |
|---|---|---|---|
| **Archetype** | Architectural dark blueprint + scroll-pinned narrative | Tactile multiplayer sketchbook + multi-act interactive playground | Brutal editorial darkroom + WebGL shader magazine |
| **Hero Signature** | `500vh` scroll-pinned 3D emblem + 4 beats + bottom logo marquee | Figma selection box (`ta-da!`) + multiplayer cursors + retro desk | Edge-to-edge blackletter `"melon"` over red/black grainy WebGL shader + fold peek (`747px` in `900px`) |
| **Palette Strategy** | Pure `#000`, `#f5f5f2`, `#0c477f` → `#17c1fe` volumetric blue/cyan | Warm paper `#FFFFFF`/`#F5F5F7`, terracotta `#ef5533`, multi-accent Acts, `#0f0f11` circular dark mode | Near-black `#0f0000`, warm cream `#f6efed`, vivid crimson `#FF0000`, electric blue card accents |
| **Typography** | `Satoshi` + `Cormorant Garamond Italic` (`em` contrast inside headings) | `Inter Tight` + `Inter` + `Instrument Serif` + `JetBrains Mono` + `Tiro Tamil` | `early-sans` + `lekick` blackletter + `Geist Mono` (`500 13px`) |
| **Nav & Chrome** | Center capsule nav (`WORK · ABOUT · APPROACH · CONTACT`), `40px` blue CTA; mobile grid drawer | 12-link bar + `Sound` + `Dark Mode` + `Zen Mode` + `Gift` modal + bottom-left `ACT` pill | Topbar at `top: 22px` with `mix-blend-mode: difference` + superscript counts (`work (7)`) |
| **Preloader** | None (instant `domcontentloaded`) | 4-stage `cxi-*` sketchbook + Creation of Adam SVG + binary portal | `000% → 100%` slashed-zero mono counter + stroke fill + bottom red bar |
| **Work Showcase** | Large `885×570px` dark cards with `clip-path` reveal & `<video>` previews | Tactile folder cards + 3D fanned Sites browser deck (`#sites`) | WebGL curved `<video>` ribbon on Home; `@modal` brand-tinted `<dialog>` case studies |
| **Signature Interactive Widgets** | `01/02/03` Approach tabs; `18ms` per-char `RollText` `::after` flip | 7-line Open Source Subway (`#oss`) + 996 heatmap; NLE filmstrip (`#motion`); draggable polaroids (`#rooms`); click-to-copy swatches; WebAudio `sfx.js` | `#FF0D00` clip-path row hover fill + sticky blue card peek; `← 01/03 →` testimonials; sticky `YOUR BRIEF / DRAFT` spray receipt; live Spotify |
| **Motion Stack & Easings** | Next.js + Lenis + CSS/WebGL; `0.52s cubic-bezier(.22,.61,.36,1)` roll | Vanilla modular JS + Lenis (`0.11`); `--ease (.2,.7,.2,1)` & `--spring (.34,1.56,.64,1)`; `@property --cxr` circular wipe | Next.js + GSAP (ScrollTrigger, SplitText) + Lenis (`0.12`) + OGL/WebGL; `--appear-ease (.11,.06,.18,1)`, `--ease-under (.18,.83,.27,1)` |
| **Mobile `390×844`** | Grid drawer menu + pinned hero keeps marquee above fold | Collapses to `Menu` drawer while retaining Figma hero & `ACT` pill | Keeps 6 compact links inline (`35px` header), crops giant wordmark cleanly |

---

## 2. Minimal Patterns & Micro-Interactions Worth Mastering

1. **Per-Character `RollText` (`aerukart` + `melon`):** `::after` / stacked duplicate characters staggered at `18ms` (`cubic-bezier(.22,.61,.36,1)` or `(.11,.06,.18,1)`), gated strictly to `(hover: hover) and (pointer: fine)`.
2. **Intentional Fold Proportion (`melon` + `aerukart`):** Either contain the opening Hero within `< 100svh` (`~85–95%` viewport height so the next chapter/work peeks at the bottom, `melon`-style) OR pin a clean `100svh` viewport with zero vertical overflow on mobile (`390×844`) or desktop (`1280×720`, `1440×900`).
3. **Chapter Contrast Rhythm (`melon` + `justkamalthings`):** Every section owns a deliberate surface polarity (e.g. dark textured ground → warm/crisp paper → deep dark data chapter), rather than repetitive pale gray cards.
4. **Adaptive Top Navigation (`melon`):** `mix-blend-mode: difference` or clean contrast inversion so a minimal top bar floats effortlessly across dark and light chapters without heavy frosted SaaS bars.
5. **Tactile Interactive Engineering Artifacts (`justkamalthings` + `aerukart`):**
   - Numbered Approach / Workflow tabs (`01 / 02 / 03`) that genuinely demonstrate *how* the developer thinks and works.
   - Subway / Packet Execution Visualizer (`#oss` inspiration) with clickable tracks and real metrics.
   - Click-to-copy tokens/snippets/email with crisp timed confirmation (`"Copied"`).
   - Optional mute-by-default WebAudio micro-click feedback or Zen/focus mode (`justkamalthings`), radial circular theme wipe (`@property` / ViewTransition), and persistent `ACT` indicator.
6. **Project Case-Study Flow (`melon` + `aerukart` + `justkamalthings`):**
   - Direction-aware / `clip-path` hover fill sweeps on work rows with a live sticky diagram/preview peek (`melon` Insights pattern).
   - Intercepting `@modal` or crisp ViewTransition case studies with structured metadata (`Role · Org · Period · Stack`), interactive request-path trace diagrams, and seamless next-project progression.
7. **Brief Builder Contact Receipt (`melon`):** Underlined inputs paired with a live sticky `YOUR BRIEF / DRAFT` receipt showing real-time completeness and instant `mailto:` fallback.

---

## 3. Anti-Patterns to Scrap Permanently (Per User Brief + Product Fit)

- **Scrap completely:** The dot/particle portrait (`ParticlePortrait`) and floating SaaS availability pill (`AVAILABLE FOR FREELANCE`), generic `"Clean interfaces. Fast backends."` SaaS split heroes, bloated dual SaaS CTA button pairs, and the disconnected `TechMarquee` skills rail below the hero.
- **Do NOT copy literally from the 3 references:**
  - `melon`'s blackletter gothic font (`lekick`), `#ff0000` pure red brand, Spotify Now Playing widget, or `"melon"` wordmark cropping.
  - `justkamalthings`'s Figma selection-box costume, fake multiplayer cursors, Creation of Adam watercolor hands, or 55,000px multi-toy sprawl (Kunal is a full-stack `.NET` & React engineer, not a playground illustrator).
  - `aerukart`'s 3D chrome mascot emblem, client-logo marquee, or `500vh` scroll lock if it blocks fast scanning by freelance clients.
