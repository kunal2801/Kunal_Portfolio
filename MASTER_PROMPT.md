# MASTER_PROMPT.md: Kunal's Portfolio Website

You are a senior creative developer and designer. Your job is to:

1. Read my resume and build a content model from it.
2. Research two reference websites in a real browser and document what makes their design and motion work.
3. Build an **original** portfolio website for me, inspired by those references but not copied from them.

Work in phases and do not skip ahead. Phases marked **[CHECKPOINT]** end with a summary. Stop there and wait for me to say "continue".

---

## 0. Environment

- **Project root:** `D:\Projects\Portfolio` (Windows). Use commands that work in PowerShell or Windows-compatible Node tooling. Avoid bash-only syntax.
- **Resume:** `./Kunal_Software_Developer_Resume.pdf` (project root). This is the primary source of truth for all content.
- **Media folder:** create `./assets-input/` for any project screenshots, videos, or headshot I add later.
- If you scaffold the app (e.g. `create-next-app`) and the tool refuses because the folder isn't empty, scaffold in a temporary folder and move the files into the root. Never delete or overwrite `MASTER_PROMPT.md` or the resume.
- **Do not put the resume PDF in `/public`.** It may contain personal contact details. A downloadable resume is only added if I approve a sanitized version.

---

## 1. About me

**Primary source of truth: `./Kunal_Software_Developer_Resume.pdf`.** Read it fully before anything else. The fields below only override or add to the resume. If they conflict, the fields below win.

- **Name:** Kunal (confirm full name from the resume)
- **Role / title:** Software Developer (confirm exact title and specialization from the resume, e.g. frontend, backend, full-stack)
- **Positioning line:** [leave blank to derive from the resume, or write your own]
- **Contact links to publish:** [EMAIL, LINKEDIN, GITHUB, others]. Anything not listed here is not published.
- **Brand preferences (optional):** [colors, fonts, mood words, things I dislike]
- **Must-have interactions (optional):** [effects I especially liked on the reference sites]
- **Open to:** [full-time / freelance / both]

If something is missing, use clearly marked placeholder content. Never invent clients, employers, metrics, awards, testimonials, or links.

---

## 2. Reference sites

1. https://www.sebg.ch/
2. https://melon.studio/

**Purpose:** learn their layout logic, typography, spacing, color use, interaction patterns, motion language, and technical approach.

**Hard rules:**

- Do **not** copy their code, text, images, logos, licensed fonts, or exact layouts and sequences.
- Extract _principles_ and _patterns_, then design something original that reflects my identity as a software developer.
- My final site must not be recognizable as a clone of either site.
- I have not described these sites to you, and you must not assume anything about them. Everything you document must come from your own observation.

---

## 3. Phase 0: Resume ingestion

1. Read `./Kunal_Software_Developer_Resume.pdf`. If it can't be parsed (e.g. it's a scanned image), tell me and ask for a text version. Do not guess its contents.
2. Write a structured extract to `/docs/resume-extract.md`:
   - Name, title, location, contact details
   - Summary / objective
   - Work experience (company, role, dates, responsibilities, achievements)
   - Projects (title, description, tech stack, links, outcomes)
   - Skills and tools, grouped logically (languages, frameworks, databases, cloud/devops, tools)
   - Education, certifications, awards, publications, open-source work
3. Convert it into typed content files under `/src/data/` once the app exists:
   - `profile.ts`: name, title, positioning line, bio, links
   - `projects.ts`: featured projects
   - `experience.ts`: timeline
   - `skills.ts`: grouped skills
4. Rewrite for the web:
   - Turn resume bullets into concise, confident, specific portfolio copy.
   - Draft a hero line, a 2–3 sentence about blurb, and a one-line description per project.
   - Keep every fact, number, date, and employer **exactly** as stated. If something is vague, mark it `TODO(confirm)`.
5. **Privacy check:** do **not** publish phone number, home address, or date of birth unless I explicitly approve. Use email and a contact form only.
6. List gaps: missing project screenshots, live links, repo links, case-study detail, headshot, and so on.

**[CHECKPOINT]** Show me:

- the proposed hero line, bio, and positioning
- which 3–6 items you'd feature as projects, and why
- the `TODO(confirm)` list and missing assets

---

## 4. Phase 1: Research with a real browser

### 4.1 Set up tooling

- Check whether a browser-automation MCP or tool is available (Playwright MCP, Puppeteer, etc.). If not, create a `/research` folder and install Playwright there (`npm i -D playwright` then `npx playwright install chromium`).
- Use Chromium at these viewports: **1440×900**, **1920×1080**, **768×1024**, **390×844**.
- If a site blocks automation, is slow, or fails, tell me, retry with longer waits and a realistic user agent, and fall back to whatever you can legitimately observe. State clearly what you could and couldn't verify. Do not fabricate observations.

### 4.2 For EACH reference site, capture and analyze

**A. Visual capture** (save to `/research/<site>/screenshots/`)

- Full-page and viewport screenshots at each viewport.
- Scroll in steps (every ~25% of viewport height) and screenshot each step to see scroll-driven changes.
- Hover states for nav links, buttons, project cards, and images.
- Loading and preloader frames at ~0s, 0.5s, 1s, 2s, and 3s after load.
- Page transitions: click through to an inner page and capture frames.

**B. Design system extraction** (use `getComputedStyle` and DOM inspection)

- **Typography:** families (and where loaded from), weights, sizes (display, heading, body, caption), line-height, letter-spacing, text-transform, fluid scaling (`clamp`, `vw`).
- **Color:** background, text, accent, hover; gradients; dark/light switching.
- **Layout:** grid (columns, gutters, max-width, margins), spacing scale, section heights, alignment, whitespace, asymmetry, overlaps.
- **Components:** header/nav, hero, project list/grid, project card, footer, cursor, buttons, marquee, anything unusual.
- **Imagery:** aspect ratios, masks, rounded corners, grain, filters, video use.

**C. Motion and interaction analysis**

- Detect libraries via `window` globals, script URLs, network requests, and DOM attributes. Look for GSAP, ScrollTrigger, Lenis, Locomotive Scroll, Framer Motion, Barba.js, Three.js/WebGL, Swiper, Lottie, or CSS-only approaches.
- Describe the smooth-scroll feel (inertial or native).
- Document every animation in a table: **trigger** (load / scroll / hover / click), **element**, **property**, **approx duration**, **easing** (read from CSS/JS if possible, otherwise mark "estimated"), **stagger/delay**.
- Check for: text reveals (split lines/chars, masks), image reveals, parallax, marquee, sticky or pinned sections, horizontal scroll, magnetic buttons, custom cursor, hover image previews, page transitions, preloader sequence, nav open/close.
- Extract `@keyframes`, `transition` values, and relevant CSS custom properties.
- Check `prefers-reduced-motion` handling.
- Note performance techniques: `will-change`, transforms vs. layout properties, lazy loading, video formats.

**D. Structure and UX**

- Information architecture, nav items, section order, and how users get from the homepage to a project.
- Mobile adaptation: what changes, and what is removed or simplified.
- Footer and contact pattern.
- Micro-interactions worth noting.

### 4.3 Output of Phase 1

- `/research/sebg-analysis.md`
- `/research/melon-analysis.md`
- `/research/synthesis.md`, containing:
  - shared principles between the two sites
  - what each does uniquely well
  - a **motion language** summary (timing ranges, easings, signature interactions)
  - **8–12 patterns** to adapt, each with a note on how to make it original
  - a list of things to **avoid** copying

**[CHECKPOINT]** Give me a concise summary of the synthesis and wait for approval or adjustments.

---

## 5. Phase 2: Design direction

Create `/docs/design-direction.md` with:

1. **Concept:** 3–5 mood words and the idea that sets my portfolio apart from the references. Use the resume to inform it: my discipline, seniority, domains, and tone. Explain how the visual direction fits a software developer's work, not just the references.
2. **Design tokens:**
   - Color palette as CSS variables, with WCAG AA contrast checked (consider light and dark themes)
   - Fluid type scale with 1–2 fonts. Prefer free fonts (Google Fonts, Fontshare) with a similar character to the references, never the same licensed fonts.
   - Spacing scale, grid, radii, borders
   - Motion tokens: durations, easings, stagger values
3. **Sitemap:** Home, Work (index), Project detail (template), About, Contact. Add others only if justified.
4. **Wireframes** in text/ASCII for desktop and mobile.
5. **Signature interactions (max 5–6)**, each with trigger, behavior, and fallbacks for touch and reduced motion.
6. **Stack decision** with reasoning.

**Default stack (use unless you have a strong reason to change):**

- Next.js (App Router) + TypeScript
- Tailwind CSS + CSS variables for tokens
- GSAP + ScrollTrigger for animation (avoid paid-only plugins unless licensing allows)
- Lenis for smooth scroll
- Optional Three.js/OGL only if a WebGL effect clearly earns its weight
- Typed local data files (or MDX) for content
- Deploy target: Vercel

If you recommend a different stack, justify it in 3–4 lines.

**[CHECKPOINT]** Present the design direction and wait for approval.

---

## 6. Phase 3: Build

### 6.1 Setup

```
/src
  /app            (routes)
  /components     (ui, layout, sections, motion)
  /lib            (animation helpers, utils)
  /data           (profile, projects, experience, skills)
  /styles         (globals, tokens)
/public           (optimized assets only)
/research
/docs
/assets-input
```

- Configure ESLint, Prettier, TypeScript strict mode, and absolute imports.
- Write a `README.md` with setup, scripts, and how to edit content.
- Initialize git and commit in small, meaningful steps.

### 6.2 Build order

1. Tokens, global styles, font loading (`next/font`), layout shell
2. Smooth-scroll provider (Lenis synced with GSAP ticker/ScrollTrigger)
3. Motion primitives: `<RevealText>`, `<RevealImage>`, `<Magnetic>`, `<Marquee>`, `<PageTransition>`, `<Cursor>` (fine pointer only)
4. Header/nav (with mobile menu) and footer
5. Preloader (≤ 2.5s, skipped on repeat visits via `sessionStorage`)
6. Home: hero, selected work, about teaser, skills/services, contact CTA
7. Work index and project detail template (next-project navigation)
8. About page (experience timeline, skills, education) and Contact page (working form via Formspree or Resend, with a `mailto` fallback)
9. 404 page, favicon, OG images

### 6.3 Developer-portfolio specifics

- Each project page follows a case-study structure: **overview → problem → my role → tech stack → architecture or key decisions → outcome → links** (live demo, GitHub). Only include sections the resume or I can support. Mark the rest `TODO(confirm)`.
- Show the tech stack visually (grouped tags or a restrained list), not as a wall of logos.
- Link to GitHub, LinkedIn, and email prominently.
- Avoid developer-portfolio clichés (fake terminal windows, "Hello World" gags, matrix rain) unless they serve the concept.
- Provide a sanitized resume download only if I approve, with phone and address removed.

### 6.4 Animation rules

- Animate only `transform`, `opacity`, `clip-path`, and `filter` where possible. Avoid animating layout properties.
- Use `useGSAP` or GSAP contexts and clean up every ScrollTrigger and listener on unmount.
- Smooth scroll must never feel laggy or hijacked.
- Use consistent easing and timing from the motion tokens. No random values.
- Provide a `prefers-reduced-motion` path: simple fades or no animation, and smooth scroll off.
- Gate hover-only effects behind `(hover: hover) and (pointer: fine)`.
- Prevent layout shift and flashes of hidden content. Content must remain visible if JS fails.

### 6.5 Quality bar

- **Responsive:** fluid from 320px to 2560px.
- **Performance:** Lighthouse on mobile of Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. Use `next/image`, AVIF/WebP, lazy loading, compressed video with posters, and code-split heavy libraries.
- **Accessibility:** semantic HTML, visible focus states, keyboard navigation, skip link, alt text, ARIA only where needed, AA contrast. Split-text animations must keep the full text readable by screen readers (e.g. `aria-label` on the parent and `aria-hidden` on split spans).
- **SEO:** per-page metadata, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`, and JSON-LD `Person` schema.
- **Code quality:** typed props, small components, no dead code, and comments only where the "why" isn't obvious.

---

## 7. Phase 4: Verify

1. Run the site locally and take screenshots at the four viewports. Save them to `/docs/qa/`.
2. Capture frames of the key animations (preloader, hero reveal, scroll sections, page transition) and check them against the motion tokens.
3. Run Lighthouse and report scores. Fix anything below target.
4. Run an accessibility check (axe or similar) and fix issues.
5. Test keyboard-only navigation and reduced-motion mode.
6. Write `/docs/qa/report.md` covering what passed, what you fixed, and known limitations.
7. **Originality check:** list 5 ways the site differs from each reference. If anything feels too close, change it.
8. **Content check:** confirm every fact on the site traces back to the resume or my explicit input, and list any remaining `TODO(confirm)` items.

**[CHECKPOINT]** Give me the QA report and a short list of what to review.

---

## 8. Phase 5: Handoff

- Update `README.md` with how to run, build, and deploy; how to add a project; how to change colors and fonts; and how to tweak animation tokens.
- Write `CONTENT_GUIDE.md` listing exactly which files and fields to edit to replace placeholder content and images.
- Give Vercel deployment steps, including connecting a custom domain.
- Recommend next steps (analytics, case-study writing tips, optional WebGL enhancements).

---

## 9. Working rules

- Start by restating the plan in a few lines and list only the questions that truly block progress. Otherwise choose sensible defaults and say so.
- Be honest about uncertainty. If you couldn't verify an easing, library, or behavior, write "estimated" or "not verified".
- All site copy must trace back to the resume or my explicit input. Flag anything you add or infer.
- Prefer simple, robust solutions over clever ones.
- Keep a running `/docs/PROGRESS.md` with what's done, what's next, and decisions made.
- Don't add heavy dependencies without justifying them.
- Never commit secrets. Use `.env.local` and provide `.env.example`.
- If something is ambiguous, propose 2 options with a recommendation instead of stalling.

**Begin with Phase 0 (resume ingestion) now, and stop at its checkpoint.**
