# Next steps

Recommendations after launch, roughly in order of value. None of them is required for the site to work.

## 1. Close the content gaps (highest value)

- **Answer the `TODO(confirm)` list** in [`CONTENT_GUIDE.md`](../CONTENT_GUIDE.md) §1. The biggest gains:
  - **What LIS PathShala, LIS Sathi and Category Tracking do**, and whether they can be named.
  - **How the 15% and 20% figures were measured.** Even a rough before/after ("p95 report query 2.5s → 2.0s") makes the performance case study far stronger.
  - **Your exact part in the PostgreSQL migration.**
- **Add evidence for the personal projects:** a Swagger UI screenshot for the Web API, and a short screen recording or screenshots of the chat app (two browsers side by side). See CONTENT_GUIDE §4.
- **Decide on a sanitized resume download** (CONTENT_GUIDE §8).

## 2. Analytics (privacy-first)

- **Vercel Web Analytics** (`@vercel/analytics`, add `<Analytics />` in `layout.tsx`): page views and referrers, cookieless, so no consent banner is needed.
- **Vercel Speed Insights** (`@vercel/speed-insights`): real-user Core Web Vitals. This tells you how the site performs on visitors' actual phones, which is better evidence than local Lighthouse.
- **Alternatives:** Plausible or Umami (also cookieless). Avoid Google Analytics unless you want to add a consent flow.
- **One event worth tracking:** contact form submissions (success or failure). It shows whether the form or the mailto fallback is used.

## 3. Case-study writing tips

- **Lead with the outcome in the heading.** "Cut report retrieval by 20%" beats "Query optimization".
- **One claim per section, one piece of evidence per claim:** a number, a diagram step, a screenshot or a code excerpt.
- **Show your judgement, not just your tasks.** Explain why stored procedures over EF here, what you tried that didn't work, and what you'd do differently. Reviewers hiring backend developers look for trade-offs.
- **Name the constraints:** data volume, legacy schema, uptime during the migration, team size.
- **Keep it short.** Five sections of 1–3 sentences each read better than one long essay. The diagram carries the structure.
- **Be honest about scope.** "Contributing to" and "helped" are fine; they're credible.
- **A migration write-up is a natural fit for a short blog post later.** Covering SQL Server → PostgreSQL gotchas (identity columns, case sensitivity, stored-procedure translation) would show depth and rank in search.

## 4. Engineering polish

- **CI on GitHub Actions** (a skill on your resume worth demonstrating). On every PR:
  - run `npm run lint`, `npm run typecheck` and `npm run build`
  - run a small Playwright smoke test plus axe against `next start` (reuse `research/scripts/qa-site.mjs`)
- **Test in Safari and Firefox,** and on one real Android and one real iPhone. Pay particular attention to the view-transition wipe and the mobile `<dialog>` menu.
- **Rate limiting:** if the contact form ever sees abuse, move from the in-memory limiter to Vercel KV or Upstash.
- **Hero at 1920px+:** consider letting `--step-4` grow a little past 80px on very wide screens if it feels too quiet.

## 5. Optional WebGL enhancement (only if it earns its weight)

The current site deliberately ships **no WebGL**, to protect mobile performance. If you want one signature WebGL moment later, keep it small and isolated:

- **Candidate: a subtle "data layer" field behind the L2/L3 sections.** For example, slow-moving points along the trace that converge on the request path, drawn with OGL (~25 KB) on a single canvas.
- **Rules:**
  - load it with `next/dynamic` only on fine-pointer desktops
  - only when the section is in view, and only without reduced motion
  - fall back to the current flat colour
  - budget: ≤ 30 KB gzipped, no long tasks over 50 ms, Lighthouse Performance stays ≥ 90
- **Never put content in the canvas.** Text and diagrams stay HTML/SVG for accessibility.
