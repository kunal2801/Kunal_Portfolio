import { RevealWords } from '@/components/motion/RevealWords'
import { RevealImage } from '@/components/motion/RevealImage'
import { Metric } from '@/components/ui/Metric'
import { Todo } from '@/components/ui/Todo'
import type { CaseSection, Diagram } from '@/data/types'
import { DiagramPath } from './ArchitectureDiagram'

/**
 * Numbered chapters under a hairline: the number and name hold the left margin, the heading
 * comes into focus word by word over the text, and the part of the system the chapter is about
 * sits beside it as a short path.
 */
export function CaseStudy({ diagram, sections }: { diagram: Diagram; sections: CaseSection[] }) {
  return (
    <div>
      {sections.map((s, i) => (
        <article
          key={`${s.kind}-${i}`}
          aria-labelledby={`chapter-${i}`}
          className="case-chapter grid-page gap-y-6"
        >
          <p className="t-label text-muted col-span-full lg:col-span-3">
            <span className="text-fg tabular-nums">{String(i + 1).padStart(2, '0')}</span>
            <span aria-hidden="true"> — </span>
            <span className="sr-only">, </span>
            {s.label}
          </p>

          <div className="col-span-full lg:col-span-5 lg:col-start-4">
            <RevealWords id={`chapter-${i}`} className="t-h2 max-w-[18ch]" text={s.heading} />
            <div className="mt-6 space-y-4">
              {s.body.map((p) => (
                <p key={p} className="measure text-muted leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            {s.metric ? <Metric {...s.metric} className="mt-10" /> : null}
            {s.media?.map((m) => (
              <RevealImage key={m.src} media={m} className="mt-10" />
            ))}
            <Todo>{s.todo}</Todo>
          </div>

          <div className="col-span-full sm:col-span-6 lg:col-span-3 lg:col-start-10">
            <DiagramPath diagram={diagram} step={s.step} />
          </div>
        </article>
      ))}
    </div>
  )
}
