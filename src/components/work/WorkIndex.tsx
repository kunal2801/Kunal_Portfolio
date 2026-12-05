'use client'

import { Lock } from 'lucide-react'
import { useState } from 'react'
import { Morph, projectTitleName } from '@/components/motion/Morph'
import { GlassSegmented } from '@/components/ui/GlassSegmented'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { ArchitectureDiagram } from '@/components/work/ArchitectureDiagram'
import type { Project } from '@/data/types'
import { yearSpan } from '@/lib/format'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'work', label: 'Production' },
  { id: 'personal', label: 'Independent' },
] as const

type FilterId = (typeof FILTERS)[number]['id']

/** Every case study as a tile in a two-up grid: the system's diagram, then its name and year. */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<FilterId>('all')
  const shown = filter === 'all' ? projects : projects.filter((p) => p.kind === filter)

  return (
    <div>
      <div className="mb-10">
        <GlassSegmented
          label="Filter projects"
          size="md"
          controls="work-list"
          options={FILTERS.map((f) => ({
            value: f.id,
            label: f.label,
            count:
              f.id === 'all' ? projects.length : projects.filter((p) => p.kind === f.id).length,
          }))}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <ul id="work-list" className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        {shown.map((p) => {
          const step = p.sections.find((s) => s.step?.path?.length)?.step ?? p.sections[0]?.step
          const years = yearSpan(p.period)
          return (
            <li key={p.slug}>
              <TransitionLink href={`/work/${p.slug}`} className="work-card group block">
                <span className="work-card__media card-surface">
                  <ArchitectureDiagram diagram={p.diagram} step={step} variant="thumb" />
                </span>
                <span className="mt-5 flex items-baseline justify-between gap-4">
                  <Morph name={projectTitleName(p.slug)}>
                    <h2 className="work-card__title">{p.title}</h2>
                  </Morph>
                  {years ? (
                    <span className="text-muted shrink-0 text-sm tabular-nums">{years}</span>
                  ) : null}
                </span>
                <span className="text-muted mt-1.5 flex items-center gap-1.5">
                  {p.internal ? <Lock className="size-3.5" aria-label="Internal work" /> : null}
                  {p.org ?? 'Independent build'}
                </span>
              </TransitionLink>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
