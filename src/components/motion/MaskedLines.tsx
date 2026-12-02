'use client'

import { motion } from 'framer-motion'
import { dur, fmEase } from '@/lib/motion'

export type LineSpec = {
  text?: string
  italic?: string
  tight?: boolean
}

type Props = {
  lines: (string | LineSpec)[]
  as?: 'h1' | 'h2' | 'p'
  id?: string
  className?: string
  blur?: boolean
}

/**
 * Optical blur-to-sharp rising masked line reveal (inspired by aerukart.com & melon.studio).
 * Generous vertical mask padding prevents clipping on descenders like g/y/p.
 */
export function MaskedLines({ lines, as = 'h1', id, className = '', blur = true }: Props) {
  const Tag = as
  const plainText = lines
    .map((l) =>
      typeof l === 'string'
        ? l
        : l.tight
          ? `${l.text ?? ''}${l.italic ?? ''}`
          : [l.text, l.italic].filter(Boolean).join(' '),
    )
    .join(' ')

  return (
    <Tag id={id} className={className} aria-label={plainText}>
      {lines.map((line, idx) => {
        const text = typeof line === 'string' ? line : (line.text ?? '')
        const italic = typeof line === 'string' ? undefined : line.italic
        const tight = typeof line === 'string' ? false : Boolean(line.tight)

        return (
          <span
            key={`${text}-${italic ?? ''}-${idx}`}
            className="-mb-[0.12em] block overflow-hidden pb-[0.18em]"
            aria-hidden="true"
          >
            <motion.span
              className="block"
              initial={blur ? { y: '105%', filter: 'blur(6px)' } : { y: '105%' }}
              animate={blur ? { y: '0%', filter: 'blur(0px)' } : { y: '0%' }}
              transition={{
                duration: dur.reveal,
                ease: fmEase.out,
                delay: idx * 0.08,
              }}
            >
              {text || null}
              {italic ? (
                <>
                  {text && !tight ? ' ' : null}
                  <span className="t-serif-italic text-accent-text font-normal">{italic}</span>
                </>
              ) : null}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}
