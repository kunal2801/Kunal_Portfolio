'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { markIntroDone } from '@/lib/intro'
import { dur, ease } from '@/lib/motion'

/**
 * First-visit intro (≤1.6s, MASTER_PROMPT allows 2.5s). The boot script decides whether it
 * shows (html.is-preloading: first visit in this tab, motion allowed); otherwise this
 * component only signals that the intro is done. The trace draws across the screen once,
 * then the overlay lifts.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const html = document.documentElement
      if (!html.classList.contains('is-preloading')) {
        markIntroDone()
        return
      }
      const finish = () => {
        html.classList.remove('is-preloading')
        try {
          sessionStorage.setItem('kv', '1')
        } catch {}
        markIntroDone()
      }
      gsap
        .timeline({ onComplete: finish })
        .to('.preloader__line', { scaleX: 1, duration: dur.reveal, ease: ease.inout })
        .to('.preloader__label', { opacity: 1, duration: dur.base, ease: ease.out }, 0.25)
        .to(
          root.current,
          { autoAlpha: 0, duration: dur.base, ease: ease.inout },
          dur.intro - dur.base,
        )
    },
    { scope: root },
  )

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="preloader__line" />
      <p className="preloader__label t-mono">Kunal · .NET Developer</p>
    </div>
  )
}
