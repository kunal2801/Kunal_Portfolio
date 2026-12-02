# justkamalthings.com: Forensic Design & Interaction Analysis

Observed in Chromium (`1440×900` desktop and `390×844` mobile) on 2026-12-01. Measurements and tokens come from live DOM inspection, computed styles, and the site's modular architecture (`16` CSS files + `14` vanilla JS modules + `lenis.min.js`).

---

## 1. Concept & Architecture

A tactile, multi-act **designer sketchbook & interactive playground** for Kamalraaj ("Kamal's Folio"). Built in modular vanilla JS + CSS with **Lenis** smooth scroll (`lerp: 0.11`, `wheelMultiplier: 1`), zero React/GSAP/Framer Motion, spanning `~54,955px` across 7+ distinct narrative Acts.

---

## 2. Design Tokens (Verified)

### Light & Accent Palette (`styles.css`, `corner.css`)
| Token | Value | Role |
|---|---|---|
| `--bg` / `--bg-2` | `#FFFFFF` / `#F5F5F7` | Primary light paper grounds |
| `--ink` / `--ink-2` / `--muted` | `#111111` / `#424242` / `#717171` (`#8a8a8a` base) | High-contrast ink & secondary text |
| `--line` | `rgba(17, 17, 17, .1)` | Hairline structural borders |
| `--orange` | `#ef5533` | Signature Hero terracotta surface |
| `--blue` | `#18a0fb` | Figma selection box, handles, cursors |
| `--green` / `--pink` / `--violet` / `--yellow` | `#1bc47d` / `#ee46d3` / `#6465ed` / `#ffc700` | Multi-act accents, highlighter, multiplayer cursor tags |
| `--sheet` / `--sheet-2` / `--sheet-3` | `#ffffff` / `#f4f4f2` / `#e9e9e6` | Tactile paper card hierarchy (`border: 1.5px solid #111111`, radius `clamp(20px, 2.2vw, 30px)`) |

### Dark Mode Palette (`dark.css`, toggled via `data-theme="dark"`)
| Token | Value |
|---|---|
| `--bg` / `--bg-2` | `#0f0f11` / `#17171a` |
| `--ink` / `--muted` | `#f2f1ec` / `#8e8e95` |
| `--sheet` / `--sheet-2` / `--sheet-3` | `#17171a` / `#1f1f23` / `#2a2a2f` |
| `--edge` | `rgba(242, 241, 236, .86)` |

### Typography & Motion Curves
- **Fonts:** `--display: "Inter Tight"`, `--sans: "Inter"`, `--mono: "JetBrains Mono"`, `"Instrument Serif"` (normal & italic), `"Tiro Tamil"` (footer Kural), `"Anek Tamil"`.
- **Easings:** `--ease: cubic-bezier(.2, .7, .2, 1)`, `--spring: cubic-bezier(.34, 1.56, .64, 1)`.

---

## 3. Preloader, Header & Global Modes

### 4-Stage `cxi-*` Preloader (`corner.css` / `corner.js`)
1. Warm paper wash (`wash-l/c/r.webp`) with `cxi-breathe 10s`, top-left `"kamal's sketchbook · p. 01"` and `"click anywhere to skip"`.
2. Dual SVG stroke-drawn *Creation of Adam* hands (`cxi-draw`, `cxi-fill` at `3.0s/3.3s`, `cxi-fade` at `3.4s`).
3. Fingertip touch ripple (`cxi-pop` at `3.75s`, `cxi-ring 1.6s`) + cursive entrance (`cxi-write` at `4.3s/5.1s`).
4. Radial binary `0`/`1` ASCII mosaic portal (`#loaderBar`, `#loaderStep`, `"TAP TO ENTER ->"`), clearing cleanly into the Hero (`~1700ms` exit, scaled by `--k: 0.8` on low-core/save-data devices).

### Sticky Top Header (`74px` desktop / `66px` mobile)
- Left: `"KAMAL'S FOLIO"` badge.
- Center (desktop): 12 section anchor links (`Work`, `Sites`, `Open source`, `Motion`, `UX`, `Brand`, `Identity`, `Index`, `Rooms`, `Wins`, `Circles`, `Contact`); collapses to `"Menu"` button on mobile.
- Right controls:
  - **Sound (`sfx.js`):** WebAudio API synthesizer routed through a `DynamicsCompressor` (`-18dB`, ratio `4`) across a 13-note pentatonic scale (`261.63Hz`–`1318.51Hz`) firing tactile `click`, `ding`, `pop`, `sparkle`, and `pen` sounds.
  - **Dark Mode (`e15`):** Radial circular wipe via CSS `@property --cxr` (`transition: --cxr 1.45s cubic-bezier(.65,0,.25,1), scale 1.45s cubic-bezier(.4,0,.2,1)`).
  - **Zen Mode (`e16`):** Quiets floating multiplayer cursors, comments, and noise (`"Quiet the noise. Zen mode on."`).
  - **Gift (`#giftBtn` / `#giftOv`, `gift.js`):** Opens an interactive `"Give your agent taste."` modal with `1500+900ms` confetti burst.
- **Persistent Chrome:** Bottom-left **`ACT` progress pill** (tracks current Act and adapts accent color per section) + left-edge `W. Nominee` ribbon.

---

## 4. Hero & Every Section Down the Page

1. **Hero (`1027px` at `1440×900` on `#ef5533` terracotta):**
   - Pill bar: `"Kamalraaj designs & ships from Bangalore LinkedIn ↗"`.
   - Centerpiece `"ta-da!"` (`562.55×200.88px` desktop; `302×108px` mobile) wrapped inside an interactive **Figma selection box** (`#18a0fb` border + 4 corner handles) + yellow highlighter (`#ffc700`) over `"ship them"`.
   - Multiplayer Figma cursors (`Product designer`, `Mentor`, `AI product builder`, `Founder`, `Srinivas · co-founder`, custom `"You"` follower) + clickable comment pins (`Kamal`, `Srinivas`), 3 masking-taped sticky notes, and a panoramic retro orange Macintosh desk (`"KAMAL'S WORLD"`).
2. **Statement (`#story`, `796px`) & Seven Acts TOC (`#act-2`, `2430px`):** Manifesto + color-coded Act index tabs + Receipts summary card.
3. **Selected Work (`#work`, `4832px`):** Folder-tabbed project cards (`ZenMode OS`, `Obspec`, `Build 365`, `Licaverse`, `OSS`).
4. **Sites Deck (`#sites`, `1369px`, `sites.js`):** 3D fanned browser-window stack (`swBob 6s`, `swIn .9s var(--spring)`) with `01/N` counter & `"Now landing"` readout.
5. **Open Source Subway (`#oss`, `931px`, `oss.js`):** 7-line interactive metro/subway map (`#ff3d5e`, `#2aabee`, `#c6f432`, etc.) + `996 contributions` GitHub/local-git heatmap + custom `"Ride"` cursor.
6. **Motion (`#motion`, `5746px`, `motion-live.js`):** Scrubbable NLE filmstrip timeline (`00:16:14` playhead) + audio-reactive orb/spectrum visualizer (`mzLive`).
7. **UX (`#ux`, `1911px`) & Brand Touchpoints (`#touchpoints`, `6111px` pinned):** 6 channel tabs (`Pocket`, `Store`, `Browser`, `Feed`, `Paper`, `Room`) with `05/09` progress indicator.
8. **Identity Blueprint (`#identity`, `1833px`):** 5 SVG vector construction overlays (`ZenMode OS`, `Licaverse`, `Uki AI`, `Obspec`, `Build 365`) + click-to-copy hex swatches (`1100ms` `"Copied"` state).
9. **Archive Index (`#index`, `7693px`):** 27-card playing-card spread across a warm gold surface.
10. **Rooms (`#rooms`, `1129px`) & Wins (`#wins`, `3429px`):** Draggable taped polaroids (temporarily pauses Lenis while dragging, `"Drag"` cursor) + trophy shelf (`2023 -> 2026`).
11. **Circles, Contact & Tamil Kural Footer (`kural.css`):** `kr07.work@gmail.com` click-to-copy, live Bangalore IST clock, Dean testimonial, and animated palm-leaf (`olaiSway 6s`) Thirukkural couplet (`Tiro Tamil`).
12. **Case Study Route (`/zenmode`):** Clean 8-chapter case study (`"Quiet the noise, together."`, `1K+ installs · 4.7★ · #1 Open Source PH`), interactive `Zeno` notch buddy mood selector, and back navigation.
