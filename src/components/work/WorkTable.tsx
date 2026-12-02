'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { RollText } from '@/components/motion/RollText'
import { TechIcon } from '@/components/ui/TechIcon'
import { TransitionLink } from '@/components/ui/TransitionLink'
import type { Project } from '@/data/types'
import { dur, fmEase } from '@/lib/motion'
import { isTodo } from '@/lib/site'
import { ArchitectureDiagram } from './ArchitectureDiagram'

/**
 * Elevated 2-column architectural case-study cards.
 * Every card stays readable at opacity 1 (no scroll-reveal opacity trap) and embeds its
 * crisp architecture preview directly inside the card panel.
 */
export function WorkTable({
  projects,
  headingLevel = 'h3',
}: {
  projects: Project[]
  headingLevel?: 'h2' | 'h3'
}) {
  const Heading = headingLevel

  return (
    <ol className="grid gap-6 md:grid-cols-2">
      <AnimatePresence mode="popLayout">
        {projects.map((p) => {
          const periodLabel = isTodo(p.period)
            ? p.kind === 'personal'
              ? 'Independent project'
              : ''
            : p.period

          return (
            <motion.li
              key={p.slug}
              layout="position"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: dur.micro, ease: fmEase.out }}
              whileHover={{ y: -2 }}
              className="flex"
            >
              <TransitionLink
                href={`/work/${p.slug}`}
                data-cursor="Inspect"
                className="border-line bg-bg roll-host group hover:border-field flex w-full flex-col justify-between border p-6 transition-colors sm:p-7"
              >
                <div>
                  {/* Meta row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="t-mono text-accent-text">{p.index}</span>
                      <span className="t-mono text-muted">
                        {p.kind === 'work' ? 'Production' : 'Independent'}
                      </span>
                    </div>
                    {periodLabel ? <span className="t-mono text-muted">{periodLabel}</span> : null}
                  </div>

                  {/* Title & summary */}
                  <Heading className="t-h3 mt-4">{p.title}</Heading>
                  <p className="text-muted mt-2.5 line-clamp-2 text-[0.9375rem] leading-relaxed">
                    {p.oneLiner}
                  </p>

                  {/* Embedded system preview */}
                  <div className="mt-5">
                    <ArchitectureDiagram
                      diagram={p.diagram}
                      step={
                        p.sections.find((s) => s.step?.path?.length)?.step ?? p.sections[0]?.step
                      }
                      variant="thumb"
                    />
                  </div>
                </div>

                {/* Stack tags & footer link */}
                <div className="mt-6 space-y-4">
                  <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
                    {p.stack.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="t-mono text-muted inline-flex items-center gap-1.5 text-xs"
                      >
                        <TechIcon name={tech} />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-line flex items-center justify-between border-t pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                      <RollText text="Read case study" />
                      <ArrowRight className="arrow size-4" aria-hidden="true" />
                    </span>

                    {p.internal ? (
                      <span className="t-mono text-muted inline-flex items-center gap-1 text-xs">
                        <Lock className="size-3" aria-hidden="true" />
                        Internal system
                      </span>
                    ) : p.links[0] ? (
                      <span className="t-mono text-muted inline-flex items-center gap-1 text-xs">
                        {p.links[0].label}
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </span>
                    ) : null}
                  </div>
                </div>
              </TransitionLink>
            </motion.li>
          )
        })}
      </AnimatePresence>
    </ol>
  )
}
