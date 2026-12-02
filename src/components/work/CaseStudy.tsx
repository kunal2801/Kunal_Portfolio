'use client'

import { Grid3X3 } from 'lucide-react'
import { useRef, useState } from 'react'
import { RevealImage } from '@/components/motion/RevealImage'
import { RollText } from '@/components/motion/RollText'
import { Metric } from '@/components/ui/Metric'
import { Todo } from '@/components/ui/Todo'
import type { CaseSection, Diagram } from '@/data/types'
import { ScrollTrigger, useGSAP } from '@/lib/gsap'
import { ArchitectureDiagram, DiagramPath } from './ArchitectureDiagram'

/**
 * Chapters scroll on the right while the architecture diagram stays sticky on the left (≥1024px).
 * Visitors can scroll naturally, click a step pill to jump/inspect any architecture state, or toggle
 * the Execution Trace coordinate grid overlay.
 */
export function CaseStudy({ diagram, sections }: { diagram: Diagram; sections: CaseSection[] }) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [showGrid, setShowGrid] = useState(false)

  useGSAP(
    () => {
      const chapters = root.current?.querySelectorAll<HTMLElement>('[data-case-chapter]') ?? []
      chapters.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 58%',
          end: 'bottom 58%',
          onToggle: (self) => {
            if (self.isActive) setActive(i)
          },
        })
      })
    },
    { scope: root },
  )

  const jumpToChapter = (index: number) => {
    setActive(index)
    const target = root.current?.querySelectorAll<HTMLElement>('[data-case-chapter]')[index]
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div ref={root} className="grid-page gap-y-0">
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-[max(6rem,calc(50svh-17rem))] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="t-mono t-muted">{diagram.title}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-pressed={showGrid}
                data-cursor={showGrid ? 'Grid Off' : 'Trace'}
                onClick={() => setShowGrid((v) => !v)}
                className={`t-mono roll-host inline-flex min-h-8 items-center gap-1.5 rounded-[var(--radius-xs)] border px-2.5 py-1 text-xs transition-colors ${
                  showGrid
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-line bg-panel text-muted hover:border-field hover:text-fg'
                }`}
              >
                <Grid3X3 className="size-3.5" aria-hidden="true" />
                <RollText text={showGrid ? 'Trace: On' : 'Execution trace'} />
              </button>
              <p className="t-mono text-accent-text" aria-live="polite">
                {String(active + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
              </p>
            </div>
          </div>

          <ArchitectureDiagram
            diagram={diagram}
            step={sections[active]?.step}
            showGrid={showGrid}
          />

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Architecture steps">
            {sections.map((s, i) => {
              const isCurrent = active === i
              return (
                <button
                  key={`${s.kind}-${i}`}
                  type="button"
                  onClick={() => jumpToChapter(i)}
                  className={`t-mono roll-host rounded-[var(--radius-xs)] border px-2.5 py-1.5 text-xs transition-colors ${
                    isCurrent
                      ? 'border-accent bg-card text-fg'
                      : 'border-line text-muted hover:border-field hover:text-fg'
                  }`}
                >
                  <RollText text={`${String(i + 1).padStart(2, '0')} · ${s.label}`} />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="col-span-full lg:col-span-5 lg:col-start-8">
        {sections.map((s, i) => (
          <article
            key={`${s.kind}-${i}`}
            data-case-chapter=""
            aria-labelledby={`chapter-${i}`}
            className="border-line border-t py-12 first:border-t-0 first:pt-0 lg:flex lg:min-h-[65svh] lg:flex-col lg:justify-center"
          >
            <h2 id={`chapter-${i}`} className="t-h3">
              {s.heading}
            </h2>
            <p className="t-mono text-accent-text mt-2">
              {String(i + 1).padStart(2, '0')} · {s.label}
            </p>
            <div className="lg:hidden">
              <DiagramPath diagram={diagram} step={s.step} />
            </div>
            <div className="mt-4 space-y-4">
              {s.body.map((p) => (
                <p key={p} className="measure text-muted">
                  {p}
                </p>
              ))}
            </div>
            {s.metric ? <Metric {...s.metric} className="mt-8" /> : null}
            {s.media?.map((m) => (
              <RevealImage key={m.src} media={m} className="mt-8" />
            ))}
            <Todo>{s.todo}</Todo>
          </article>
        ))}
      </div>
    </div>
  )
}
