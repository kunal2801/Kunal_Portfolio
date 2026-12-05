'use client'

import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import { prefersReducedMotion } from '@/lib/motion'

const STORAGE_KEY = 'kunal_intro_seen'

/**
 * First-visit intro (<= 950ms total, skipped on repeat tab visits and under
 * prefers-reduced-motion): the wordmark on black over a thin amber bar, then a fade into the
 * hero. Shown before hydration only when bootScript marks html.intro-pending, so repeat
 * loads pay zero LCP cost.
 */
export function Preloader() {
  const [pct, setPct] = useState(0)
  const [exiting, setExiting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const shouldShow =
      root.classList.contains('intro-pending') &&
      !prefersReducedMotion() &&
      !sessionStorage.getItem(STORAGE_KEY)

    if (!shouldShow) {
      root.classList.remove('intro-pending')
      const skipRaf = requestAnimationFrame(() => setDone(true))
      return () => cancelAnimationFrame(skipRaf)
    }

    let raf = 0
    let exitTimer = 0
    const countMs = 620
    const exitMs = 300
    const start = performance.now()

    const finish = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {}
      root.classList.remove('intro-pending')
      setDone(true)
    }

    const tick = (now: number) => {
      const elapsed = now - start
      const u = Math.min(1, elapsed / countMs)
      const eased = 1 - Math.pow(1 - u, 3)
      setPct(Math.round(eased * 100))

      if (u < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setExiting(true)
        exitTimer = window.setTimeout(finish, exitMs)
      }
    }

    raf = requestAnimationFrame(tick)
    const safety = window.setTimeout(finish, 1450)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(exitTimer)
      window.clearTimeout(safety)
    }
  }, [])

  if (done) return null

  return (
    <div
      aria-hidden="true"
      data-chapter="dark"
      className={`site-preloader bg-bg text-fg fixed inset-0 z-[180] flex flex-col items-center justify-center gap-6 transition-opacity duration-300 ease-out ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <p className="font-[family-name:var(--font-head)] text-[2rem] font-semibold tracking-[-0.03em]">
        {profile.name}
        <span className="text-accent-text">.</span>
      </p>
      <div className="bg-fg/12 h-[3px] w-28 overflow-hidden rounded-full">
        <div
          className="bg-accent h-full rounded-full transition-[width] duration-75 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
