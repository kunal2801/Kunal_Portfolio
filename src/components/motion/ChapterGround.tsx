'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const smooth = (t: number) => t * t * (3 - 2 * t)

/**
 * One page-wide ground that crossfades between chapters as they scroll past, instead of hard
 * cuts between black and gray bands. Each band keeps its own `--bg` and ink; this paints the
 * mix behind them on <body> (CSS: `html.ground-live`). A boundary blends while it travels from
 * 90% to 30% of the viewport. Without JS every band paints its own ground, as before.
 */
export function ChapterGround() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    let bands: HTMLElement[] = []
    let colors: string[] = []
    let raf = 0
    let last = ''

    const collect = () => {
      const all = [
        ...document.querySelectorAll<HTMLElement>(
          'main [data-chapter], body > footer[data-chapter]',
        ),
      ]
      // Only the outermost bands: a chapter nested inside another one is part of it.
      bands = all.filter((el) => !all.some((o) => o !== el && o.contains(el)))
      colors = bands.map((b) => getComputedStyle(b).getPropertyValue('--bg').trim() || '#000')
    }

    const paint = () => {
      raf = 0
      if (!bands.length) return
      const vh = window.innerHeight
      let idx = -1
      let p = 0
      for (let k = 0; k < bands.length - 1; k++) {
        const y = bands[k + 1].getBoundingClientRect().top
        const t = Math.min(1, Math.max(0, (vh * 0.9 - y) / (vh * 0.6)))
        if (t > 0) {
          idx = k
          p = t
        }
      }
      let color: string
      if (idx < 0) color = colors[0]
      else if (p >= 1) color = colors[idx + 1]
      else {
        const mix = (smooth(p) * 100).toFixed(1)
        color = `color-mix(in oklab, ${colors[idx]}, ${colors[idx + 1]} ${mix}%)`
      }
      if (color !== last) {
        root.style.setProperty('--ground', color)
        last = color
      }
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }

    // Wait a frame so the new route's bands are in the DOM.
    const start = requestAnimationFrame(() => {
      collect()
      paint()
      root.classList.add('ground-live')
    })
    const onResize = () => {
      collect()
      schedule()
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(start)
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', onResize)
    }
  }, [pathname])

  return null
}
