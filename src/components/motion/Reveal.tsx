'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { onceInView } from '@/lib/inview'
import { isHydrated, onIntroDone } from '@/lib/intro'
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
    () => {
      const el = ref.current
      const html = document.documentElement
      if (!el || !html.classList.contains('motion')) return
      // Same rule as RevealText: load-time blocks are never CSS-hidden (they can be the LCP
      // element); they only animate under the preloader or on client-side navigation.
      if (trigger === 'load' && !html.classList.contains('is-preloading') && !isHydrated()) return
      const targets = staggerChildren ? Array.from(el.children) : [el]
      if (staggerChildren) gsap.set(el, { opacity: 1 })

      const tween = gsap.fromTo(
        targets,
        { opacity: 0, y: shift.md },
        {
          opacity: 1,
          y: 0,
          duration: dur.reveal,
          ease: ease.out,
          stagger: stagger.row,
          delay,
          paused: true,
        },
      )
      return trigger === 'load'
        ? onIntroDone(() => tween.play())
        : onceInView(el, () => tween.play(), '0px 0px -10% 0px')
    },
    { scope: ref },
  )

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- polymorphic ref
    <Tag ref={ref as any} className={className} data-reveal={trigger === 'load' ? 'lcp' : 'block'}>
      {children}
    </Tag>
  )
}
