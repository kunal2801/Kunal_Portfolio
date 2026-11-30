# Content guide

Where every piece of site content lives, and exactly what to edit to replace placeholders and add images. All content is in typed TypeScript files, so a typo in a field name fails the build instead of shipping silently.

## Before you start

```bash
npm run dev
```

**In development**, every unconfirmed item shows as a dashed `TODO(confirm)` note on the page.

**Production builds hide those notes automatically.** Two rules apply:

- A case-study section whose `body` is empty is **not rendered** in production.
- A `period` that starts with `TODO(confirm)` is not shown.

To check what production looks like locally, set `NEXT_PUBLIC_SHOW_TODOS=false` in `.env.local`.

**Rule of thumb:** every fact must be true and checkable, and every number should say how it was measured.

---

## 1. Open items: what to change, and where

| #   | Item                                                     | File                                                | Field / place                                                                                                                          |
| --- | -------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Full name / surname                                      | `src/data/profile.ts`                               | `name`; then delete `todoFullName`                                                                                                     |
| 2   | Lead title                                               | `src/data/profile.ts`                               | `title` (hero and metadata); `jobTitle` (timeline, JSON-LD)                                                                            |
| 3   | Show location and local time?                            | `src/data/profile.ts`                               | `location`, `timeZone`; to hide the clock, remove `<LocalTime>` from `src/components/sections/Hero.tsx` and `src/app/contact/page.tsx` |
| 4   | Links to publish                                         | `src/data/profile.ts`                               | `email`, `links.github`, `links.linkedin`                                                                                              |
| 5   | "Open to" status                                         | `src/data/profile.ts`                               | `openTo`, e.g. `'full-time roles'`. A non-null value shows "● Open to …" in the hero. Then remove the first entry of `todos`           |
| 6   | LIS modules: what they do, the name "LIS", OK to publish | `src/data/projects.ts`                              | Project `lis-platform-modules`: `oneLiner`, `sections[*].body`, then delete each `todo`                                                |
| 7   | How the 15% was measured                                 | `src/data/projects.ts` and `src/data/experience.ts` | LIS project `outcome` section; first bullet in `experience[0].points`                                                                  |
| 8   | 20% latency: before/after, scope                         | `src/data/projects.ts`                              | Project `query-performance-postgres-migration`, `problem` and `outcome` sections                                                       |
| 9   | Your part in the PostgreSQL migration                    | `src/data/projects.ts`                              | Same project, `decisions` section                                                                                                      |
| 10  | Module dates                                             | `src/data/projects.ts`                              | `period` on the two work projects (currently the role period)                                                                          |
| 11  | Web API: year, problem, outcome, repo                    | `src/data/projects.ts`                              | Project `dotnet-web-api`: `period`, `problem`/`outcome` `body`, `links`                                                                |
| 12  | Chat app: year, live URL, outcome                        | `src/data/projects.ts`                              | Project `chat-room-app`: `period`, `links` (add `{ label: 'Live site', href: '…' }`), `outcome` `body`                                 |
| 13  | Reply time on Contact                                    | `src/app/contact/page.tsx`                          | Replace the `<Todo>` with a `<div>` in the `<dl>` (e.g. "Reply · within two working days")                                             |
| 14  | Headshot / project images                                | see §4                                              |                                                                                                                                        |

After you resolve an item, remove its `todo` text (or the entry in `todos`).

---

## 2. Profile: `src/data/profile.ts`

| Field                                   | Used for                                                           |
| --------------------------------------- | ------------------------------------------------------------------ |
| `name`                                  | Header, About title, page titles (`… · Kunal`), OG images, JSON-LD |
| `title`                                 | Header subtitle, hero meta, metadata, preloader label              |
| `jobTitle`                              | JSON-LD `Person.jobTitle`                                          |
| `employer`                              | Bio text (the timeline uses `experience.ts`)                       |
| `location`, `timeZone`, `timeZoneLabel` | Hero meta, live clock on Home and Contact                          |
| `heroLine`                              | Home `<h1>`, default OG image text                                 |
| `heroMeta`                              | Mono line under the hero                                           |
| `shortBio`                              | Meta description, footer                                           |
| `bio`                                   | About page paragraphs; Home shows the first two                    |
| `email`, `links`                        | Hero, footer, contact page, mobile menu, JSON-LD `sameAs`          |
| `openTo`                                | Hero status (hidden while `null`)                                  |
| `headshot`                              | Optional About portrait (see §4)                                   |

The **preloader** label ("Kunal · .NET Developer") is set in `src/components/motion/Preloader.tsx`.

## 3. Projects: `src/data/projects.ts`

Each project object:

| Field                   | Notes                                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| `slug`                  | URL `/work/<slug>`. Lowercase-and-dashes; unique                                         |
| `index`                 | Display number, e.g. `'05'`                                                              |
| `title`, `oneLiner`     | Work table, case-study header, metadata and OG image                                     |
| `kind`                  | `'work'` or `'personal'` (drives the Work filter)                                        |
| `org`, `role`, `period` | Case-study meta row                                                                      |
| `stack`                 | Tags; the first three show in the work table                                             |
| `links`                 | `{ label, href }[]`. Empty plus `internal: true` shows "Internal system, no public link" |
| `diagram`               | Architecture diagram (below)                                                             |
| `sections`              | Case-study chapters (below)                                                              |
| `todos`                 | Dev-only notes under the header                                                          |

### Sections

Recommended order: `overview` → `problem` → `role` → `stack`/`decisions` → `outcome`. Each section has:

- `label` (mono, e.g. "Key decisions")
- `heading`: one confident sentence. A claim, not a topic.
- `body`: 1–3 short paragraphs
- `step`: which diagram nodes light up while the section is on screen
  - `active`: node ids to highlight
  - `path`: ordered node ids the request dot travels; consecutive ids must be connected by an `edge`
- `metric` (optional): one big real number, e.g. `{ value: 20, prefix: '−', suffix: '%', label: 'data-retrieval latency' }`
- `media` (optional): images, see §4
- `todo` (optional): dev-only note

### Diagram

```ts
diagram: {
  title: 'Request path through the API',
  description: 'Plain-English summary for screen readers.',
  cols: 3, rows: 2,                       // grid size
  nodes: [
    { id: 'client', label: 'Client', sub: 'Browser', col: 0, row: 0, variant: 'external' },
    { id: 'api',    label: 'Web API', sub: 'ASP.NET Core', col: 1, row: 0 },
    { id: 'db',     label: 'SQL Server', col: 2, row: 0 },
    { id: 'pg',     label: 'PostgreSQL', sub: 'Planned', col: 2, row: 1, variant: 'planned' },
  ],
  edges: [
    { from: 'client', to: 'api' },
    { from: 'api', to: 'db' },
    { from: 'db', to: 'pg', label: 'migrating', dashed: true },
  ],
}
```

- **Node variants:** `variant: 'external'` = outside your system (transparent); `'planned'` = dashed outline.
- **Layout:** keep it to 3–4 columns and 2 rows; it must stay readable at about 600px wide.
- **Mobile:** on screens under 1024px, each section shows its `step.path` as a vertical list instead of the diagram.

### Adding a project

1. Copy an existing project object and give it a new `slug` and `index`.
2. Fill in every field.

The page, its OG image (`/work/<slug>/opengraph-image`) and its sitemap entry are generated automatically. Order in the array is the order on the site.

## 4. Images

Two optional image slots exist: a **headshot** on About, and **media** inside any case-study section.

1. **Prepare the file:**
   - Format: PNG for UI screenshots, JPG or WebP for photos.
   - Size: 1600–2400px wide, ideally under 400 KB. `next/image` serves AVIF/WebP at the right size automatically.
2. **Save it in `public/images/`:**
   - project screenshots → `public/images/work/<slug>-<what>.png`
   - headshot → `public/images/about/headshot.jpg`
3. **Reference it** with its real pixel size, which prevents layout shift:

```ts
// A section in src/data/projects.ts
media: [
  {
    src: '/images/work/dotnet-web-api-swagger.png',
    alt: 'Swagger UI listing the CRUD endpoints, with the JWT authorize button',
    width: 2400,
    height: 1500,
    caption: 'Swagger / OpenAPI docs', // optional
  },
],

// src/data/profile.ts
headshot: { src: '/images/about/headshot.jpg', alt: 'Kunal, smiling, in front of a white wall', width: 1200, height: 1500 },
```

**Writing alt text:** describe what the image shows that matters, not "screenshot of…". If an image is purely decorative, it doesn't belong in a case study.

**Confidential work:** never add screenshots of employer systems without permission. The diagrams exist so you don't have to.

**Drop folder:** raw files you haven't processed yet can go in `assets-input/`, which is git-ignored, so nothing there is published by accident.

## 5. Experience and skills

- **Timeline, certifications, training:** `src/data/experience.ts` (`experience`, `certifications`, `training`)
- **Skills:** `src/data/skills.ts`
  - Five groups, ordered top of the stack to bottom
  - Each item: `{ name, evidence: 'used' | 'listed' }`. `'listed'` renders muted (on the resume, not yet shown in a project).
  - Once a project demonstrates a skill, switch it to `'used'`.

## 6. Copy that lives in components

These lines were written for the site (marked `[inferred]` in code). Edit them in place:

| Text                                                          | File                                       |
| ------------------------------------------------------------- | ------------------------------------------ |
| "Selected work", "All work (n)"                               | `src/components/sections/SelectedWork.tsx` |
| "The stack", the −20% caption paragraph                       | `src/components/sections/StackSection.tsx` |
| "Let's build something reliable."                             | `src/components/sections/ContactCTA.tsx`   |
| Work page intro paragraph                                     | `src/app/work/page.tsx`                    |
| "Have a backend problem worth solving?" and the line under it | `src/app/contact/page.tsx`                 |
| Form messages (sent / error / not connected)                  | `src/components/contact/ContactForm.tsx`   |
| 404 text                                                      | `src/app/not-found.tsx`                    |
| Footer credit line                                            | `src/components/layout/Footer.tsx`         |
| Layer labels ("Interface", "Service", "Data", "Core")         | the `label` prop on each `<Layer>`         |

## 7. SEO and sharing

| What                                            | Where                                                                                                              |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Site URL (canonical, sitemap, OG)               | `NEXT_PUBLIC_SITE_URL` env var                                                                                     |
| Default title, description, Open Graph, Twitter | `metadata` in `src/app/layout.tsx` (built from `profile`)                                                          |
| Per-page title and description                  | `metadata` export in each `src/app/**/page.tsx`; case studies use `generateMetadata` (from `title` and `oneLiner`) |
| JSON-LD `Person` (employer, school, skills)     | `personJsonLd` in `src/app/layout.tsx`                                                                             |
| OG image design                                 | `src/lib/og.tsx`; text comes from `src/app/opengraph-image.tsx` and `src/app/work/[slug]/opengraph-image.tsx`      |
| Favicon                                         | `src/app/icon.svg`                                                                                                 |
| Sitemap / robots                                | `src/app/sitemap.ts`, `src/app/robots.ts`                                                                          |

## 8. Resume download (not enabled)

There is no resume download, by design: the original PDF contains a phone number. If you approve one:

1. Export a sanitized PDF without phone or address.
2. Save it as `public/Kunal-Resume.pdf`. Note that root `.gitignore` ignores `*.pdf`, so add an exception line `!/public/Kunal-Resume.pdf`.
3. Add a link on `src/app/about/page.tsx`, e.g. `<a href="/Kunal-Resume.pdf" download>Resume (PDF)</a>`.

Never put the original `Kunal_Software_Developer_Resume.pdf` in `public/`.
