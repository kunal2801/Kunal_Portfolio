'use client'

import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getLenis } from '@/components/motion/SmoothScroll'

const HOME_ACTS = [
  { id: 'act-01', num: '01', label: 'Interface' },
  { id: 'act-02', num: '02', label: 'Narrative' },
  { id: 'act-03', num: '03', label: 'Selected Work' },
  { id: 'act-04', num: '04', label: 'Data Engine' },
  { id: 'act-05', num: '05', label: 'Experience' },
]

/**
 * Top hairline scroll progress indicator + sticky bottom-left Act pill
 * (inspired by justkamalthings.com).
 */
export function ActIndicator() {
  const pathname = usePathname()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 })
  const [activeAct, setActiveAct] = useState(HOME_ACTS[0])
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (pathname !== '/') return

    const onScroll = () => {
      const footer = document.querySelector('footer')
      const footerVisible = footer
        ? footer.getBoundingClientRect().top <= window.innerHeight - 24
        : false
      setVisible(window.scrollY > 140 && !footerVisible)
      const mid = window.innerHeight * 0.45
      for (let i = HOME_ACTS.length - 1; i >= 0; i--) {
        const el = document.getElementById(HOME_ACTS[i].id)
        if (el && el.getBoundingClientRect().top <= mid) {
          setActiveAct(HOME_ACTS[i])
          break
        }
      }
    }

    const frame = window.requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  const jumpNext = () => {
    const idx = HOME_ACTS.findIndex((a) => a.id === activeAct.id)
    const next = HOME_ACTS[(idx + 1) % HOME_ACTS.length]
    const el = document.getElementById(next.id)
    if (!el) return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(el)
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="bg-accent pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {pathname === '/' && visible ? (
          <motion.button
            type="button"
            onClick={jumpNext}
            data-chapter="dark"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            aria-label={`Current section: Act ${activeAct.num} ${activeAct.label}. Click to jump to next act.`}
            className="bg-card/90 text-fg border-line hover:border-accent fixed bottom-5 left-5 z-[60] hidden items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs shadow-lg backdrop-blur-md transition-colors sm:inline-flex"
          >
            <span className="bg-accent inline-block size-2 rounded-full" aria-hidden="true" />
            <span className="t-mono text-muted">ACT {activeAct.num}</span>
            <span className="font-medium">{activeAct.label}</span>
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  )
}
