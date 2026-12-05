'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import { dur, fmEase } from '@/lib/motion'
import '@/lib/navigation'

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: dur.base, ease: fmEase.out }}>
      {children}
    </MotionConfig>
  )
}
