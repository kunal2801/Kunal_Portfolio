# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary audience:** Prospective freelance clients and technical decision-makers scoping full-stack web applications, API work, or backend/database engineering engagements.
- **Secondary audience:** Engineering hiring managers and recruiters evaluating Kunal's production `.NET` and full-stack software development background.

## Product Purpose

Kunal's personal portfolio website (`kunal-portfolio`) demonstrates end-to-end full-stack engineering capability across frontend interfaces, backend APIs, and relational data layers, and converts visitor interest into direct project inquiries or contact briefs.

## Positioning

A full-stack software developer (`React`, `Next.js`, `ASP.NET Core`, `C#`, and `SQL`) with 2+ years of production `.NET` and database-optimization experience—combining responsive frontend delivery with measurable backend and data-layer engineering rather than surface-only UI work.

## Operating Context

- **Routes and workflows:** Home overview (`/`), filterable work index (`/work`), individual system case studies (`/work/[slug]`) with interactive request-path architecture diagrams, background & credentials (`/about`), and an interactive brief builder + direct contact page (`/contact` backed by `/api/contact`).
- **Global navigation & shortcuts:** Keyboard-accessible command palette (`⌘K` / `Ctrl+K`) for jumping to routes, case studies, copying email, and cycling themes.
- **Deployment targets (undecided):** Configured to support both **Cloudflare Workers** (`open-next.config.ts`, `wrangler.jsonc`) and **Vercel** (`README.md`). Production hosting choice remains open.
- **Contact delivery:** `/api/contact` validates briefs via Zod, applies honeypot and in-memory IP rate limiting, and sends via Resend when environment variables are configured; otherwise returns `503 not_configured` and falls back to a prefilled `mailto:` link.

## Capabilities and Constraints

- **Factual accuracy only:** Every role, date, company name, project detail, and metric must trace directly to `Kunal_Software_Developer_Resume.pdf` or Kunal's explicit confirmation. No fabricated clients, testimonials, awards, benchmarks, or unmeasured claims.
- **Unconfirmed items gated:** Incomplete or unverified facts use `TODO(confirm)` markers rendered only in development (`NEXT_PUBLIC_SHOW_TODOS`) and omitted in production builds.
- **Employer confidentiality:** Internal production work at Global Checks AI Private Limited (BLYD GROUP)—specifically `LIS PathShala`, `LIS Sathi`, `Category Tracking`, and the SQL Server → PostgreSQL migration—is cleared to publish by name, represented through architecture diagrams without internal employer screenshots.
- **Privacy boundaries:** Phone number, home address, and raw `Kunal_Software_Developer_Resume.pdf` must never be published or placed under `/public`. No downloadable resume PDF is exposed unless a sanitized version is explicitly provided later.
- **Open product decisions:** Final production host (Cloudflare Workers vs. Vercel), typical contact reply time, `"Open to"` phrasing consistency across existing copy vs. the active full-stack/freelance shift, and verification of external personal project links/dates (`period` on personal projects).

## Brand Commitments

- **Display identity:** Single name **Kunal** (no surname published), based in **Gurugram, India** (`Asia/Kolkata` / `IST`), with public contact links restricted to `work.kunal.s@gmail.com`, GitHub (`github.com/kunal2801`), and LinkedIn (`linkedin.com/in/kunal2801`).
- **Confirmed subject asset:** High-contrast cutout portrait at `public/images/kunal-portrait.webp` and technology SVG icons under `public/icons/`.
- **Terminology:** Distinguish work demonstrated in production or projects (`evidence: 'used'`) from resume-listed familiarity (`evidence: 'listed'`).

## Evidence on Hand

- **Resume source of truth:** `Kunal_Software_Developer_Resume.pdf` (git-ignored) and verbatim extract in `docs/resume-extract.md`.
- **Production experience:** Software Developer at Global Checks AI Private Limited (BLYD GROUP), Feb 2024 – Present (`+15%` application functionality from ASP.NET Core MVC modules & Web APIs; `−20%` data-retrieval latency via SQL Server stored procedure/query/index tuning; active SQL Server → PostgreSQL migration).
- **Independent projects:** `.NET Core Web API: CRUD application` (`github.com/kunal2801/webapi-crud`) and `Chat Room Web App` (`github.com/kunal2801/chat-app`, Firebase Realtime Database + Hosting).
- **Education & credentials:** B.Tech CSE, Dronacharya College of Engineering (Aug 2019 – Jul 2023, CGPA 8.00); Microsoft Certified: Azure AI Fundamentals; J.P. Morgan Software Engineering Job Simulation (Forage), Internshala ReactJS Industrial Training, freeCodeCamp Responsive Web Design.
- **Explicit absences (do not fabricate):** Screenshots or live URLs for the two personal projects (and public repo verification), project dates (`period`) for the personal projects, measurement baselines/methodology for the 15% and 20% metrics, Azure certification credential ID/date, client testimonials, and downloadable sanitized resume PDF.

## Product Principles

1. **Trace every claim to real engineering evidence.** Lead with verified capabilities, system boundaries, and real numbers rather than generic developer slogans.
2. **Use architecture to prove confidential work.** Show request paths, data layers, and engineering decisions clearly where employer UIs cannot be displayed.
3. **Orient primarily toward freelance full-stack delivery without erasing backend depth.** Pair frontend polish (`React`, `Next.js`) with proven `.NET` and SQL data-layer rigor.
4. **Respect privacy and progressive degradation.** Keep sensitive personal data out of the bundle, keep content accessible without JS or email-API configuration, and never gate core information behind incomplete setup.

## Accessibility & Inclusion

- Semantic HTML landmarks, keyboard navigation (including `⌘K` command palette, focus rings, and skip-to-content link), WCAG AA contrast compliance across light and dark modes, screen-reader alternatives for architecture diagrams and split-text headings, and `prefers-reduced-motion` support (disabling smooth scroll and motion transitions).
