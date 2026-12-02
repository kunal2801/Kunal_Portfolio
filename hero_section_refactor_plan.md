# Portfolio Hero Section Refactor Plan (Borderless Editorial + Interactive Particle Portrait)

## Objective

Reposition the portfolio hero section from a backend `.NET` showcase to a **Freelance + Full-Stack Software Developer** personal brand (React/Next.js + ASP.NET Core + SQL). Replace the boxed SaaS-style workbench card with **Layout 1 (Borderless Editorial)** featuring a borderless **Interactive Particle Portrait** (`<ParticlePortrait />`), and relocate the scrolling tech marquee below the fold so the hero breathes.

---

## 1. Navigation Bar Updates

- **Top-left brand badge:**
  - **Current:** `Kunal · .NET Developer`
  - **New:** `Kunal · Full-Stack Dev`
- **Keep existing items:** `Home`, `Work (4)`, `About`, `⌘K` command trigger, theme toggle, and `Contact →` button.

---

## 2. Overall Hero Layout (Layout 1: Borderless Editorial)

Refactor the hero wrapper so the right-hand visual bleeds directly into the dark page canvas instead of sitting inside a framed card.

### Layout Structure

- **Container:** Full-viewport hero (`min-h-[calc(100vh-4.5rem)]`) using a flex column layout (`justify-between`) to anchor the main content in the center and the metadata bar cleanly at the bottom.
- **Main Grid:** Asymmetric 12-column grid on desktop (`grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12`):
  - **Left Column (`lg:col-span-6` or `7`):** Eyebrow availability badge, headline, subheadline, and primary/secondary CTAs.
  - **Right Column (`lg:col-span-6` or `5`):** Borderless `<ParticlePortrait />` canvas. **Remove** all card borders, window traffic lights, background fills, and box shadows from the old workbench container.
  - **Edge Blending:** Apply a subtle radial CSS mask (`mask-image: radial-gradient(...)`) or edge fade on the canvas wrapper so particles dissolve naturally into the dark background.
- **Mobile Behavior (`< lg`):** Stack cleanly with the copy first and a compact, centered particle portrait below (or above, capped around `300px–340px` height so CTAs stay above the fold).

### Bottom Hero Metadata Bar

Replace the bottom-pinned tech marquee inside the hero with a minimal editorial footer strip (`border-t border-white/10 pt-4 pb-6 flex flex-wrap items-center justify-between text-xs font-mono text-slate-400`):

- **Left:** `Gurugram, IN · <live IST clock>`
- **Center:** `Email · GitHub ↗ · LinkedIn ↗`
- **Right:** `Scroll ↓` subtle anchor link pointing to the next section.

---

## 3. Hero Left Column (Copy & CTAs)

- **Eyebrow Pill (with glowing cyan status dot):**
  - **Current:** `-20% RETRIEVAL LATENCY · .NET & SQL`
  - **New:** `AVAILABLE FOR FREELANCE · FULL-STACK & .NET`
- **Main Headline (keep existing bold sans + italic cyan serif accent):**
  - **Primary Option:**
    `Clean interfaces.`
    _`Fast backends.`_
  - **Alternative Option:**
    `Full-stack software`
    `built to` _`ship.`_
- **Subheadline:**
  - **Current:** `Kunal — Software Developer at Global Checks AI. Engineering ASP.NET Core APIs, ADO.NET data layers, and SQL Server to PostgreSQL migrations.`
  - **New:** `I’m Kunal, a full-stack software developer building web apps with React, Next.js, ASP.NET Core, and SQL. I help teams ship clean interfaces, reliable APIs, and fast databases.`
- **CTA Buttons:**
  - **Primary CTA:** `View projects →`
  - **Secondary CTA:** `Start a project`

---

## 4. Hero Right Column: `<ParticlePortrait />` Specification

Build a lightweight, 60fps HTML5 `<canvas>` component that renders a portrait photo as 1,800–2,500 interactive particles.

### 4.1 Source Image Requirements

- Place a tightly cropped, high-contrast head-and-shoulders portrait with a removed (transparent) or pure-black background at `public/images/kunal-portrait.webp` (or `.png`).
- Strong directional lighting (clear contrast between highlights and shadows) ensures crisp facial readability in particle form.

### 4.2 Canvas & Pixel Sampling

- **Retina Scaling:** Use `ResizeObserver` and scale canvas internal dimensions by `Math.min(window.devicePixelRatio, 2)` for sharp dots without excessive GPU overhead.
- **Offscreen Sampling:**
  1. Draw the portrait image onto an offscreen canvas fitted to the display aspect ratio.
  2. Call `ctx.getImageData(0, 0, width, height)` and iterate in a fixed grid step (`gap = 4` or `5` CSS pixels on desktop, `5` or `6` on mobile) to stay within ~1,800–2,500 active particles.
  3. Skip pixels where `alpha < 128` or luminance `L = 0.299*R + 0.587*G + 0.114*B` falls below a dark cutoff (`L < 28`).
  4. For each kept pixel, create a particle object:
     - `originX`, `originY`: Target resting coordinates.
     - `x`, `y`: Current position.
     - `vx`, `vy`: Velocity (`0` initially).
     - `size`: Mapped from luminance (`0.8px` for mid-shadows up to `2.2px` for bright highlights).
     - `baseColor`: Blend between muted slate (`#64748B`), crisp off-white (`#E2E8F0`), and subtle cyan (`#22D3EE`) for edge/highlight accents.

### 4.3 Physics & Animation Behavior

- **Falling Entrance Animation (Mount):**
  - Spawn each particle above its target (`y = originY - random(120, 420)`, slight horizontal scatter) with a staggered delay based on column or vertical position.
  - Let gravity + spring easing pull particles smoothly down into their resting portrait coordinates over `~1.2s–1.6s`.
- **Pointer Interaction (Liquid Ripple):**
  - Track pointer coordinates relative to the canvas (`mousemove`, `mouseleave`).
  - Within an interaction radius (`~90px`), apply a smooth radial repulsion force proportional to proximity so particles part like liquid around the cursor.
  - Temporarily brighten or tint displaced particles toward cyan (`#22D3EE`) while displaced.
  - Apply Hooke's law spring return (`springFactor ~ 0.06–0.08`) and velocity damping (`friction ~ 0.86–0.90`) so particles settle cleanly back into the face.
- **Subtle Idle Drift:**
  - Apply a tiny sinusoidal micro-oscillation (`amplitude < 0.6px`) to resting particles so the portrait feels alive without blurring facial features.
- **Mobile / Touch Handling:**
  - Avoid hijacking vertical scroll (`touch-action: pan-y`). Keep the falling entrance and gentle idle drift; optionally allow tap impulses without blocking scrolling.

### 4.4 Optional `[ PARTICLES | PHOTO ]` Toggle

- Place a minimal, low-contrast segmented pill at the bottom-right corner of the portrait container (`Particles` / `Photo`).
- Clicking `Photo` smoothly crossfades (`opacity` transition, `300ms`) from the canvas to a styled monochrome/cyan-duotone `<img>` of the same portrait aligned pixel-for-pixel, giving prospective freelance clients a quick look at the real photo.

### 4.5 Performance & Accessibility

- **Visibility Pausing:** Pause the `requestAnimationFrame` loop whenever the canvas leaves the viewport (`IntersectionObserver`) or the browser tab is hidden (`visibilitychange`).
- **Reduced Motion:** Check `window.matchMedia('(prefers-reduced-motion: reduce)')`. If enabled, skip the falling animation and idle drift—render the static particle portrait immediately at `(originX, originY)` (or default to the crisp static photo).
- **Semantics:** Add `role="img"` and `aria-label="Interactive particle portrait of Kunal"` on the canvas container, and mark the fallback/toggle photo with proper `alt` text.

---

## 5. Tech Marquee Relocation & Cleanup

- **Move Below the Fold:** Remove the scrolling tech marquee from the bottom of the hero viewport and render it as a clean divider band at the top of the next section (before Selected Work).
- **Content Cleanup:**
  - Rename `Azure Fundamentals` to `Azure`.
  - Reorder marquee items so full-stack pillars appear first on load: `Next.js`, `React`, `TypeScript`, `ASP.NET Core`, `C#`, `PostgreSQL`, `SQL Server`, `EF Core`, `Azure`.

---

## 6. Suggested Implementation Steps (for Antigravity)

1. **Remove / Archive Workbench Hero Component:** Detach the `kunal-backend · workbench` component from the hero section (optionally repurpose its case study data in the `Work` section later).
2. **Add Portrait Asset:** Add a temporary placeholder or the final high-contrast cutout image at `public/images/kunal-portrait.webp`.
3. **Create `<ParticlePortrait />`:** Implement the canvas sampling, falling entrance, spring physics, pointer repulsion, `IntersectionObserver` pause, and `[ PARTICLES | PHOTO ]` toggle.
4. **Update Hero Layout & Copy:** Refactor the hero component to the borderless 12-column editorial layout with updated freelance/full-stack copy, CTAs, and the bottom metadata bar.
5. **Relocate Tech Marquee:** Move the marquee component out of the hero wrapper to the top of the subsequent section and clean up its labels/ordering.

---

## 7. Verification Checklist

- [ ] Hero fills the viewport cleanly without the old workbench card border or bottom tech marquee cluttering the fold.
- [ ] Eyebrow badge, headline, subheadline, and CTAs reflect Freelance + Full-Stack positioning with zero mentions of `Global Checks AI` or `-20% retrieval latency` in the hero.
- [ ] Particles fall into place smoothly on page load and form a clearly recognizable portrait on desktop and mobile.
- [ ] Moving the cursor over the portrait produces a smooth 60fps liquid ripple with cyan highlights and snaps cleanly back into focus on mouse leave.
- [ ] `[ PARTICLES | PHOTO ]` toggle crossfades seamlessly without layout shift.
- [ ] Animation pauses when scrolled out of view (`IntersectionObserver`) and respects `prefers-reduced-motion: reduce`.
- [ ] Tech marquee renders cleanly below the fold with `Azure` (not `Azure Fundamentals`) and full-stack tools leading the list.
