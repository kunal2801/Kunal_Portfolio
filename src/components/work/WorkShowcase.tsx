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
  const activeStep =
    current.sections.find((s) => s.step?.path?.length)?.step ?? current.sections[0]?.step

  return (
    <div className="grid-page items-start gap-y-10">
      {/* Left: Sticky interactive system preview (flat unnested editorial panel, desktop >= 1024px) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="border-line bg-bg sticky top-24 border-y py-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: dur.micro, ease: fmEase.out }}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="t-mono text-accent-text text-xs">
                  {current.index} · {current.kind === 'work' ? 'Production' : 'Independent'}
                </span>
                <span className="t-mono text-muted text-xs">{current.org ?? 'Personal Build'}</span>
              </div>

              <ArchitectureDiagram diagram={current.diagram} step={activeStep} variant="thumb" />

              <div className="mt-4">
                <h3 className="text-lg font-medium">{current.title}</h3>
                <p className="text-muted mt-1 text-sm leading-relaxed">{current.oneLiner}</p>
              </div>

              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                {current.stack.slice(0, 4).map((tech) => (
                  <li key={tech} className="t-mono text-muted text-xs">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="border-line mt-4 flex items-center justify-between border-t pt-3.5">
                <TransitionLink
                  href={`/work/${current.slug}`}
                  className="link-u inline-flex items-center gap-1.5 text-sm font-medium"
                >
                  Open case study
                  <ArrowRight className="arrow size-3.5" aria-hidden="true" />
                </TransitionLink>
                {current.internal ? (
                  <span className="t-mono text-muted inline-flex items-center gap-1 text-xs">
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
                className="roll-host group relative z-10 block px-4 py-3.5 transition-colors sm:px-5 sm:py-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="t-mono text-accent-text work-sweep__flip">{p.index}</span>
                    <span className="t-mono text-muted work-sweep__flip">
                      {p.kind === 'work' ? 'Production' : 'Independent'}
                    </span>
                    {isCurrent ? (
                      <span
                        className="bg-accent inline-block size-1.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <div className="flex items-center gap-3">
                    {periodLabel ? (
                      <span className="t-mono text-muted work-sweep__flip">{periodLabel}</span>
                    ) : null}
                    <ArrowUpRight
                      className="arrow arrow-ne text-muted work-sweep__flip size-4"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <h3 className="t-h3 work-sweep__flip mt-2">
                  <span className="lg:hidden">{p.title}</span>
                  <span className="hidden lg:inline">
                    <RollText text={p.title} />
                  </span>
                </h3>
                <p className="text-muted work-sweep__flip mt-1 line-clamp-2 text-sm leading-relaxed">
                  {p.oneLiner}
                </p>

                {/* Inline diagram preview on mobile/tablet (< 1024px) */}
                <div className="mt-3 lg:hidden">
                  <ArchitectureDiagram
                    diagram={p.diagram}
                    step={p.sections.find((s) => s.step?.path?.length)?.step ?? p.sections[0]?.step}
                    variant="thumb"
                  />
                </div>

                <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
                  {p.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="t-mono text-muted work-sweep__flip text-xs">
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
