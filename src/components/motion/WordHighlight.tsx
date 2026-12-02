'use client'

import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

type Token = { text: string; accent?: boolean }

type Props = {
  tokens: Token[]
  className?: string
}

/**
 * Dealt Moment #1: word-highlight.
 * Words rest at muted ink and illuminate word-by-word (key engineering terms in cobalt accent)
 * as the statement crosses the viewport. Reversible on scroll-up; static full ink under reduced motion.
 */
export function WordHighlight({ tokens, className = '' }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [litCount, setLitCount] = useState(() => Math.max(4, Math.floor(tokens.length * 0.25)))

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'center 0.52'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion()) return
    const clamped = Math.min(1, Math.max(0, latest))
    setLitCount(Math.max(2, Math.round(clamped * tokens.length)))
  })

  return (
    <p ref={ref} className={`t-h2 max-w-[34ch] leading-[1.2] ${className}`}>
      {tokens.map((t, i) => {
        const isLit = i < litCount
        return (
          <span key={`${t.text}-${i}`}>
            <span
              className={`word-highlight__word ${isLit ? 'is-lit' : ''} ${
                t.accent ? 'is-accent font-medium' : ''
              }`}
            >
              {t.text}
            </span>
            {i < tokens.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </p>
  )
}
