'use client'

import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { whenIdle } from '@/lib/idle'

/**
 * Signature #1: the request trace. A 1px base line runs the full height of <main>; the
 * 2px accent line draws over it with scroll. Without motion it is simply fully drawn.
 */
export function Trace() {
  const line = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useGSAP(
    (_ctx, contextSafe) => {
      if (!line.current || !document.documentElement.classList.contains('motion')) return
      // CSS already starts the line at scaleY(0) under html.motion; the scrub is wired up
      // when the main thread is idle so it stays out of hydration.
      const setup = contextSafe!(() => {
        const main = document.getElementById('main')
        gsap.fromTo(
          line.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: main, start: 'top top', end: 'bottom bottom', scrub: true },
          },
        )
      })
      return whenIdle(setup)
    },
    { dependencies: [pathname], revertOnUpdate: true },
  )

  return (
    <div className="trace" aria-hidden="true">
      <div className="trace__inner">
        <div className="trace__base" />
        <div ref={line} className="trace__line" />
      </div>
    </div>
  )
}
