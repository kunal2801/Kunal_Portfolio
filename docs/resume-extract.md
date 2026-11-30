# Resume extract

Source: `Kunal_Software_Developer_Resume.pdf` (2 pages, text-based PDF, parsed cleanly on 2026-11-27).
This file records the resume **as written**. Wording, numbers, dates and names are kept exactly. Web copy lives in [`content-draft.md`](./content-draft.md).

> **Privacy:** the phone number is on the resume but is deliberately **not** copied here, so it can't leak if `/docs` is ever published. It will not appear on the site unless Kunal explicitly approves it.

---

## 1. Identity and contact

| Field                        | Value (as on resume)                                                                 | Publish?                                      |
| ---------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------- |
| Name                         | KUNAL (single name only; no surname given)                                           | Yes, `TODO(confirm)` full name / display name |
| Title                        | Job title: **Software Developer**. Summary self-description: **.NET Core Developer** | `TODO(confirm)` which one leads               |
| Location                     | Gurugram, Haryana, India                                                             | City only, `TODO(confirm)`                    |
| Phone                        | _(present on resume, redacted here)_                                                 | **No**                                        |
| Email                        | work.kunal.s@gmail.com                                                               | Proposed yes, `TODO(confirm)`                 |
| LinkedIn                     | linkedin.com/in/kunal2801                                                            | Proposed yes, `TODO(confirm)`                 |
| GitHub                       | github.com/kunal2801                                                                 | Proposed yes, `TODO(confirm)`                 |
| Website                      | none listed                                                                          | n/a                                           |
| Date of birth / home address | not on resume                                                                        | n/a                                           |

## 2. Professional summary (verbatim)

> .NET Core Developer with 2+ years of experience designing and optimizing full-stack, API-driven applications using ASP.NET Core MVC, C#, ADO.NET, and SQL Server. Proven track record of measurable impact — 20% reduction in data-retrieval latency and 15% improvement in application functionality — through optimized SQL queries, stored procedures, and RESTful API design. Hands-on with EF Core through independent API development, with strong foundation in OOP, SOLID principles, and Agile/Scrum delivery within cross-functional teams. Microsoft Certified in Azure AI Fundamentals.

Key facts pulled out:

- Experience: **2+ years**
- Core stack: ASP.NET Core MVC, C#, ADO.NET, SQL Server
- Metrics: **20%** reduction in data-retrieval latency; **15%** improvement in application functionality
- EF Core experience comes from **independent API development** (i.e. a personal project, not the day job)
- Certification: Microsoft Certified: Azure AI Fundamentals

## 3. Work experience

### Software Developer, Global Checks AI Private Limited (BLYD GROUP)

**Feb 2024 – Present**

1. Engineered ASP.NET Core MVC modules and RESTful Web APIs in C#, integrating ADO.NET and LINQ-based business logic to elevate application functionality by 15%.
2. Built core platform modules LIS PathShala, LIS Sathi, and Category Tracking using ADO.NET data layers and stored procedures, streamlining workflow reporting for operations teams.
3. Optimized SQL Server stored procedures, queries, and indexing strategies accessed via ADO.NET, cutting retrieval latency by 20%.
4. Contributing to an active database migration from SQL Server to PostgreSQL, adapting data access layers and stored procedure logic for cross-platform compatibility.
5. Resolved production issues within Agile stand-ups and Jira-tracked sprints, supporting consistent on-time, seamless product deployments.

Only one employer is listed. No internships or earlier roles appear.

## 4. Projects

### .NET Core Web API — CRUD Application

- **Repo:** github.com/kunal2801/webapi-crud _(link not verified)_
- **Live demo:** none listed
- **Description:**
  - Built a RESTful Web API using ASP.NET Core and EF Core, implementing full CRUD operations with a code-first data model and SQL Server backend.
  - Applied repository pattern and dependency injection for clean, testable, and maintainable architecture.
  - Implemented JWT-based authentication and role-based authorization to secure API endpoints.
  - Documented endpoints using Swagger/OpenAPI for streamlined testing and integration.
- **Tech stack:** ASP.NET Core, C#, EF Core, SQL Server, JWT, Swagger
- **Outcomes / metrics:** none stated

### Chat Room Web App

- **Repo:** github.com/kunal2801/chat-app _(link not verified)_
- **Live demo:** none listed (resume says it is deployed on Firebase Hosting)
- **Description:**
  - Developed a real-time chat application using React, with features such as typing indicators and room-based broadcasting, enhancing user engagement and communication efficiency.
  - Designed and implemented responsive front-end interfaces with React, HTML, SCSS, and JavaScript, ensuring cross-device compatibility and a seamless user experience.
  - Deployed the application on Firebase, leveraging its real-time database and hosting capabilities to deliver high performance and scalability.
- **Tech stack:** HTML, CSS, SCSS, JavaScript, React.js, Material UI, Firebase
- **Outcomes / metrics:** none stated ("enhancing user engagement", "high performance and scalability" are unmeasured claims)

### Work modules (from the experience section, candidates for case studies)

| Item                              | What the resume says                                                | Stack implied                                    |
| --------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------ |
| LIS PathShala                     | core platform module                                                | ASP.NET Core MVC, ADO.NET, stored procedures     |
| LIS Sathi                         | core platform module                                                | same                                             |
| Category Tracking                 | core platform module                                                | same                                             |
| Query and index optimization      | 20% lower retrieval latency                                         | SQL Server, stored procedures, indexing, ADO.NET |
| SQL Server → PostgreSQL migration | in progress; adapting data access layers and stored-procedure logic | SQL Server, PostgreSQL, ADO.NET                  |

The three modules are grouped in one bullet: "streamlining workflow reporting for operations teams". What each one does is not described.

## 5. Skills (as grouped on the resume)

| Resume group             | Items                                                                                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Languages & Frameworks   | C#, ASP.NET Core MVC, ADO.NET, Entity Framework Core (project), LINQ, JavaScript, HTML/CSS, React.js, Next.js  |
| API Development          | RESTful APIs, Web API, Swagger/OpenAPI, JWT Authentication, Dependency Injection                               |
| Testing & DevOps         | Unit Testing, Git/GitHub Actions, CI/CD basics, Docker                                                         |
| Databases & Data Access  | MS SQL Server, PostgreSQL (migration), Stored Procedures, Query Optimization, Indexing, MySQL                  |
| Tools & Platforms        | Git / GitHub, Jira, Visual Studio Code, Azure Fundamentals                                                     |
| Methodologies & Practice | Agile / Scrum, Object-Oriented Programming (OOP), SOLID Principles, DBMS, Operating Systems, Computer Networks |
| Collaboration            | Cross-functional Stand-ups, Sprint-based Delivery, Production Issue Resolution                                 |

### Proposed regrouping for the site (same items, nothing added)

| Site group  | Items                                                                                                        | Evidence on resume                               |
| ----------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| Backend     | C#, ASP.NET Core MVC, Web API, ADO.NET, EF Core, LINQ, REST, JWT auth, Dependency Injection, Swagger/OpenAPI | job + Web API project                            |
| Data        | SQL Server, PostgreSQL, MySQL, stored procedures, query optimization, indexing                               | job (MySQL: skills list only)                    |
| Frontend    | React, Next.js, JavaScript, HTML/CSS, SCSS, Material UI                                                      | Chat app (Next.js: skills list only)             |
| Delivery    | Git/GitHub, GitHub Actions, CI/CD basics, Docker, unit testing, Jira, Agile/Scrum                            | job (Docker, Actions, testing: skills list only) |
| Foundations | OOP, SOLID, DBMS, OS, Computer Networks                                                                      | skills list                                      |
| Cloud       | Azure Fundamentals (certified: Azure AI Fundamentals)                                                        | certification                                    |

"Skills list only" means the skill is listed but no project or role bullet shows it in use. These are shown at lower emphasis unless Kunal points to where they were used.

## 6. Education

- **Dronacharya College of Engineering**, Farukh Nagar, Gurgaon
- Bachelor of Technology in Computer Science and Engineering
- Aug 2019 – Jul 2023
- CGPA: 8.00

## 7. Certifications

- Microsoft Certified: Azure AI Fundamentals _(no date or credential ID on resume)_

## 8. Additional training

- J.P. Morgan Software Engineering Job Simulation (Forage)
- Internshala ReactJS Industrial Training
- freeCodeCamp Responsive Web Design

_(no dates on resume)_

## 9. Not on the resume

Awards, publications, open-source contributions, talks, testimonials, languages spoken, hobbies, live demo URLs, client names, headshot.
