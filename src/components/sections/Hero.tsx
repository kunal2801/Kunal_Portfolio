import { ArrowUpRight } from 'lucide-react'
import { MaskedLines } from '@/components/motion/MaskedLines'
import { PainterlyField } from '@/components/motion/PainterlyField'
import { RollText } from '@/components/motion/RollText'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { HeroStackTabs } from './HeroStackTabs'

const PEEK_TITLE: Record<string, string> = {
  'lis-platform-modules': 'LIS platform modules',
  'query-performance-postgres-migration': 'Query tuning & PostgreSQL migration',
}

const PEEK_META: Record<string, string> = {
  'lis-platform-modules': 'ASP.NET Core · ADO.NET · +15%',
  'query-performance-postgres-migration': 'SQL Server · −20% latency',
}

export function Hero() {
  const peekProjects = projects.slice(0, 2)

  return (
    <section
      id="act-01"
      data-chapter="dark"
      aria-labelledby="hero-title"
      className="hero bg-bg text-fg relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip"
    >
      <PainterlyField showToggle={false} className="opacity-90" />
      <div className="film-grain pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      {/* Continuous 4-column 1px architectural registration seams */}
      <div className="arch-lines shell z-[2]" aria-hidden="true">
        <div className="arch-lines__grid">
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
        </div>
      </div>

      {/* Main monumental darkroom composition */}
      <div className="shell relative z-10 flex flex-1 flex-col justify-center py-8 sm:py-10 lg:py-12">
        <div className="grid-page items-center gap-y-6 lg:items-end lg:gap-y-8">
          <div className="col-span-full lg:col-span-7">
            <MaskedLines
              as="h1"
              id="hero-title"
              className="text-[clamp(3.85rem,10.5vw,9.5rem)] leading-[0.86] font-bold tracking-[-0.055em]"
              lines={[{ text: profile.name, italic: '.', tight: true }]}
            />
            <p className="text-fg/80 mt-4 max-w-[46ch] text-[clamp(1rem,1.45vw,1.3125rem)] leading-[1.42] sm:mt-5">
              Full-stack software developer engineering React and Next.js interfaces, ASP.NET Core
              APIs, and −20% lower-latency SQL data layers.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-5">
              <TransitionLink
                href="/work"
                data-cursor="Archive"
                className="link-u roll-host inline-flex items-center gap-1.5 text-sm font-medium"
              >
                <RollText text={`Selected work (${projects.length})`} />
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </TransitionLink>
              <span className="t-mono text-muted flex items-center gap-2 text-xs">
                <span className="bg-accent inline-block size-2 shrink-0" aria-hidden="true" />
                {profile.employer} · Open to {profile.openTo}
              </span>
            </div>
          </div>

          <div className="col-span-full lg:col-span-5">
            <HeroStackTabs />
          </div>
        </div>
      </div>

      {/* Integrated warm bone-paper work-peek band docked inside first viewport */}
      <div
        data-chapter="light"
        className="bg-bg text-fg border-line relative z-10 border-t"
        aria-label="Featured systems preview"
      >
        <div className="shell grid grid-cols-1 divide-y divide-[var(--line)] md:grid-cols-2 md:divide-x md:divide-y-0">
          {peekProjects.map((project) => (
            <TransitionLink
              key={project.slug}
              href={`/work/${project.slug}`}
              data-cursor="Open"
              className="work-sweep group flex items-baseline justify-between gap-3 py-3 md:px-4 md:py-4 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex min-w-0 items-baseline gap-2.5">
                <span className="t-mono text-accent-text work-sweep__flip shrink-0 text-xs">
                  {project.index}
                </span>
                <span className="work-sweep__flip text-base font-semibold tracking-[-0.02em] lg:text-[17px]">
                  {PEEK_TITLE[project.slug] ?? project.title}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="t-mono text-muted work-sweep__flip hidden text-xs sm:inline">
                  {PEEK_META[project.slug] ?? project.stack.slice(0, 2).join(' · ')}
                </span>
                <ArrowUpRight
                  className="arrow arrow-ne text-muted work-sweep__flip size-4"
                  aria-hidden="true"
                />
              </div>
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  )
}
