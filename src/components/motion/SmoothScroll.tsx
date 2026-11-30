'use client'

import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { lenisOptions, prefersReducedMotion } from '@/lib/motion'

let lenisInstance: Lenis | null = null
export const getLenis = () => lenisInstance

/**
 * Lenis smooth scroll synced with GSAP ScrollTrigger ticker.
 * Disabled automatically under prefers-reduced-motion: reduce and keeps native touch.
 */
export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis(lenisOptions)
    lenisInstance = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])

  useEffect(() => {
    lenisInstance?.scrollTo(0, { immediate: true })
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname])

  return null
}
