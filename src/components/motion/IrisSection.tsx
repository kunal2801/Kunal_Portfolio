'use client'

import { useRef, useState, type ReactNode } from 'react'
import { ScrollTrigger, useGSAP } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'

type Props = {
  id?: string
  labelledBy?: string
  className?: string
  children: ReactNode
}

/**
 * Dealt Moment #2: iris-opens.
 * Clears an inset light cover through an expanding circle with a cyan hairline ring
 * into the dark Data Engine chapter as the visitor scrolls.
 */
export function IrisSection({ id, labelledBy, className = '', children }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  useGSAP(
    () => {
      const sec = sectionRef.current
      const stage = stageRef.current
      if (!sec || !stage || prefersReducedMotion()) return
      if (window.innerWidth < 768) return

      const update = () => {
        const sr = stage.getBoundingClientRect()
        const vh = window.innerHeight
        const u = Math.min(1, Math.max(0, (vh * 0.95 - sr.top) / (vh * 0.65)))
        const t = 1 - (1 - u) * (1 - u)
        const cx = sr.width * 0.5
        const v0 = Math.max(0, sr.top)
        const v1 = Math.min(vh, sr.bottom)
        const cy = v0 - sr.top + Math.max(0, v1 - v0) * 0.5
        const maxR = Math.hypot(Math.max(cx, sr.width - cx), Math.max(cy, sr.height - cy)) + 4
        const rad = t * maxR

        sec.style.setProperty('--iris-cx', `${cx.toFixed(1)}px`)
        sec.style.setProperty('--iris-cy', `${cy.toFixed(1)}px`)
        sec.style.setProperty('--iris-r', `${rad.toFixed(1)}px`)
        setIsOpen(t >= 0.995)
      }

      update()
      const st = ScrollTrigger.create({
        trigger: sec,
        start: 'top bottom',
        end: 'top 15%',
        scrub: true,
        onUpdate: update,
      })

      return () => st.kill()
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      data-chapter="dark"
      id={id}
      aria-labelledby={labelledBy}
      className={`section-band iris-section volumetric-glow ${isOpen ? 'is-open' : ''} ${className}`}
    >
      <div ref={stageRef} className="iris-stage" aria-hidden="true">
        <div className="iris-cover" />
        <div className="iris-ring" />
      </div>
      <div className="arch-lines shell z-[1]" aria-hidden="true">
        <div className="arch-lines__grid">
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
        </div>
      </div>
      <div className="shell relative z-10">{children}</div>
    </section>
  )
}
