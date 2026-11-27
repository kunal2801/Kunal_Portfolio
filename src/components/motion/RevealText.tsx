'use client'

import { useRef, type ElementType } from 'react'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import { onceInView } from '@/lib/inview'
import { isHydrated, onIntroDone } from '@/lib/intro'
import { dur, ease, stagger } from '@/lib/motion'

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  children: string
  className?: string
  id?: string
  /** "load" is for page titles (the LCP element); "scroll" plays when entering the viewport. */
  trigger?: 'load' | 'scroll'
  delay?: number
}

/**
 * Signature #4: lines rise out of masks like rows arriving from a query.
 * SplitText's `aria: "auto"` keeps the full sentence on the parent's aria-label and
 * hides the split spans, so screen readers read it once.
 *
 * Page titles ("load") are never hidden by CSS, so they paint at first paint and LCP stays
 * fast. They animate only when nobody can see a flash:
 * - first visit: the preloader covers the page; lines are tucked away under it and rise
 *   when it lifts;
 * - client-side navigation: the split runs before paint;
 * - a repeat hard load (no preloader) shows the title as it is.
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
      const html = document.documentElement
      if (!el || !html.classList.contains('motion')) return
      if (trigger === 'load' && !html.classList.contains('is-preloading') && !isHydrated()) return

      let cancelIntro = () => {}
      let split: SplitText | undefined
      // Splitting measures layout, so scroll reveals only split when they reach the viewport.
      const run = contextSafe!(() => {
        split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          aria: 'auto',
          onSplit(self) {
            gsap.set(el, { opacity: 1 })
            const tween = gsap.from(self.lines, {
              yPercent: 110,
              duration: dur.reveal,
              ease: ease.out,
              stagger: stagger.line,
              delay,
              paused: trigger === 'load',
            })
            if (trigger === 'load') {
              cancelIntro()
              cancelIntro = onIntroDone(() => tween.play())
            }
            return tween
          },
        })
      })

      const stopWatching = trigger === 'scroll' ? onceInView(el, run) : (run(), () => {})
      return () => {
        stopWatching()
        cancelIntro()
        split?.revert()
      }
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} id={id} className={className} data-reveal={trigger === 'load' ? 'lcp' : 'text'}>
      {children}
    </Tag>
  )
}
