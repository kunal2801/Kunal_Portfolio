'use client'

import { useRef, useState } from 'react'
import { RevealImage } from '@/components/motion/RevealImage'
import { Metric } from '@/components/ui/Metric'
import { Todo } from '@/components/ui/Todo'
import type { CaseSection, Diagram } from '@/data/types'
import { ScrollTrigger, useGSAP } from '@/lib/gsap'
import { ArchitectureDiagram, DiagramPath } from './ArchitectureDiagram'

/**
 * Chapters scroll on the right while the diagram stays pinned on the left (≥1024px).
 * Each chapter that reaches the middle of the viewport becomes the active step.
 * Below 1024px there is no pinning: each chapter shows its own step as a vertical path.
 */
export function CaseStudy({ diagram, sections }: { diagram: Diagram; sections: CaseSection[] }) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useGSAP(
    (_ctx, contextSafe) => {
      // Step tracking only matters once the reader scrolls, so set it up when the main
      // thread is idle instead of during hydration.
      const setup = contextSafe!(() => {
        const chapters = root.current?.querySelectorAll<HTMLElement>('[data-chapter]') ?? []
        chapters.forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 60%',
            end: 'bottom 60%',
            onToggle: (self) => {
              if (self.isActive) setActive(i)
            },
          })
        })
      })
      const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200))
      const cancel = window.cancelIdleCallback ?? window.clearTimeout
      const id = idle(setup)
      return () => cancel(id)
    },
    { scope: root },
  )

  return (
    <div ref={root} className="grid-page gap-y-0">
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-[max(6rem,calc(50svh-18rem))]">
          <p className="t-mono t-muted mb-4">{diagram.title}</p>
          <ArchitectureDiagram diagram={diagram} step={sections[active]?.step} />
          <p className="t-mono t-muted mt-4" aria-live="polite">
            Step {active + 1} / {sections.length} · {sections[active]?.label}
          </p>
        </div>
      </div>

      <div className="col-span-full lg:col-span-5 lg:col-start-8">
        {sections.map((s, i) => (
          <article
            key={`${s.kind}-${i}`}
            data-chapter=""
            aria-labelledby={`chapter-${i}`}
            className="border-line border-t py-12 first:border-t-0 first:pt-0 lg:flex lg:min-h-[70svh] lg:flex-col lg:justify-center"
          >
            <p className="t-mono t-muted">
              {String(i + 1).padStart(2, '0')} · {s.label}
            </p>
            <h2 id={`chapter-${i}`} className="t-h3 mt-3">
              {s.heading}
            </h2>
            <div className="lg:hidden">
              <DiagramPath diagram={diagram} step={s.step} />
            </div>
            <div className="mt-5 space-y-4">
              {s.body.map((p) => (
                <p key={p} className="measure">
                  {p}
                </p>
              ))}
            </div>
            {s.metric ? <Metric {...s.metric} className="mt-10" /> : null}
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
