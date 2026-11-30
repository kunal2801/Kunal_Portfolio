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

| Script                            | What it does                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`                     | Dev server (Turbopack)                                                          |
| `npm run build`                   | Production build. All pages are prerendered; only `/api/contact` runs on demand |
| `npm start`                       | Serve the production build                                                      |
| `npm run lint`                    | ESLint (flat config)                                                            |
| `npm run typecheck`               | Generate route types, then `tsc --noEmit`                                       |
| `npm run format` / `format:check` | Prettier (with the Tailwind class sorter)                                       |

## Environment variables

See [`.env.example`](.env.example). Never commit `.env.local`.

| Variable                                                   | Needed for                                                                                                              |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                     | Canonical URLs, sitemap, Open Graph. Defaults to `http://localhost:3000`                                                |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Contact form delivery. Without them the API returns `503 not_configured` and the form offers a prefilled `mailto:` link |
| `NEXT_PUBLIC_SHOW_TODOS`                                   | Force `TODO(confirm)` notes on or off. Default: shown in dev, hidden in production                                      |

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

**Full guide:** [`CONTENT_GUIDE.md`](CONTENT_GUIDE.md) gives every field, the open `TODO(confirm)` items, and how to add images.

All copy lives in typed files under `src/data/`. Every fact should trace back to the resume.

| What                                                           | File                     |
| -------------------------------------------------------------- | ------------------------ |
| Profile, hero line, bio, links, headshot                       | `src/data/profile.ts`    |
| Projects and case studies (diagram, sections, metrics, images) | `src/data/projects.ts`   |
| Timeline, certifications, training                             | `src/data/experience.ts` |
| Skills (`evidence: 'listed'` renders muted)                    | `src/data/skills.ts`     |

**Unconfirmed details:** write `TODO(confirm): …` in a `todo` field, or as a value such as `period`. These notes show in development and are hidden in production builds.

### Adding a project

1. Copy an object in `src/data/projects.ts` and give it a unique `slug` and the next `index`.
2. Write its `oneLiner`, `stack` and `links`.
3. Describe the system as a small `diagram`: nodes on a grid, plus edges.
4. Write 3–5 `sections`. Each has a one-line `heading`, short `body` paragraphs, and the diagram `step` it lights up.
5. Optionally add `media` images under `public/images/work/` (see CONTENT_GUIDE §4).

The page, its OG image and its sitemap entry are generated automatically; nothing else needs wiring.

## Changing the look

### Colours

- Edit `src/styles/tokens.css`. Each stack layer has six values: `--lN-bg`, `-fg`, `-muted`, `-line`, `-field`, `-accent`.
  - L0 is the lightest (interface) and L3 the darkest (core).
  - The dark theme has its own ramp further down the file, repeated in the `prefers-color-scheme` block. Change both.
- Sections pick a layer with `<Layer layer={0…3}>`. The page interpolates between layers as you scroll (`LayerScroll`).
- **Keep WCAG AA** after any change: fg/muted/accent ≥ 4.5:1 and field borders ≥ 3:1 against their bg. Edit the palette in `research/scripts/contrast.mjs` and run `node research/scripts/contrast.mjs`.

### Fonts

1. In `src/app/layout.tsx`, swap the `next/font/google` imports (`Instrument_Sans`, `IBM_Plex_Mono`) for any Google font, keeping `variable: '--font-instrument'` and `variable: '--font-plex-mono'`. Rename the variables only if you also update `@theme` in `src/styles/globals.css`.
2. The display styles use the `wdth` axis (`font-variation-settings: 'wdth' 85/88` in `.t-display` / `.t-statement`). With a font that has no width axis, those lines simply render at normal width; delete the settings for clarity.
3. The type scale is `--step--1` … `--step-5` in `tokens.css`. Each step is a `clamp()` between 360px and 1600px viewports.

### Animation

- **Tokens live in two places that must match:**
  - CSS: `--dur-*`, `--ease-*`, `--stagger-*`, `--shift-*` in `src/styles/tokens.css`
  - GSAP: `dur`, `ease`, `stagger`, `shift` in `src/lib/motion.ts`
- **Smooth scroll:** `lenisOptions` in `src/lib/motion.ts`. A higher `lerp` is snappier and a lower one floatier; 0.08–0.14 is the comfortable range.
- **Route transition:** the `route-out` / `route-in` / `route-line` keyframes at the end of `src/styles/globals.css`.
- **Preloader:** `src/components/motion/Preloader.tsx`. Keep the total ≤ 1.6s; it only shows on the first visit in a tab.
- **Turning things off:** remove `<Preloader />`, `<Trace />` or `<LayerScroll />` from `src/app/layout.tsx`. Each one is independent.

## Motion and accessibility rules

- Only transform, opacity, clip-path, `stroke-dashoffset` and colour are animated.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, Lenis is not created, reveals and the preloader are skipped, the trace is drawn statically, and view transitions are instant.
- **Content never hides:**
  - **No JavaScript:** content is always visible. Start states only exist under `html.motion`, which the inline boot script sets, and a 4s safety net forces everything visible if the motion runtime never starts.
  - **Page titles:** never hidden by CSS (they are the LCP element). They animate only under the first-visit preloader or on client-side navigation.
  - **Reveal targets:** start at `opacity: 0`, never `visibility: hidden`, so they stay in the tab order and the accessibility tree.
- **Deferred setup:** below-the-fold effects start from a shared IntersectionObserver (`src/lib/inview.ts`). Scroll-linked setup waits for idle (`src/lib/idle.ts`). This keeps hydration cheap.
- **Hover-only effects** (row preview, magnetic) are gated to fine pointers.
- **Screen readers:** split text keeps the full sentence on its parent (SplitText `aria: "auto"`).
- **Route changes** use React `<ViewTransition>`. Internal links built with `<TransitionLink>` play the wipe; browser back/forward swaps instantly.

## Quality checks

QA tooling lives in `research/` and runs against a production build. Results and the latest report are in `docs/qa/`.

```bash
npm run build && npx next start -p 3100     # in one terminal
cd research
node scripts/qa-site.mjs                     # screenshots, axe, keyboard, reduced motion, no-JS
node scripts/qa-lighthouse.mjs               # Lighthouse (mobile) for 5 routes
```

## Deploying to Vercel

1. **Push the repository** to GitHub, GitLab or Bitbucket (a private repo is fine). Work currently sits on the `phase-3-build` branch; merge it into `main` first.
2. In Vercel, choose **Add New → Project**, import the repo and keep the detected **Next.js** preset. No build settings need changing: build `next build`, output `.next`, Node 20+.
3. **Environment variables** (Project → Settings → Environment Variables, Production):
   - `NEXT_PUBLIC_SITE_URL`: your final URL, e.g. `https://kunal.dev`. No trailing slash.
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, to turn on the contact form. Without them the form falls back to a prefilled email link.
4. **Deploy.** Every push to `main` redeploys; other branches get preview URLs.
5. **Custom domain** (Project → Settings → Domains → Add):
   - **Apex domain** (`example.com`): set the `A` record shown by Vercel at your DNS provider.
   - **Subdomain** (`www.example.com`): set a `CNAME` to the target Vercel shows.
   - **Domain bought through Vercel:** this is automatic.
   - Add both `example.com` and `www.example.com` and let Vercel redirect one to the other.
   - HTTPS is issued automatically once DNS resolves (minutes to a few hours).
   - Then update `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy, so canonical URLs, the sitemap and OG tags are correct.
6. **Contact email via Resend:**
   - Create a Resend account and add your domain under **Domains**.
   - Add the DNS records it shows (SPF/DKIM) at your DNS provider and wait for "Verified".
   - Create an API key and set `CONTACT_FROM_EMAIL` to an address on that domain, e.g. `Portfolio <hello@example.com>`.
7. **After launch:**
   - Run [PageSpeed Insights](https://pagespeed.web.dev/) on the live URL. That is the authoritative Lighthouse number; local scores on a busy machine vary a lot.
   - Submit `https://your-domain/sitemap.xml` in Google Search Console.
