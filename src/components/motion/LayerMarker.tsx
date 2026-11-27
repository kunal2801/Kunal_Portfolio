'use client'

import { useRef } from 'react'
import { ScrollTrigger, useGSAP } from '@/lib/gsap'

type Props = { layer: number; label: string; className?: string }

/** A node on the trace plus its mono label ("L2 / DATA"). The node fills as it passes 60%. */
export function LayerMarker({ layer, label, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!ref.current || !document.documentElement.classList.contains('motion')) return
    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 60%',
      toggleClass: 'is-lit',
      once: true,
    })
  })

  return (
    <div ref={ref} className={`marker t-mono ${className}`}>
      <span className="marker__node" aria-hidden="true" />
      <span>
        <span className="t-muted">L{layer} /</span> {label}
      </span>
    </div>
  )
}
