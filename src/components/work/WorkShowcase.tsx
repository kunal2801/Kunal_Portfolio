'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { useState } from 'react'
import { RollText } from '@/components/motion/RollText'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { ArchitectureDiagram } from '@/components/work/ArchitectureDiagram'
import type { Project } from '@/data/types'
import { dur, fmEase } from '@/lib/motion'
import { isTodo } from '@/lib/site'

/**
 * Sticky-preview + hover-sweep work list (fusing melon.studio's sticky peek & fill sweep
 * with architectural SVG node pipelines).
 */
export function WorkShowcase({ projects }: { projects: Project[] }) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? '')
  const current = projects.find((p) => p.slug === activeSlug) ?? projects[0]

  if (!current) return null

  return (
    <div className="grid-page items-start gap-y-10">
      {/* Left: Sticky interactive system preview (desktop >= 1024px) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="card-surface sticky top-24 p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: dur.micro, ease: fmEase.out }}
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="t-mono text-accent">
                  {current.index} · {current.kind === 'work' ? 'Production' : 'Independent'}
                </span>
                <span className="t-mono text-muted text-[11px]">
                  {current.org ?? 'Personal Build'}
                </span>
              </div>

              <ArchitectureDiagram diagram={current.diagram} variant="thumb" />

              <div className="mt-5">
                <h3 className="text-lg font-medium">{current.title}</h3>
                <p className="text-muted mt-1.5 text-sm leading-relaxed">{current.oneLiner}</p>
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {current.stack.slice(0, 4).map((tech) => (
                  <li
                    key={tech}
                    className="panel-surface t-mono text-muted px-2.5 py-1 text-[11px]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="border-line mt-5 flex items-center justify-between border-t pt-4">
                <TransitionLink
                  href={`/work/${current.slug}`}
                  className="link-u inline-flex items-center gap-1.5 text-sm font-medium"
                >
                  Open case study
                  <ArrowRight className="arrow size-3.5" aria-hidden="true" />
                </TransitionLink>
                {current.internal ? (
                  <span className="t-mono text-muted inline-flex items-center gap-1 text-[11px]">
                    <Lock className="size-3" aria-hidden="true" /> Internal
                  </span>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right: Hover-sweep editorial project rows */}
      <ol className="border-line col-span-full divide-y border-y lg:col-span-7">
        {projects.map((p) => {
          const isCurrent = p.slug === current.slug
          const periodLabel = isTodo(p.period)
            ? p.kind === 'personal'
              ? 'Independent'
              : ''
            : p.period

          return (
            <li
              key={p.slug}
              className={`work-sweep border-line ${isCurrent ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveSlug(p.slug)}
              onFocus={() => setActiveSlug(p.slug)}
            >
              <TransitionLink
                href={`/work/${p.slug}`}
                data-cursor="Open"
                className="roll-host group relative z-10 block p-5 transition-colors sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="t-mono text-accent">{p.index}</span>
                    <span className="t-mono text-muted">
                      {p.kind === 'work' ? 'Production' : 'Independent'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {periodLabel ? <span className="t-mono text-muted">{periodLabel}</span> : null}
                    <ArrowUpRight
                      className="arrow arrow-ne text-muted group-hover:text-accent size-4"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <h3 className="t-h3 mt-3">
                  <RollText text={p.title} />
                </h3>
                <p className="text-muted mt-2 text-[0.9375rem] leading-relaxed">{p.oneLiner}</p>

                {/* Inline diagram preview on mobile/tablet (< 1024px) */}
                <div className="mt-4 lg:hidden">
                  <ArchitectureDiagram diagram={p.diagram} variant="thumb" />
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="panel-surface t-mono text-muted px-2.5 py-1 text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </TransitionLink>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
