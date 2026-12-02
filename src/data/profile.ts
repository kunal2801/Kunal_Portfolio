import type { Profile } from './types'

export const profile: Profile = {
  name: 'Kunal',
  title: 'Full-Stack Dev',
  jobTitle: 'Software Developer',
  employer: 'Global Checks AI (BLYD Group)',
  location: 'Gurugram, India',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
  heroLine: 'I build React interfaces, ASP.NET Core APIs, and fast SQL data layers.',
  heroMeta: 'Full-Stack & .NET Developer · Global Checks AI',
  shortBio:
    'Kunal is a full-stack software developer in Gurugram building web applications with React, Next.js, ASP.NET Core, C#, and SQL.',
  bio: [
    "I'm Kunal, a full-stack software developer with 2+ years of experience building API-driven web applications with React, Next.js, ASP.NET Core, C#, and SQL Server.",
    "At Global Checks AI (BLYD Group) I build platform modules and RESTful APIs, tune stored procedures and indexes (cutting data-retrieval latency by 20%), and I'm currently helping migrate the platform from SQL Server to PostgreSQL.",
    'On my own projects I work with EF Core, React, and Firebase.',
  ],
  email: 'work.kunal.s@gmail.com',
  links: {
    github: { label: 'GitHub', href: 'https://github.com/kunal2801' },
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kunal2801' },
  },
  openTo: 'select freelance & engineering work',
  headshot: {
    src: '/images/kunal-portrait.webp',
    alt: 'Studio monochrome portrait of Kunal',
    width: 800,
    height: 1000,
  },
  todos: [],
}
