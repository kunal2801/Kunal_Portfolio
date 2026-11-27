import type { ExperienceItem } from './types'

export const experience: ExperienceItem[] = [
  {
    period: 'Feb 2024 – Present',
    title: 'Software Developer',
    org: 'Global Checks AI Private Limited (BLYD GROUP)',
    kind: 'work',
    points: [
      'Engineered ASP.NET Core MVC modules and RESTful Web APIs in C#, integrating ADO.NET and LINQ-based business logic to improve application functionality by 15%.',
      'Built the core platform modules LIS PathShala, LIS Sathi and Category Tracking on ADO.NET data layers and stored procedures, streamlining workflow reporting for operations teams.',
      'Optimized SQL Server stored procedures, queries and indexing strategies accessed via ADO.NET, cutting retrieval latency by 20%.',
      'Contributing to an active database migration from SQL Server to PostgreSQL, adapting data access layers and stored procedure logic for cross-platform compatibility.',
      'Resolved production issues within Agile stand-ups and Jira-tracked sprints, supporting consistent on-time deployments.',
    ],
  },
  {
    period: 'Aug 2019 – Jul 2023',
    title: 'B.Tech, Computer Science and Engineering',
    org: 'Dronacharya College of Engineering',
    location: 'Farukh Nagar, Gurgaon',
    kind: 'education',
    points: [],
  },
]

export const certifications = ['Microsoft Certified: Azure AI Fundamentals']

export const training = [
  'J.P. Morgan Software Engineering Job Simulation (Forage)',
  'Internshala ReactJS Industrial Training',
  'freeCodeCamp Responsive Web Design',
]
