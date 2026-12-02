'use client'

import { useEffect, useRef, useState } from 'react'
import { hasFinePointer, prefersReducedMotion } from '@/lib/motion'

/**
 * Lightweight fine-pointer-only floating pill badge (`View`, `Inspect`, `Copy`)
 * when hovering `[data-cursor]` targets. Never replaces or hides the native OS cursor.
 */
export function PointerBadge() {
  const badgeRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)
  const target = useRef({ x: -100, y: -100 })
  const pos = useRef({ x: -100, y: -100 })

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return

    let raf = 0
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.22
      pos.current.y += (target.current.y - pos.current.y) * 0.22
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${pos.current.x + 16}px, ${pos.current.y + 16}px, 0)`
      }
      raf = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
      const hit = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setLabel(hit?.dataset.cursor ?? null)
    }

    const onLeave = () => setLabel(null)

    raf = requestAnimationFrame(tick)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={badgeRef}
      aria-hidden="true"
      data-chapter="dark"
      className={`bg-accent text-on-accent t-mono border-bg pointer-events-none fixed top-0 left-0 z-[130] hidden rounded-[var(--radius-xs)] border px-2.5 py-1 text-xs font-semibold tracking-wider uppercase transition-opacity duration-150 lg:block ${
        label ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {label ?? ''}
    </div>
  )
}
