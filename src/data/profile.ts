import type { Profile } from './types'

export const profile: Profile = {
  name: 'Kunal',
  todoFullName: 'TODO(confirm): the resume gives only "KUNAL". Add a surname if wanted.',
  title: '.NET Developer',
  jobTitle: 'Software Developer',
  employer: 'Global Checks AI (BLYD Group)',
  location: 'Gurugram, India',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
  // [inferred] framing of the resume's 20% latency result. Approved direction, Phase 0 option A.
  heroLine: 'I build the APIs and data layers that keep products fast.',
  heroMeta: '.NET developer at Global Checks AI',
  shortBio:
    'Kunal is a .NET Core developer in Gurugram building API-driven applications with ASP.NET Core, C# and SQL Server, with React on the front end.',
  bio: [
    "I'm Kunal, a .NET Core developer with 2+ years of experience building full-stack, API-driven applications with ASP.NET Core, C# and SQL Server.",
    "At Global Checks AI (BLYD Group) I build platform modules and RESTful APIs, tune stored procedures and indexes (cutting data-retrieval latency by 20%), and I'm currently helping migrate the platform from SQL Server to PostgreSQL.",
    // [inferred] "own projects" from "independent API development" on the resume.
    'On my own projects I work with EF Core, React and Firebase.',
  ],
  email: 'work.kunal.s@gmail.com',
  links: {
    github: { label: 'GitHub', href: 'https://github.com/kunal2801' },
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kunal2801' },
  },
  openTo: null,
  todos: [
    'TODO(confirm): "Open to" status (full-time / freelance / both).',
    'TODO(confirm): lead title ".NET Developer" vs "Software Developer".',
    'TODO(confirm): OK to show "Gurugram, India" and local time.',
    'TODO(confirm): publish email, GitHub and LinkedIn (phone is never published).',
  ],
}
