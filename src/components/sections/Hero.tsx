import { ArrowUpRight } from 'lucide-react'
import { MaskedLines } from '@/components/motion/MaskedLines'
import { PainterlyField } from '@/components/motion/PainterlyField'
import { Reveal } from '@/components/motion/Reveal'
import { RollText } from '@/components/motion/RollText'
import { LocalTime } from '@/components/ui/LocalTime'
import { TechIcon } from '@/components/ui/TechIcon'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { HeroWorkbench } from './HeroWorkbench'

const MARQUEE_STACK = [
  'ASP.NET Core MVC',
  'C#',
  'SQL Server',
  'PostgreSQL',
  'EF Core',
  'ADO.NET',
  'Swagger/OpenAPI',
  'Docker',
  'GitHub Actions',
  'React',
  'Next.js',
  'Firebase',
  'Azure Fundamentals',
]

export function Hero() {
  return (
    <section
      id="act-01"
      data-chapter="dark"
      aria-labelledby="hero-title"
      className="bg-bg text-fg volumetric-glow relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden pt-[clamp(2rem,5svh,4rem)] pb-6"
    >
      {/* Film grain & architectural 1px vertical column lines */}
      <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="arch-lines" aria-hidden="true">
        <div className="shell arch-lines__grid">
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
        </div>
      </div>

      <div className="shell relative z-10 flex flex-1 flex-col justify-center">
        <div className="grid-page items-center gap-y-10">
          {/* Left: Figma-style metric bounding box, optical blur-to-sharp display headline, CTAs */}
          <div className="col-span-full flex flex-col justify-center lg:col-span-5">
            {/* Selection-bounds status badge (inspired by justkamalthings.com) */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="border-accent/60 bg-card/80 relative inline-flex items-center gap-2 border px-3 py-1.5">
                <span className="bg-accent absolute -top-1 -left-1 size-2" aria-hidden="true" />
                <span className="bg-accent absolute -top-1 -right-1 size-2" aria-hidden="true" />
                <span className="bg-accent absolute -bottom-1 -left-1 size-2" aria-hidden="true" />
                <span className="bg-accent absolute -right-1 -bottom-1 size-2" aria-hidden="true" />
                <span className="bg-accent inline-block size-1.5 rounded-full" aria-hidden="true" />
                <span className="t-mono text-fg text-[11px]">
                  −20% RETRIEVAL LATENCY · .NET &amp; SQL
                </span>
              </div>
            </div>

            <MaskedLines
              as="h1"
              id="hero-title"
              className="t-statement max-w-[14ch]"
              lines={[
                { text: 'APIs & SQL' },
                { text: 'layers built' },
                { text: 'for', italic: 'speed.' },
              ]}
            />

            <Reveal trigger="load" delay={0.18} className="mt-6 space-y-6">
              <p className="t-lead text-muted measure">
                {profile.name} — Software Developer at Global Checks AI. Engineering ASP.NET Core
                APIs, ADO.NET data layers, and SQL Server to PostgreSQL migrations.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <TransitionLink href="/work" className="btn roll-host" data-cursor="Explore">
                  <RollText text="Explore work" />
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </TransitionLink>
                <TransitionLink
                  href="/contact"
                  className="btn btn-secondary roll-host"
                  data-cursor="Brief"
                >
                  <RollText text="Start a brief" />
                </TransitionLink>
              </div>

              <div className="border-line flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t pt-5">
                <p className="t-mono text-muted">
                  {profile.location} ·{' '}
                  <LocalTime timeZone={profile.timeZone} label={profile.timeZoneLabel} />
                </p>

                <ul className="flex flex-wrap items-center gap-5" aria-label="Contact links">
                  <li>
                    <a
                      href={`mailto:${profile.email}`}
                      className="roll-host text-sm font-medium"
                      data-cursor="Mail"
                    >
                      <RollText text="Email" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.links.github.href}
                      className="roll-host inline-flex items-center gap-1 text-sm font-medium"
                      rel="me noopener"
                      target="_blank"
                      data-cursor="GitHub"
                    >
                      <RollText text="GitHub" />
                      <ArrowUpRight className="arrow arrow-ne size-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.links.linkedin.href}
                      className="roll-host inline-flex items-center gap-1 text-sm font-medium"
                      rel="me noopener"
                      target="_blank"
                      data-cursor="LinkedIn"
                    >
                      <RollText text="LinkedIn" />
                      <ArrowUpRight className="arrow arrow-ne size-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right: Volumetric Shader Stage holding interactive Workbench */}
          <Reveal trigger="load" delay={0.22} className="col-span-full lg:col-span-7">
            <PainterlyField className="border-line rounded-[var(--radius-lg)] border p-3.5 shadow-2xl sm:p-5">
              <HeroWorkbench />
            </PainterlyField>
          </Reveal>
        </div>
      </div>

      {/* Bottom tech stack infinite marquee */}
      <div className="border-line bg-surface/40 relative z-10 mt-8 border-y py-3">
        <div className="marquee-wrap overflow-hidden">
          <div className="marquee-track flex items-center gap-8 pr-8">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="t-mono text-muted inline-flex shrink-0 items-center gap-2 text-xs"
              >
                <TechIcon name={tech} />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
