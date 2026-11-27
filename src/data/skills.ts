import type { SkillGroup } from './types'

/**
 * Ordered top (closest to the user) to bottom (closest to the data), matching the
 * "Down the Stack" concept. Items exactly as on the resume, regrouped; none added.
 */
export const skills: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'React', evidence: 'used' },
      { name: 'JavaScript', evidence: 'used' },
      { name: 'HTML/CSS', evidence: 'used' },
      { name: 'SCSS', evidence: 'used' },
      { name: 'Material UI', evidence: 'used' },
      { name: 'Next.js', evidence: 'listed' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'C#', evidence: 'used' },
      { name: 'ASP.NET Core MVC', evidence: 'used' },
      { name: 'Web API', evidence: 'used' },
      { name: 'ADO.NET', evidence: 'used' },
      { name: 'EF Core', evidence: 'used' },
      { name: 'LINQ', evidence: 'used' },
      { name: 'REST', evidence: 'used' },
      { name: 'JWT auth', evidence: 'used' },
      { name: 'Dependency injection', evidence: 'used' },
      { name: 'Swagger/OpenAPI', evidence: 'used' },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    items: [
      { name: 'SQL Server', evidence: 'used' },
      { name: 'Stored procedures', evidence: 'used' },
      { name: 'Query optimization', evidence: 'used' },
      { name: 'Indexing', evidence: 'used' },
      { name: 'PostgreSQL', evidence: 'used' },
      { name: 'Firebase', evidence: 'used' },
      { name: 'MySQL', evidence: 'listed' },
    ],
  },
  {
    id: 'delivery',
    label: 'Delivery',
    items: [
      { name: 'Git/GitHub', evidence: 'used' },
      { name: 'Jira', evidence: 'used' },
      { name: 'Agile/Scrum', evidence: 'used' },
      { name: 'Production issue resolution', evidence: 'used' },
      { name: 'GitHub Actions', evidence: 'listed' },
      { name: 'CI/CD basics', evidence: 'listed' },
      { name: 'Docker', evidence: 'listed' },
      { name: 'Unit testing', evidence: 'listed' },
      { name: 'Azure Fundamentals', evidence: 'listed' },
    ],
  },
  {
    id: 'foundations',
    label: 'Foundations',
    items: [
      { name: 'OOP', evidence: 'listed' },
      { name: 'SOLID', evidence: 'listed' },
      { name: 'DBMS', evidence: 'listed' },
      { name: 'Operating systems', evidence: 'listed' },
      { name: 'Computer networks', evidence: 'listed' },
    ],
  },
]
