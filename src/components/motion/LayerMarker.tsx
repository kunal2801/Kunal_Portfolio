'use client'

import { useEffect, useRef } from 'react'
import { onceInView } from '@/lib/inview'

type Props = { layer: number; label: string; className?: string }

/** A node on the trace plus its mono label ("L2 / DATA"). The node fills as it passes 60%. */
export function LayerMarker({ layer, label, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !document.documentElement.classList.contains('motion')) return
    return onceInView(el, () => el.classList.add('is-lit'), '0px 0px -40% 0px')
  }, [])

  return (
    <div ref={ref} className={`marker t-mono ${className}`}>
      <span className="marker__node" aria-hidden="true" />
      <span>
        <span className="t-muted">L{layer} /</span> {label}
      </span>
    </div>
  )
}
