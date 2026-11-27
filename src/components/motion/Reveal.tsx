'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { onIntroDone } from '@/lib/intro'
import { dur, ease, shift, stagger } from '@/lib/motion'

type Props = {
  children: ReactNode
  className?: string
  /** Animate direct children one after another instead of the block as a whole. */
  staggerChildren?: boolean
  trigger?: 'load' | 'scroll'
  delay?: number
  as?: 'div' | 'ul' | 'ol' | 'section' | 'dl'
}

/** Fade-up for blocks (lists, meta rows, diagrams). Same gating rules as RevealText. */
export function Reveal({
  children,
  className,
  staggerChildren,
  trigger = 'scroll',
  delay = 0,
  as: Tag = 'div',
}: Props) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current
      if (!el || !document.documentElement.classList.contains('motion')) return
      const targets = staggerChildren ? Array.from(el.children) : [el]
      if (staggerChildren) gsap.set(el, { visibility: 'visible' })

      const start = contextSafe!(() => {
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: shift.md },
          {
            autoAlpha: 1,
            y: 0,
            duration: dur.reveal,
            ease: ease.out,
            stagger: stagger.row,
            delay,
            scrollTrigger:
              trigger === 'scroll' ? { trigger: el, start: 'top 90%', once: true } : undefined,
          },
        )
      })
      return trigger === 'load' ? onIntroDone(start) : start()
    },
    { scope: ref },
  )

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- polymorphic ref
    <Tag ref={ref as any} className={className} data-reveal="">
      {children}
    </Tag>
  )
}
