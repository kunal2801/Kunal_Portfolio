'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { dur, fmEase } from '@/lib/motion'

type Props = {
  children: ReactNode
  className?: string
  staggerChildren?: boolean
  trigger?: 'load' | 'scroll'
  delay?: number
  as?: 'div' | 'ul' | 'ol' | 'section' | 'dl'
}

/**
 * Load-once entrance container using Framer Motion. Below-the-fold blocks stay at
 * opacity 1 so fast scrolling or anchor jumps never leave content dimmed.
 */
export function Reveal({ children, className, trigger = 'scroll', delay = 0, as = 'div' }: Props) {
  if (trigger === 'load') {
    const Component = motion[as]
    return (
      <Component
        className={className}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: dur.base, ease: fmEase.out, delay }}
      >
        {children}
      </Component>
    )
  }

  const Tag = as
  return <Tag className={className}>{children}</Tag>
}
