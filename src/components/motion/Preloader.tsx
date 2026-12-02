'use client'

import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import { prefersReducedMotion } from '@/lib/motion'

const STORAGE_KEY = 'kunal_intro_seen'

/**
 * First-visit editorial preloader (<= 950ms total, skipped on repeat tab visits
 * and under prefers-reduced-motion). Shown before hydration only when bootScript
 * marks html.intro-pending so repeat loads pay zero LCP cost.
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

  const formatted = String(pct).padStart(3, '0')

  return (
    <div
      aria-hidden="true"
      className={`site-preloader fixed inset-0 z-[180] flex flex-col justify-between bg-[#08090b] text-[#f3efe8] transition-[clip-path,opacity] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] ${
        exiting
          ? 'pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]'
          : '[clip-path:inset(0_0_0_0)]'
      }`}
    >
      <div className="shell flex items-center justify-between pt-6">
        <span className="t-mono text-xs tracking-[0.08em] text-[#a7a198] uppercase">
          {profile.name} · {profile.title}
        </span>
        <span className="t-mono text-xs text-[#f04a38]">PLATE / 01</span>
      </div>

      <div className="shell flex items-end justify-between pb-8">
        <p className="t-mono text-xs tracking-[0.08em] text-[#a7a198] uppercase">
          Calibrating workspace
        </p>
        <p className="font-mono text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-medium tracking-[-0.04em] text-[#f3efe8] tabular-nums">
          {formatted}
          <span className="text-[#f04a38]">%</span>
        </p>
      </div>

      <div className="h-[2px] w-full bg-[#f3efe8]/10">
        <div
          className="h-full bg-[#e13825] transition-[width] duration-75 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
