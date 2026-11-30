'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { dur, fmEase } from '@/lib/motion'

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  children: ReactNode
  className?: string
  id?: string
  trigger?: 'load' | 'scroll'
  delay?: number
}

/**
 * Crisp typographic entrance. Load triggers use subtle GPU-only transform settle
 * (keeping opacity near 1 so LCP text is never hidden). Scroll headings render at rest
 * immediately so content is never trapped invisible.
 */
export function RevealText({
  as = 'p',
  children,
  className,
  id,
  trigger = 'scroll',
  delay = 0,
}: Props) {
  const Component = motion[as]

  if (trigger === 'load') {
    return (
      <Component
        id={id}
        className={className}
        initial={{ y: 10, opacity: 0.98 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: dur.reveal, ease: fmEase.out, delay }}
      >
        {children}
      </Component>
    )
  }

  const Tag = as
  return (
    <Tag id={id} className={className}>
      {children}
    </Tag>
  )
}
