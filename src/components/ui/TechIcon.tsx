import Image from 'next/image'
import {
  Braces,
  Code2,
  Database,
  KeyRound,
  Layers,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react'

const SVG_ICON_FILES: Record<string, string> = {
  'C#': '/icons/c-sharp.svg',
  'ASP.NET Core MVC': '/icons/dotnet.svg',
  PostgreSQL: '/icons/postgres.svg',
  MySQL: '/icons/mysql.svg',
  React: '/icons/react.svg',
  'Next.js': '/icons/nextjs.svg',
  JavaScript: '/icons/javascript.svg',
  'HTML/CSS': '/icons/html.svg',
  SCSS: '/icons/sass.svg',
  Firebase: '/icons/firebase.svg',
  Docker: '/icons/docker.svg',
  'Git/GitHub': '/icons/github.svg',
  'GitHub Actions': '/icons/github-actions.svg',
  Jira: '/icons/jira.svg',
  'Azure Fundamentals': '/icons/azure.svg',
  'Swagger/OpenAPI': '/icons/swagger.svg',
}

export function TechIcon({ name }: { name: string }) {
  const file = SVG_ICON_FILES[name]
  if (file) {
    return (
      <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-[4px] bg-white/95 p-0.5 shadow-xs">
        <Image
          src={file}
          alt=""
          width={16}
          height={16}
          unoptimized
          className="size-3.5 object-contain"
        />
      </span>
    )
  }

  const props = {
    className: 'size-3.5 shrink-0 text-accent',
    'aria-hidden': true as const,
  }

  switch (name) {
    case 'Material UI':
      return <Layers {...props} />
    case 'LINQ':
      return <Braces {...props} />
    case 'Web API':
    case 'REST':
      return <Server {...props} />
    case 'JWT auth':
      return <KeyRound {...props} />
    case 'Dependency injection':
      return <Workflow {...props} />
    case 'ADO.NET':
    case 'EF Core':
    case 'SQL Server':
    case 'Stored procedures':
    case 'Query optimization':
    case 'Indexing':
      return <Database {...props} />
    case 'CI/CD basics':
    case 'Agile/Scrum':
    case 'Production issue resolution':
      return <Wrench {...props} />
    case 'Unit testing':
      return <ShieldCheck {...props} />
    case 'Computer networks':
      return <Network {...props} />
    case 'OOP':
    case 'SOLID':
      return <Code2 {...props} />
    default:
      return <Terminal {...props} />
  }
}
