'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { onceInView } from '@/lib/inview'
import { dur, ease } from '@/lib/motion'

type Props = { value: number; prefix?: string; suffix?: string; label: string; className?: string }

/** One big, real number. Counts up once on entry (motion only); screen readers get the final value. */
export function Metric({ value, prefix = '', suffix = '', label, className = '' }: Props) {
  const num = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const el = num.current
    if (!el || !document.documentElement.classList.contains('motion')) return
    const counter = { v: 0 }
    const tween = gsap.to(counter, {
      v: value,
      duration: dur.route,
      ease: ease.out,
      paused: true,
      onUpdate: () => {
        el.textContent = String(Math.round(counter.v))
      },
    })
    return onceInView(el, () => tween.play(), '0px 0px -15% 0px')
  })

  return (
    <figure className={className}>
      <p className="t-display">
        <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
        <span aria-hidden="true">
          {prefix}
          <span ref={num}>{value}</span>
          {suffix}
        </span>
      </p>
      <figcaption className="t-mono t-muted mt-4">{label}</figcaption>
    </figure>
  )
}
