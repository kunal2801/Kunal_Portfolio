'use client'

import { Grid3X3 } from 'lucide-react'
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import type { Diagram, DiagramStep } from '@/data/types'
import { ArchitectureDiagram } from './ArchitectureDiagram'

/** The case study's lead image: the whole system, with the request travelling through it. */
export function CaseHero({ diagram, step }: { diagram: Diagram; step?: DiagramStep }) {
  const [showGrid, setShowGrid] = useState(false)
  return (
    <div className="card-surface space-y-5 p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold">{diagram.title}</p>
        <GlassButton
          material="tinted"
          size="sm"
          aria-pressed={showGrid}
          onClick={() => setShowGrid((v) => !v)}
          icon={<Grid3X3 aria-hidden="true" />}
          iconPosition="start"
          className={showGrid ? 'bg-fg text-bg' : 'bg-panel text-fg'}
        >
          Trace grid
        </GlassButton>
      </div>
      <ArchitectureDiagram diagram={diagram} step={step} showGrid={showGrid} />
    </div>
  )
}
