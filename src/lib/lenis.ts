'use client'

import type Lenis from 'lenis'

/** The single Lenis instance (null when reduced motion or before mount). */
let instance: Lenis | null = null

export const setLenis = (l: Lenis | null) => {
  instance = l
}
export const getLenis = () => instance

/** Smooth-scroll to a target when Lenis is active, else native. */
export function scrollToTarget(target: string | HTMLElement | number) {
  if (instance) {
    instance.scrollTo(target, { offset: -24 })
    return
  }
  if (typeof target === 'number') window.scrollTo({ top: target })
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    el?.scrollIntoView()
  }
}
