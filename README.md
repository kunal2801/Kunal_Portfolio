# Kunal: portfolio

Personal site for Kunal, a .NET developer. The design concept, "Down the Stack", takes visitors from the interface (light) down through the service and data layers (dark), connected by a single request trace.

- **Stack:** Next.js 16 (App Router, Cache Components) · TypeScript (strict) · Tailwind CSS v4 · GSAP (ScrollTrigger, SplitText) · Lenis · Resend
- **Docs:**
  - [`docs/design-direction.md`](docs/design-direction.md): concept, tokens, interactions
  - [`docs/PROGRESS.md`](docs/PROGRESS.md): status and decisions
  - [`research/`](research/): reference-site analysis

## Getting started

Requires Node 20.9+ (developed on Node 24).

```bash
npm install
cp .env.example .env.local   # then fill in values (optional for local dev)
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build. All pages are prerendered; only `/api/contact` runs on demand |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (flat config) |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run format` / `format:check` | Prettier (with the Tailwind class sorter) |

## Environment variables

See [`.env.example`](.env.example). Never commit `.env.local`.

| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph. Defaults to `http://localhost:3000` |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Contact form delivery. Without them the API returns `503 not_configured` and the form offers a prefilled `mailto:` link |
| `NEXT_PUBLIC_SHOW_TODOS` | Force `TODO(confirm)` notes on or off. Default: shown in dev, hidden in production |

## Project structure

```
src/
  app/                  routes: home, work, work/[slug], about, contact, api/contact,
                        not-found, sitemap, robots, OG images, icon
  components/
    layout/             Header, MobileMenu (<dialog>), Footer, Layer (section on a stack layer), ThemeToggle
    motion/             SmoothScroll (Lenis+GSAP), LayerScroll, Trace, LayerMarker,
                        RevealText, Reveal, Magnetic, Preloader, PageTransition
    sections/           Home sections (Hero, SelectedWork, AboutTeaser, StackSection, ContactCTA)
    work/               WorkTable (+ row preview), WorkIndex, CaseStudy, ArchitectureDiagram
    contact/            ContactForm
    ui/                 TransitionLink, LocalTime, Metric, Todo
  data/                 profile.ts, projects.ts, experience.ts, skills.ts, types.ts
  lib/                  gsap, lenis, motion tokens, boot script, site config, contact schema, OG renderer
  styles/               tokens.css (design tokens), globals.css (base + components)
docs/                   resume extract, content draft, design direction, progress
research/               reference analysis and capture scripts (captured third-party assets are git-ignored)
assets-input/           drop project screenshots / headshot here (git-ignored)
```

## Editing content

All copy lives in typed files under `src/data/`. Every fact should trace back to the resume.

- **Profile, hero line, bio, links:** `src/data/profile.ts`
- **Projects and case studies:** `src/data/projects.ts`
  - Each project has a `diagram` (nodes on a grid, plus edges) and `sections`.
  - Each section has a one-line `heading`, `body` paragraphs, the diagram `step` it highlights, and an optional `metric`.
  - A section with an empty `body` is hidden in production.
- **Timeline, certifications, training:** `src/data/experience.ts`
- **Skills:** `src/data/skills.ts`. `evidence: 'listed'` renders muted (on the resume, not yet shown in a project).

**Unconfirmed details:** put `TODO(confirm): …` in a `todo` field (or as a value such as `period`). These notes show in development and are hidden in production builds.

### Adding a project
1. Append an object to `projects` in `src/data/projects.ts`. Give it a unique `slug` and the next `index`, and fill `diagram` and `sections`.
2. Its page, OG image and sitemap entry are generated automatically.

## Design tokens

- **Colours:** per stack layer, in `src/styles/tokens.css` (`--l0-*` … `--l3-*`, plus a dark-theme ramp).
  - A section opts in with `data-layer="0…3"` (use the `<Layer>` component).
  - Contrast ratios are listed in `docs/design-direction.md` §2.1. Re-check them after changes with `node research/scripts/contrast.mjs`.
- **Fonts:** loaded in `src/app/layout.tsx` with `next/font/google` (Instrument Sans with its `wdth` axis, IBM Plex Mono). To swap a font, change the import and keep the `variable` names.
- **Type scale:** `--step--1` … `--step-5`, all `clamp()` from 360 to 1600px.
- **Motion:** `--dur-*`, `--ease-*`, `--stagger-*` in CSS. GSAP equivalents are in `src/lib/motion.ts`, and Lenis settings live there too. Change both together.

## Motion and accessibility rules

- Only transform, opacity, clip-path, `stroke-dashoffset` and colour are animated.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, Lenis is not created, reveals and the preloader are skipped, the trace is drawn statically, and view transitions are instant.
- **Without JavaScript:** content is always visible. Hidden start states only exist under `html.motion`, which the inline boot script sets. If the motion runtime fails to start within 4s, everything is forced visible.
- Hover-only effects (row preview, magnetic) are gated to fine pointers.
- Split text keeps the full sentence available to screen readers (SplitText `aria: "auto"`).
- Route changes use React `<ViewTransition>`: internal links tagged by `<TransitionLink>` play the wipe, while browser back/forward swaps instantly.

## Deploying

The site is built for Vercel. Push the repo, import it in Vercel, set the environment variables above, and deploy. Full steps, including a custom domain, will be in the Phase 5 handoff.
