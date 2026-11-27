'use client'

import { useRef, type ElementType } from 'react'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import { onIntroDone } from '@/lib/intro'
import { dur, ease, stagger } from '@/lib/motion'

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  children: string
  className?: string
  id?: string
  /** "load" waits for the preloader; "scroll" plays when entering the viewport. */
  trigger?: 'load' | 'scroll'
  delay?: number
}

/**
 * Signature #4: lines rise out of masks like rows arriving from a query.
 * SplitText's `aria: "auto"` keeps the full sentence on the parent's aria-label and
 * hides the split spans, so screen readers read it once. Without motion the text is
 * plain and visible (the hidden state only exists under html.motion).
 */
export function RevealText({
  as = 'p',
  children,
  className,
  id,
  trigger = 'scroll',
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const Tag = as as ElementType

  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current
      if (!el || !document.documentElement.classList.contains('motion')) return

      let split: SplitText | undefined
      const start = contextSafe!(() => {
        split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          aria: 'auto',
          onSplit(self) {
            gsap.set(el, { visibility: 'visible' })
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: dur.reveal,
              ease: ease.out,
              stagger: stagger.line,
              delay,
              scrollTrigger:
                trigger === 'scroll' ? { trigger: el, start: 'top 88%', once: true } : undefined,
            })
          },
        })
      })

      const cancel = trigger === 'load' ? onIntroDone(start) : (start(), () => {})
      return () => {
        cancel()
        split?.revert()
      }
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} id={id} className={className} data-reveal="">
      {children}
    </Tag>
  )
}
