'use client'

import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { markHydrated } from '@/lib/intro'
import { setLenis } from '@/lib/lenis'
import { lenisOptions, prefersReducedMotion } from '@/lib/motion'

/**
 * Lenis driven by the GSAP ticker so ScrollTrigger and smooth scroll share one clock.
 * Not created under reduced motion (native scrolling instead). Touch keeps native
 * scrolling (`syncTouch: false`).
 */
export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    window.__motionReady = true
    // Runs after the page's own layout effects, so first-load reveals have already decided.
    markHydrated()
    if (prefersReducedMotion()) return

    const lenis = new Lenis(lenisOptions)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(lenis)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  // New route content changes page height; re-measure triggers after it paints.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname])

  return null
}
