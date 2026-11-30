# Progress

## Status

**Phase 5: Handoff. Done.** All phases in MASTER_PROMPT are complete.

### Phase 5 (2026-11-28)

- **`README.md`:** run, build and QA; deploy to Vercel (including custom domain and Resend DNS); adding a project; changing colours and fonts; tuning animation tokens.
- **`CONTENT_GUIDE.md`:** every content file and field, the open `TODO(confirm)` items mapped to exact fields, adding images, and copy that lives in components.
- **`docs/NEXT_STEPS.md`:** content gaps, analytics, case-study writing tips, CI, optional WebGL.
- **Image support:** optional `profile.headshot` and per-section `media` (`next/image` with a clip-path `RevealImage`). Verified with a temporary image, which was then removed. Images go in `public/images/`.
- `research/scripts/contrast.mjs` now mirrors the shipped tokens, including the dark ramp and field borders; all pairs pass.

### Deviations from MASTER_PROMPT, approved or noted

- No global custom cursor; `<Cursor>` became the work-row preview follower (approved at Phase 2).
- No `<Marquee>`; no WebGL (approved at Phase 2).
- `<PageTransition>` uses React `<ViewTransition>` + CSS rather than GSAP (works in all browsers; instant where unsupported).
- Preloader measures ~1.7s versus the 1.6s token (MASTER_PROMPT cap 2.5s).

### Phase 4 summary

**Phase 4: Verify. Done.** See `docs/qa/report.md`.

- **Lighthouse (median):** Perf 93–98, A11y / Best Practices / SEO 100.
- **axe:** 0 violations.
- **Also checked:** keyboard, reduced motion and no-JS paths.
- **Motion:** all timings measured against the tokens.
- **Fixed during QA:** focusability of hidden reveals, two ARIA naming issues, LCP (3.1 s → 0.8 s), and TBT (deferred setup).

### Phase 3 summary

**Phase 3: Build. Done** (branch `phase-3-build`).

### Phase 3 notes (2026-11-27)

- **Next.js 16.4** scaffolded with Cache Components and Partial Prefetching on (the scaffold defaults).
  - The case-study page reads `params` inside `<Suspense>`, as Partial Prefetching requires.
  - All pages are prerendered.
- **Route transition:** built with React 19.3 `<ViewTransition>` plus CSS, not GSAP. Verified in Chromium: `route-out` 350ms, `route-in` 550ms, accent line 800ms.
- **Contact:** `/api/contact` (zod + honeypot + per-IP rate limit + Resend). It returns `503 not_configured` until Resend env vars are set; the form then offers a prefilled `mailto:`.
- **Cascade:** custom CSS sits in `@layer base` / `@layer components`, so Tailwind utilities win.
- **TODO(confirm)** items render in dev only (`NEXT_PUBLIC_SHOW_TODOS`).
- **Commits are on branch `phase-3-build`.** `main` has no commits yet; merge when ready.

### Phase 2 status

**Phase 2: Design direction. Approved.** See `docs/design-direction.md`: the "Down the Stack" concept, tokens (all WCAG AA checked), sitemap, wireframes, 6 signature interactions, and the stack decision. Phase 1 was approved with "continue".

### Phase 2 decisions awaiting confirmation

- No global custom cursor. The `<Cursor>` primitive becomes the work-row preview follower (fine pointer only).
- No `<Marquee>`.
- No WebGL.
- Contact form uses Resend through a route handler (Formspree is the alternative).
- Dark theme follows the system setting, with a manual toggle.

### Earlier status

**Phase 1: Research.** Done. (Phase 0 approved with "continue"; its `TODO(confirm)` questions are still open, and the defaults below apply.)

## Phase 1 (2026-11-27)

- Playwright + Chromium installed in `research/`. Scripts are in `research/scripts/`.
- Both sites captured at 1440 / 1920 / 768 / 390, covering:
  - load frames, scroll steps every 25% of the viewport, and full pages
  - hover states (desktop) and reduced-motion runs
  - page-transition timing via `document.getAnimations()`
  - inner pages (sebg: a project page and `/404`; melon: `/work`, `/about`, `/contact`, a case-study overlay)
- Outputs:
  - `research/sebg-analysis.md`
  - `research/melon-analysis.md`
  - `research/synthesis.md`
  - per-site `design-digest.md` and `motion-log.md`
- **Limitation:** software WebGL plus CPU contention made frame-by-frame screencasts sparse. Motion timings come from style-mutation logs and the Web Animations API instead, and are labelled measured or verified.
- `research/.gitignore` excludes the captured third-party code and screenshots from git.

## Defaults applied while Phase 0 questions are open

- Display name "Kunal"; hero title ".NET Developer", timeline title "Software Developer"; location "Gurugram, India".
- Publish email, LinkedIn and GitHub only; the phone number is never published.
- "Open to" stays a placeholder until answered.

## Done

- 2026-11-27: Parsed `Kunal_Software_Developer_Resume.pdf` (text PDF, 2 pages, no OCR needed).
- 2026-11-27: Wrote `docs/resume-extract.md` (verbatim structured extract) and `docs/content-draft.md` (web copy, featured work, TODO list, missing assets).
- 2026-11-27: Created `assets-input/` for media.

## Next

- Resolve the `TODO(confirm)` list in `content-draft.md` §7 (items 1–5 matter most before Phase 2).
- Phase 3: scaffold Next.js and build in the MASTER_PROMPT §6.2 order, after design-direction approval.
- `src/data/*.ts` is written in Phase 3, when the app is scaffolded.

## Decisions

- **Phone number** is kept out of every repo file, including `/docs`.
- **Resume PDF** stays out of `/public`. When git is initialised in Phase 3, it goes in `.gitignore`, so a public repo never contains the phone number.
- **Positioning:** a backend-leaning full-stack .NET developer, led by the data layer and APIs. Pending approval.
- **Featured work:** 4 items (LIS modules, performance + Postgres migration, Web API, chat app). No padding with invented projects.
- **GitHub links** were not fetched or verified yet; they need Kunal's go-ahead or confirmation.
