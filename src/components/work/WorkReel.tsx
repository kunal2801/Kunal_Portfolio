'use client'

import { Lock } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Morph, projectTitleName } from '@/components/motion/Morph'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { ArchitectureDiagram } from '@/components/work/ArchitectureDiagram'
import type { Project } from '@/data/types'
import { yearSpan } from '@/lib/format'
import { onceInView } from '@/lib/inview'
import { prefersReducedMotion } from '@/lib/motion'

/**
 * The home page's case studies: one large tile each, stacked down a centred column with the
 * caption hung in the margin beside it. The tiles flex with the speed of the scroll (a tilt
 * that eases back to flat when the page stops), and each caption slides in from the tile the
 * first time it is seen. Reduced motion keeps everything flat and still.
 */
export function WorkReel({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = ref.current
    if (!list) return
    const motion = document.documentElement.classList.contains('motion')
    const items = [...list.querySelectorAll<HTMLElement>('[data-reel-item]')]
    const stops = motion
      ? items.map((el) => {
          el.classList.add('is-pending')
          return onceInView(
            el,
            () => el.classList.replace('is-pending', 'is-in'),
            '0px 0px -18% 0px',
          )
        })
      : []
    if (prefersReducedMotion()) return () => stops.forEach((s) => s())

    // Scroll speed, smoothed, drives the tilt. Runs only while the reel is on screen.
    let raf = 0
    let visible = false
    let lastY = window.scrollY
    let lastT = performance.now()
    let v = 0
    const loop = (t: number) => {
      const dt = Math.max(1, t - lastT)
      const y = window.scrollY
      v += (((y - lastY) / dt) * 16.7 - v) * 0.14
      lastY = y
      lastT = t
      const bend = Math.max(-6, Math.min(6, v * 0.16))
      list.style.setProperty('--bend', `${bend.toFixed(2)}deg`)
      raf = visible || Math.abs(v) > 0.05 ? requestAnimationFrame(loop) : 0
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) {
        lastY = window.scrollY
        lastT = performance.now()
        raf = requestAnimationFrame(loop)
      }
    })
    io.observe(list)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      stops.forEach((s) => s())
    }
  }, [])

  return (
    <ol ref={ref} aria-label="Case studies" className="work-reel">
      {projects.map((p) => {
        const step = p.sections.find((s) => s.step?.path?.length)?.step ?? p.sections[0]?.step
        const years = yearSpan(p.period)
        return (
          <li key={p.slug} data-reel-item="" className="work-reel__item shell grid-page">
            <div className="work-reel__cap col-span-full lg:col-span-3">
              <Morph name={projectTitleName(p.slug)}>
                <h3 className="work-reel__title">{p.title}</h3>
              </Morph>
              <p className="text-muted mt-2 flex items-center gap-1.5 lg:justify-end">
                {p.internal ? <Lock className="size-3.5" aria-label="Internal work" /> : null}
                {p.org ?? 'Independent build'}
                {years ? `, ${years.split(' – ')[0]}` : null}
              </p>
            </div>
            <TransitionLink
              href={`/work/${p.slug}`}
              aria-label={`${p.title}: open the case study`}
              className="work-reel__tile col-span-full lg:col-span-8 lg:col-start-4"
            >
              <span className="work-reel__card card-surface">
                <ArchitectureDiagram diagram={p.diagram} step={step} variant="thumb" />
              </span>
            </TransitionLink>
          </li>
        )
      })}
    </ol>
  )
}
