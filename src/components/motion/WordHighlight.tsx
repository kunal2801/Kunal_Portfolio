'use client'

import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useRef, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

/** A word, or an inline figure (`media`) such as a portrait chip; `text` names the figure. */
type Token = { text: string; accent?: boolean; media?: ReactNode }

type Props = {
  tokens: Token[]
  className?: string
}

/**
 * Words rest at faint ink and light up word by word (key terms in the accent)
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
    <p ref={ref} className={className || 't-h2 max-w-[34ch] leading-[1.2]'}>
      {tokens.map((t, i) => {
        const isLit = i < litCount
        return (
          <span key={`${t.text}-${i}`}>
            {t.media ? (
              <span className="word-highlight__media">{t.media}</span>
            ) : (
              <span
                className={`word-highlight__word ${isLit ? 'is-lit' : ''} ${
                  t.accent ? 'is-accent' : ''
                }`}
              >
                {t.text}
              </span>
            )}
            {i < tokens.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </p>
  )
}
