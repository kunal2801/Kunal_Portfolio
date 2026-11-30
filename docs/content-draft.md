# Content draft (web copy)

Drafted from [`resume-extract.md`](./resume-extract.md). Every claim maps to a resume line (cited in brackets). Anything inferred or reworded beyond the resume is tagged **[inferred]**. Unclear items are tagged `TODO(confirm)`.

These drafts become `src/data/profile.ts`, `projects.ts`, `experience.ts` and `skills.ts` once the app is scaffolded in Phase 3.

---

## 1. Positioning

**A backend-leaning full-stack developer.** The day job is ASP.NET Core, C#, ADO.NET and SQL Server: APIs, data layers, and query performance. React and Next.js cover the front end.

The resume's strongest signals are the **data layer** (stored procedures, indexing, 20% latency cut, the live Postgres migration) and **API design** (REST, JWT, Swagger). The site should lead with those, not present a generic "full-stack developer". It is a sharper and more credible story for 2+ years of experience.

## 2. Hero line options

| #                   | Line                                                                        | Notes                                                                                                   |
| ------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **A (recommended)** | **I build the APIs and data layers that keep products fast.**               | "fast" traces to the 20% latency cut. Short, confident, specific to the backend. **[inferred]** framing |
| B                   | .NET developer. APIs, SQL, and the details that make them quick.            | Leads with the stack, slightly more modest                                                              |
| C                   | From query plans to React components: I build full-stack .NET applications. | Spans the full stack, longer                                                                            |

Sub-line under the hero (all versions):

> Kunal, Software Developer at Global Checks AI, Gurugram. `TODO(confirm)` title and whether to name the employer in the hero.

## 3. About blurb (2–3 sentences)

> I'm Kunal, a .NET Core developer with 2+ years of experience building full-stack, API-driven applications with ASP.NET Core, C# and SQL Server. At Global Checks AI (BLYD Group) I build platform modules and RESTful APIs, tune stored procedures and indexes (cutting data-retrieval latency by 20%), and I'm currently helping migrate the platform from SQL Server to PostgreSQL. On my own projects I work with EF Core, React and Firebase.

Sources: summary; experience bullets 1, 3, 4; both projects. "On my own projects" is **[inferred]** from "independent API development".

### Short bio (footer, meta description; about 155 characters)

> Kunal is a .NET Core developer in Gurugram building API-driven applications with ASP.NET Core, C# and SQL Server, with React on the front end.

## 4. Featured work (recommend 4)

| #   | Item                                                                   | Type               | Why feature it                                                                                                                                    | One-liner                                                                                                                                   |
| --- | ---------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **LIS platform modules** (LIS PathShala, LIS Sathi, Category Tracking) | Work               | The core of the day job: real production modules used by operations teams. Shows MVC + ADO.NET + stored-procedure architecture                    | Core platform modules with ADO.NET data layers and stored procedures that streamline workflow reporting for operations teams.               |
| 2   | **Query performance and the Postgres migration**                       | Work               | The only hard metric on the resume (20%) plus an active cross-database migration. Most distinctive story; makes "data layer" the brand            | Tuned SQL Server procedures, queries and indexes to cut retrieval latency by 20%, and now adapting the data layer for a move to PostgreSQL. |
| 3   | **.NET Core Web API: CRUD application**                                | Personal, has repo | Shows the modern .NET patterns the job doesn't (EF Core code-first, repository pattern, DI, JWT + roles, Swagger). Public code reviewers can read | A secured ASP.NET Core Web API with EF Core, the repository pattern, JWT role-based auth and Swagger docs.                                  |
| 4   | **Chat Room Web App**                                                  | Personal, has repo | The only front-end/real-time proof point; backs up the "full-stack" claim                                                                         | A real-time React chat app with rooms and typing indicators, built on Firebase.                                                             |

**Why not more:** the resume has no other projects. Padding to 6 would mean inventing work.
**Why split 1 and 2:** they show different skills (building features vs. performance and data engineering). They could merge into one "Global Checks AI platform" case study if the work is too confidential to describe in depth.

**Confidentiality risk on 1 and 2:** these are employer systems. Without screenshots, they can be presented with abstract architecture diagrams (request → controller → ADO.NET → stored procedure) and no proprietary data. `TODO(confirm)` whether the module names can be published at all.

### Case-study coverage (overview → problem → role → stack → decisions → outcome → links)

| Section       | LIS modules           | Perf + migration         | Web API                | Chat app               |
| ------------- | --------------------- | ------------------------ | ---------------------- | ---------------------- |
| Overview      | partial               | yes                      | yes                    | yes                    |
| Problem       | `TODO`                | partial ("latency")      | `TODO`                 | `TODO`                 |
| My role       | partial               | partial ("contributing") | yes (solo, presumably) | yes (solo, presumably) |
| Stack         | yes                   | yes                      | yes                    | yes                    |
| Key decisions | ADO.NET + SPs         | indexing, SP rewrites    | repo pattern, DI, JWT  | Firebase RTDB          |
| Outcome       | `TODO` (unquantified) | **20% latency**          | `TODO`                 | `TODO`                 |
| Links         | none (internal)       | none (internal)          | repo                   | repo, live?            |

## 5. Experience timeline copy

**Software Developer · Global Checks AI Private Limited (BLYD GROUP) · Feb 2024 – Present**

- Build ASP.NET Core MVC modules and RESTful Web APIs in C#, with ADO.NET and LINQ business logic, improving application functionality by 15%. `TODO(confirm)` how the 15% was measured
- Built the LIS PathShala, LIS Sathi and Category Tracking modules on ADO.NET data layers and stored procedures.
- Cut data-retrieval latency by 20% by optimizing stored procedures, queries and indexes.
- Helping migrate the platform from SQL Server to PostgreSQL by adapting data access layers and stored-procedure logic.
- Resolve production issues within Agile, Jira-tracked sprints.

**Education:** B.Tech, Computer Science and Engineering, Dronacharya College of Engineering, Gurgaon, 2019–2023.
**Certification:** Microsoft Certified: Azure AI Fundamentals.
**Training:** J.P. Morgan Software Engineering Job Simulation (Forage) · Internshala ReactJS Industrial Training · freeCodeCamp Responsive Web Design.

## 6. Contact block (proposed)

- Email: work.kunal.s@gmail.com
- LinkedIn: linkedin.com/in/kunal2801
- GitHub: github.com/kunal2801
- Contact form (Formspree or Resend, decided in Phase 2)
- **Not published:** phone number. Location is shown as city only ("Gurugram, India") if approved.

---

## 7. TODO(confirm)

**Identity**

1. **Full / display name:** the resume says only "KUNAL". Use "Kunal" alone, or add a surname?
2. **Lead title:** "Software Developer" (job title) or ".NET Core Developer" (summary)? Recommendation: _.NET Developer_ in the hero, _Software Developer_ in the timeline.
3. **Location:** OK to show "Gurugram, India"?
4. **Contact links:** confirm email, LinkedIn and GitHub are the ones to publish (MASTER_PROMPT §1 is still a placeholder).
5. **Open to:** full-time, freelance or both? (§1 is blank.) Drives the CTA wording.

**Facts that need detail**

6. **"15% improvement in application functionality":** how was this measured? It's vague as written. Options: keep it exactly as is, rephrase with context, or drop it.
7. **"20% reduction in retrieval latency":** any before/after numbers, scope (which reports/endpoints), or method (e.g. execution plans, covering indexes)?
8. **LIS PathShala / LIS Sathi / Category Tracking:** what does each do, who uses it, what does "LIS" stand for, and **can these names be published**?
9. **Postgres migration:** your specific part, its current status, and any tooling used.
10. **Employer display:** "Global Checks AI" or "Global Checks AI (BLYD GROUP)"? Company URL?

**Projects**

11. **Web API:** any tests, Docker or CI on that repo? (Unit testing, Docker and GitHub Actions appear only in the skills list.)
12. **Chat app:** live Firebase URL? Is it still running? Firestore or Realtime Database?
13. **Next.js / MySQL:** used anywhere specific? Otherwise they're shown at lower emphasis.
14. **Repo links:** both GitHub links are unverified. I didn't fetch them, to avoid sending your details to outside services without asking. Are they public and current?

**Credentials**

15. **Azure AI Fundamentals:** year earned and credential URL (optional, for a verify link).
16. **CGPA 8.00:** show it on About, or leave it out? Recommendation: leave it out. Experience is the stronger signal now.

## 8. Missing assets

| Asset                                             | Needed for        | Fallback if not provided                                                                          |
| ------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------- |
| Headshot                                          | About, OG image   | Typographic monogram, no photo                                                                    |
| Web API screenshots (Swagger UI, code)            | Case study 3      | I can capture Swagger UI locally if you share how to run the repo; otherwise styled code excerpts |
| Chat app screenshots / short screen recording     | Case study 4      | Placeholder frames marked `TODO`                                                                  |
| Chat app live URL                                 | Case study 4      | "Repo only"                                                                                       |
| Architecture details for LIS modules              | Case study 1      | Abstract layered diagram drawn in SVG, no proprietary detail                                      |
| Before/after numbers for the 20%                  | Case study 2      | Show "20%" alone with qualitative explanation                                                     |
| Sanitized resume PDF (no phone)                   | Optional download | No download button; LinkedIn link instead                                                         |
| Logo / monogram preference                        | Favicon, OG       | Generated "K" wordmark                                                                            |
| Brand preferences (colors, fonts, mood, dislikes) | Phase 2           | I propose a direction at the Phase 2 checkpoint                                                   |

Drop any files into `./assets-input/`.
