'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { dur, ease, hasFinePointer, prefersReducedMotion } from '@/lib/motion'

const MAX_PULL = 6

/** Gently pulls its child toward the pointer (max 6px). Fine pointers only, never with reduced motion. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current
      if (!el || !hasFinePointer() || prefersReducedMotion()) return
      const xTo = gsap.quickTo(el, 'x', { duration: dur.micro, ease: ease.micro })
      const yTo = gsap.quickTo(el, 'y', { duration: dur.micro, ease: ease.micro })

      const move = contextSafe!((e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
        xTo(gsap.utils.clamp(-1, 1, dx) * MAX_PULL)
        yTo(gsap.utils.clamp(-1, 1, dy) * MAX_PULL)
      })
      const leave = contextSafe!(() => {
        xTo(0)
        yTo(0)
      })
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    },
    { scope: ref },
  )

  return (
    <span ref={ref} className={`inline-block ${className ?? ''}`}>
      {children}
    </span>
  )
}
