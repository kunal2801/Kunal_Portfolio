import type { Project } from './types'

/**
 * Featured work. Facts, numbers and names follow the resume exactly.
 * Sections the resume can't support carry `todo` and are hidden in production.
 */
export const projects: Project[] = [
  {
    slug: 'lis-platform-modules',
    index: '01',
    title: 'LIS platform modules',
    kind: 'work',
    oneLiner:
      'Core platform modules on ADO.NET data layers and stored procedures, streamlining workflow reporting for operations teams.',
    org: 'Global Checks AI (BLYD Group)',
    role: 'Software Developer',
    period: 'Feb 2024 – present',
    stack: [
      'ASP.NET Core MVC',
      'C#',
      'Web API',
      'ADO.NET',
      'LINQ',
      'Stored procedures',
      'SQL Server',
    ],
    links: [],
    internal: true,
    diagram: {
      title: 'Request path through the LIS modules',
      description:
        'An operations user calls the ASP.NET Core MVC modules, which run C# and LINQ business logic, read and write through an ADO.NET data layer, call stored procedures, and reach SQL Server.',
      cols: 3,
      rows: 2,
      nodes: [
        {
          id: 'ops',
          label: 'Operations team',
          sub: 'Browser',
          col: 0,
          row: 0,
          variant: 'external',
        },
        { id: 'mvc', label: 'MVC modules', sub: 'ASP.NET Core · Web API', col: 1, row: 0 },
        { id: 'logic', label: 'Business logic', sub: 'C# · LINQ', col: 2, row: 0 },
        { id: 'ado', label: 'Data layer', sub: 'ADO.NET', col: 2, row: 1 },
        { id: 'sp', label: 'Stored procedures', sub: 'SQL Server', col: 1, row: 1 },
        { id: 'db', label: 'Database', sub: 'SQL Server', col: 0, row: 1 },
      ],
      edges: [
        { from: 'ops', to: 'mvc' },
        { from: 'mvc', to: 'logic' },
        { from: 'logic', to: 'ado' },
        { from: 'ado', to: 'sp' },
        { from: 'sp', to: 'db' },
      ],
    },
    sections: [
      {
        kind: 'overview',
        label: 'Overview',
        heading: 'Three modules at the core of the platform.',
        body: [
          'At Global Checks AI (BLYD Group) I built the core platform modules LIS PathShala, LIS Sathi and Category Tracking, using ADO.NET data layers and stored procedures.',
        ],
        step: {
          active: ['ops', 'mvc', 'logic', 'ado', 'sp', 'db'],
          path: ['ops', 'mvc', 'logic', 'ado', 'sp', 'db'],
        },
        todo: 'TODO(confirm): what each module does, who uses it, what "LIS" stands for, and whether the module names can be published.',
      },
      {
        kind: 'problem',
        label: 'Problem',
        // [inferred] heading from "streamlining workflow reporting for operations teams".
        heading: 'Operations teams needed simpler workflow reporting.',
        body: ['The modules streamline workflow reporting for operations teams.'],
        step: { active: ['ops', 'mvc'], path: ['ops', 'mvc'] },
        todo: 'TODO(confirm): what reporting looked like before, and what was slow or manual.',
      },
      {
        kind: 'role',
        label: 'My role',
        heading: 'Modules and APIs, end to end in C#.',
        body: [
          'I engineered ASP.NET Core MVC modules and RESTful Web APIs in C#, integrating ADO.NET and LINQ-based business logic.',
          'I also resolve production issues within Agile stand-ups and Jira-tracked sprints.',
        ],
        step: { active: ['mvc', 'logic'], path: ['ops', 'mvc', 'logic'] },
      },
      {
        kind: 'decisions',
        label: 'Key decisions',
        heading: 'Data access through ADO.NET and stored procedures.',
        body: [
          'Business logic stays in C# and LINQ; data access goes through ADO.NET data layers that call SQL Server stored procedures.',
        ],
        step: { active: ['ado', 'sp', 'db'], path: ['logic', 'ado', 'sp', 'db'] },
        todo: 'TODO(confirm): why stored procedures over an ORM here, and any patterns worth naming.',
      },
      {
        kind: 'outcome',
        label: 'Outcome',
        heading: 'More capable modules, on time.',
        body: [
          'The MVC modules and Web APIs I engineered improved application functionality by 15%, and production fixes supported consistent on-time deployments.',
        ],
        step: {
          active: ['ops', 'mvc', 'logic', 'ado', 'sp', 'db'],
          path: ['ops', 'mvc', 'logic', 'ado', 'sp', 'db'],
        },
        todo: 'TODO(confirm): how the 15% was measured.',
      },
    ],
    todos: ['TODO(confirm): module dates (the period shown is the role period).'],
  },
  {
    slug: 'query-performance-postgres-migration',
    index: '02',
    title: 'Query performance & the PostgreSQL migration',
    kind: 'work',
    oneLiner:
      'Tuned SQL Server procedures, queries and indexes to cut retrieval latency by 20%, and now adapting the data layer for a move to PostgreSQL.',
    org: 'Global Checks AI (BLYD Group)',
    role: 'Software Developer',
    period: 'Feb 2024 – present',
    stack: [
      'SQL Server',
      'Stored procedures',
      'Indexing',
      'Query optimization',
      'ADO.NET',
      'PostgreSQL',
    ],
    links: [],
    internal: true,
    diagram: {
      title: 'Data path, today and after the migration',
      description:
        'The application reads through ADO.NET into optimized stored procedures and indexes on SQL Server. A migration in progress moves the data access layer and stored procedure logic to PostgreSQL.',
      cols: 3,
      rows: 2,
      nodes: [
        { id: 'app', label: 'Application', sub: 'ADO.NET', col: 0, row: 0 },
        { id: 'sp', label: 'Stored procedures', sub: 'Optimized queries', col: 1, row: 0 },
        { id: 'idx', label: 'Indexes', sub: 'Indexing strategy', col: 2, row: 0 },
        { id: 'mssql', label: 'SQL Server', sub: 'Current', col: 2, row: 1 },
        {
          id: 'pg',
          label: 'PostgreSQL',
          sub: 'Migration target',
          col: 1,
          row: 1,
          variant: 'planned',
        },
        {
          id: 'dal',
          label: 'Data access layer',
          sub: 'Being adapted',
          col: 0,
          row: 1,
          variant: 'planned',
        },
      ],
      edges: [
        { from: 'app', to: 'sp' },
        { from: 'sp', to: 'idx' },
        { from: 'idx', to: 'mssql' },
        { from: 'mssql', to: 'pg', label: 'migrating', dashed: true },
        { from: 'app', to: 'dal', dashed: true },
        { from: 'dal', to: 'pg', dashed: true },
      ],
    },
    sections: [
      {
        kind: 'overview',
        label: 'Overview',
        heading: 'Two jobs in the data layer.',
        body: [
          'Tuning SQL Server stored procedures, queries and indexing strategies accessed via ADO.NET, and contributing to an active database migration from SQL Server to PostgreSQL.',
        ],
        step: {
          active: ['app', 'sp', 'idx', 'mssql', 'pg', 'dal'],
          path: ['app', 'sp', 'idx', 'mssql'],
        },
      },
      {
        kind: 'problem',
        label: 'Problem',
        // [inferred] from "cutting retrieval latency by 20%".
        heading: 'Data retrieval was slower than it needed to be.',
        body: [
          'Retrieval went through stored procedures, queries and indexes that had room to improve.',
        ],
        step: { active: ['app', 'mssql'], path: ['app', 'sp', 'idx', 'mssql'] },
        todo: 'TODO(confirm): which queries or reports were slow, and before/after numbers.',
      },
      {
        kind: 'role',
        label: 'My role',
        heading: 'Procedures, queries and indexes.',
        body: [
          'I optimized SQL Server stored procedures, queries and indexing strategies accessed via ADO.NET.',
        ],
        step: { active: ['sp', 'idx'], path: ['app', 'sp', 'idx'] },
      },
      {
        kind: 'decisions',
        label: 'Key decisions',
        heading: 'Moving the data layer to PostgreSQL.',
        body: [
          "I'm contributing to the migration by adapting data access layers and stored procedure logic for cross-platform compatibility.",
        ],
        step: { active: ['dal', 'pg'], path: ['app', 'dal', 'pg'] },
        todo: 'TODO(confirm): your specific part in the migration, its status, and any tooling used.',
      },
      {
        kind: 'outcome',
        label: 'Outcome',
        heading: 'Faster retrieval, measured.',
        body: [
          'Optimizing the procedures, queries and indexes cut data-retrieval latency by 20%. The PostgreSQL migration is in progress.',
        ],
        metric: { value: 20, prefix: '−', suffix: '%', label: 'data-retrieval latency' },
        step: { active: ['sp', 'idx', 'mssql'], path: ['app', 'sp', 'idx', 'mssql'] },
      },
    ],
    todos: [],
  },
  {
    slug: 'dotnet-web-api',
    index: '03',
    title: '.NET Core Web API: CRUD application',
    kind: 'personal',
    oneLiner:
      'A secured ASP.NET Core Web API with EF Core, the repository pattern, JWT role-based auth and Swagger docs.',
    role: 'Independent project',
    period: 'TODO(confirm)',
    stack: ['ASP.NET Core', 'C#', 'EF Core', 'SQL Server', 'JWT', 'Swagger'],
    links: [{ label: 'GitHub', href: 'https://github.com/kunal2801/webapi-crud' }],
    internal: false,
    diagram: {
      title: 'Request path through the Web API',
      description:
        'A client sends a request with a JWT. Authentication and role-based authorization run first, then controllers call repositories injected through dependency injection, which use EF Core with a code-first model on SQL Server. Swagger documents the endpoints.',
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'client', label: 'Client', sub: 'HTTP + JWT', col: 0, row: 0, variant: 'external' },
        { id: 'auth', label: 'Auth', sub: 'JWT · roles', col: 1, row: 0 },
        { id: 'ctrl', label: 'Controllers', sub: 'ASP.NET Core', col: 2, row: 0 },
        { id: 'repo', label: 'Repositories', sub: 'Dependency injection', col: 3, row: 0 },
        { id: 'ef', label: 'EF Core', sub: 'Code-first', col: 3, row: 1 },
        { id: 'db', label: 'SQL Server', sub: 'Database', col: 2, row: 1 },
        {
          id: 'swagger',
          label: 'Swagger',
          sub: 'OpenAPI docs',
          col: 1,
          row: 1,
          variant: 'external',
        },
      ],
      edges: [
        { from: 'client', to: 'auth' },
        { from: 'auth', to: 'ctrl' },
        { from: 'ctrl', to: 'repo' },
        { from: 'repo', to: 'ef' },
        { from: 'ef', to: 'db' },
        { from: 'ctrl', to: 'swagger', label: 'documents', dashed: true },
      ],
    },
    sections: [
      {
        kind: 'overview',
        label: 'Overview',
        heading: 'Full CRUD, secured and documented.',
        body: [
          'A RESTful Web API built with ASP.NET Core and EF Core, implementing full CRUD operations with a code-first data model and a SQL Server backend.',
        ],
        step: {
          active: ['client', 'auth', 'ctrl', 'repo', 'ef', 'db', 'swagger'],
          path: ['client', 'auth', 'ctrl', 'repo', 'ef', 'db'],
        },
      },
      {
        kind: 'problem',
        label: 'Problem',
        heading: 'Why this project.',
        body: [],
        step: { active: ['client'], path: ['client', 'auth'] },
        todo: 'TODO(confirm): what you set out to learn or solve with this API.',
      },
      {
        kind: 'decisions',
        label: 'Key decisions',
        heading: 'Clean layers and secured endpoints.',
        body: [
          'The repository pattern and dependency injection keep the architecture clean, testable and maintainable.',
          'JWT-based authentication and role-based authorization secure the endpoints.',
        ],
        step: { active: ['auth', 'ctrl', 'repo'], path: ['client', 'auth', 'ctrl', 'repo'] },
      },
      {
        kind: 'stack',
        label: 'Data and docs',
        heading: 'Code-first data, documented endpoints.',
        body: [
          'EF Core with a code-first model on SQL Server handles persistence. Swagger/OpenAPI documents the endpoints for testing and integration.',
        ],
        step: { active: ['ef', 'db', 'swagger'], path: ['ctrl', 'repo', 'ef', 'db'] },
      },
      {
        kind: 'outcome',
        label: 'Outcome',
        heading: 'What it shows.',
        body: [],
        step: {
          active: ['client', 'auth', 'ctrl', 'repo', 'ef', 'db', 'swagger'],
          path: ['client', 'auth', 'ctrl', 'repo', 'ef', 'db'],
        },
        todo: 'TODO(confirm): results, tests, or what you would change now.',
      },
    ],
    todos: ['TODO(confirm): project year.', 'TODO(confirm): repo link is public and current.'],
  },
  {
    slug: 'chat-room-app',
    index: '04',
    title: 'Chat Room Web App',
    kind: 'personal',
    oneLiner: 'A real-time React chat app with rooms and typing indicators, built on Firebase.',
    role: 'Independent project',
    period: 'TODO(confirm)',
    stack: ['React', 'JavaScript', 'HTML', 'SCSS', 'Material UI', 'Firebase'],
    links: [{ label: 'GitHub', href: 'https://github.com/kunal2801/chat-app' }],
    internal: false,
    diagram: {
      title: 'Message path between two browsers',
      description:
        'Firebase Hosting serves the React app. A message from one browser goes to the Firebase real-time database and is broadcast to everyone in the same room.',
      cols: 3,
      rows: 2,
      nodes: [
        { id: 'a', label: 'Browser A', sub: 'React · Material UI', col: 0, row: 0 },
        { id: 'rtdb', label: 'Real-time database', sub: 'Firebase', col: 1, row: 0 },
        { id: 'b', label: 'Browser B', sub: 'Same room', col: 2, row: 0 },
        { id: 'hosting', label: 'Hosting', sub: 'Firebase', col: 0, row: 1, variant: 'external' },
      ],
      edges: [
        { from: 'hosting', to: 'a', label: 'serves' },
        { from: 'a', to: 'rtdb' },
        { from: 'rtdb', to: 'b', label: 'broadcast' },
      ],
    },
    sections: [
      {
        kind: 'overview',
        label: 'Overview',
        heading: 'Rooms, messages, typing indicators.',
        body: [
          'A real-time chat application in React, with typing indicators and room-based broadcasting.',
        ],
        step: { active: ['a', 'rtdb', 'b', 'hosting'], path: ['a', 'rtdb', 'b'] },
      },
      {
        kind: 'role',
        label: 'Interface',
        heading: 'Responsive on every screen.',
        body: [
          'I designed and implemented responsive interfaces with React, HTML, SCSS and JavaScript, with Material UI, for cross-device compatibility.',
        ],
        step: { active: ['a', 'b'], path: ['a'] },
      },
      {
        kind: 'decisions',
        label: 'Key decisions',
        heading: 'Firebase for real time and hosting.',
        body: [
          'The app is deployed on Firebase, using its real-time database for live updates and its hosting for delivery.',
        ],
        step: { active: ['rtdb', 'hosting'], path: ['hosting', 'a', 'rtdb', 'b'] },
      },
      {
        kind: 'outcome',
        label: 'Outcome',
        heading: 'What it shows.',
        body: [],
        step: { active: ['a', 'rtdb', 'b', 'hosting'], path: ['a', 'rtdb', 'b'] },
        todo: 'TODO(confirm): live URL, usage, or what you learned. The resume claims of "engagement" and "scalability" are unmeasured, so they are left out.',
      },
    ],
    todos: ['TODO(confirm): project year.', 'TODO(confirm): live Firebase URL.'],
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getAdjacentProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}
