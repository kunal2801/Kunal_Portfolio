'use client'

import { useState } from 'react'
import type { Project } from '@/data/types'
import { WorkTable } from './WorkTable'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'work', label: 'Work' },
  { id: 'personal', label: 'Personal' },
] as const

type FilterId = (typeof FILTERS)[number]['id']

export function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<FilterId>('all')
  const shown = filter === 'all' ? projects : projects.filter((p) => p.kind === filter)

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const count =
            f.id === 'all' ? projects.length : projects.filter((p) => p.kind === f.id).length
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className="tag t-mono aria-pressed:bg-fg aria-pressed:text-bg min-h-11"
            >
              {f.label} ({count})
            </button>
          )
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <WorkTable key={filter} projects={shown} headingLevel="h2" />
    </div>
  )
}
