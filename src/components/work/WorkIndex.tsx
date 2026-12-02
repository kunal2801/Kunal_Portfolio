'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { RollText } from '@/components/motion/RollText'
import type { Project } from '@/data/types'
import { dur, fmEase } from '@/lib/motion'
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
      <div
        role="group"
        aria-label="Filter projects"
        className="bg-panel border-line mb-8 inline-flex flex-wrap gap-1 rounded-[var(--radius-xs)] border p-1"
      >
        {FILTERS.map((f) => {
          const count =
            f.id === 'all' ? projects.length : projects.filter((p) => p.kind === f.id).length
          const active = filter === f.id
          return (
            <button
              key={f.id}
              type="button"
              aria-label={`${f.label} (${count})`}
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`t-mono roll-host relative inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-xs)] px-3.5 py-1.5 transition-colors ${
                active ? 'text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="work-filter-pill"
                  className="bg-card border-line absolute inset-0 rounded-[var(--radius-xs)] border"
                  transition={{ duration: dur.micro, ease: fmEase.out }}
                />
              ) : null}
              <span className="relative z-10">
                <RollText text={`${f.label} (${count})`} />
              </span>
            </button>
          )
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <WorkTable projects={shown} headingLevel="h2" />
    </div>
  )
}
