import {
  Activity,
  Braces,
  Cloud,
  Code2,
  Compass,
  Container,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  KeyRound,
  Layers,
  Network,
  Palette,
  Play,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react'

/**
 * Unified monochrome stroke glyph set across stack bands and case studies.
 * Inheriting stroke intensity cleanly lets primary (`used`) skills pop while `listed` skills recede.
 */
export function TechIcon({ name }: { name: string }) {
  const props = {
    className: 'tech-icon size-3.5 shrink-0',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  }

  switch (name) {
    case 'React':
    case 'JavaScript':
    case 'TypeScript':
      return <Code2 {...props} />
    case 'Next.js':
      return <Compass {...props} />
    case 'HTML/CSS':
      return <FileCode2 {...props} />
    case 'SCSS':
      return <Palette {...props} />
    case 'Material UI':
      return <Layers {...props} />
    case 'C#':
    case 'LINQ':
      return <Braces {...props} />
    case 'ASP.NET Core':
    case 'ASP.NET Core MVC':
    case 'Web API':
    case 'REST':
      return <Server {...props} />
    case 'JWT auth':
      return <KeyRound {...props} />
    case 'Dependency injection':
      return <Workflow {...props} />
    case 'Swagger/OpenAPI':
      return <Activity {...props} />
    case 'ADO.NET':
    case 'EF Core':
    case 'SQL Server':
    case 'PostgreSQL':
    case 'MySQL':
    case 'Stored procedures':
    case 'Query optimization':
    case 'Indexing':
      return <Database {...props} />
    case 'Firebase':
      return <Flame {...props} />
    case 'Git/GitHub':
      return <GitBranch {...props} />
    case 'GitHub Actions':
      return <Play {...props} />
    case 'Docker':
      return <Container {...props} />
    case 'Azure':
    case 'Azure Fundamentals':
      return <Cloud {...props} />
    case 'Jira':
    case 'Agile/Scrum':
    case 'CI/CD basics':
    case 'Production issue resolution':
      return <Wrench {...props} />
    case 'Unit testing':
      return <ShieldCheck {...props} />
    case 'Computer networks':
      return <Network {...props} />
    case 'OOP':
    case 'SOLID':
    default:
      return <Terminal {...props} />
  }
}
