'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { whenIdle } from '@/lib/idle'
import { prefersReducedMotion } from '@/lib/motion'

const KEYS = ['bg', 'fg', 'muted', 'line', 'field', 'accent'] as const
type Palette = Record<(typeof KEYS)[number] | 'onAccent', [number, number, number]>

function parseColor(value: string): [number, number, number] {
  const v = value.trim()
  if (v.startsWith('#')) {
    const h = v.length === 4 ? v.replace(/#(.)(.)(.)/, '#$1$1$2$2$3$3') : v
    return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number]
  }
  const m = v.match(/\d+(\.\d+)?/g)
  return m ? (m.slice(0, 3).map(Number) as [number, number, number]) : [0, 0, 0]
}

function readPalettes(): Palette[] {
  const cs = getComputedStyle(document.documentElement)
  return [0, 1, 2, 3].map((n) => {
    const p = {} as Palette
    for (const k of KEYS) p[k] = parseColor(cs.getPropertyValue(`--l${n}-${k}`))
    // Light layers carry white text on the accent; dark layers carry near-black.
    const lum = p.bg[0] * 0.2126 + p.bg[1] * 0.7152 + p.bg[2] * 0.0722
    p.onAccent = lum > 128 ? [255, 255, 255] : [12, 14, 16]
    return p
  })
}

const mix = (a: number[], b: number[], t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ')})`

/**
 * Signature #2, "descending layers". Sections declare [data-layer]; without JS (or with
 * reduced motion) each section simply paints its own colours. With motion, the whole page
 * shares one palette that interpolates from layer N to N+1 as a boundary crosses the
 * middle of the viewport, so the page darkens as you go deeper.
 */
export function LayerScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (prefersReducedMotion()) return
    const root = document.documentElement
    let palettes = readPalettes()
    let sections: HTMLElement[] = []
    let raf = 0

    const collect = () => {
      sections = Array.from(
        document.querySelectorAll<HTMLElement>('main [data-layer], body > footer[data-layer]'),
      ).filter((el) => el.offsetParent !== null && !el.parentElement?.closest('[data-layer]'))
    }

    const apply = () => {
      raf = 0
      if (!sections.length) return
      const probe = window.innerHeight * 0.55
      const zone = window.innerHeight * 0.4
      let i = 0
      for (let k = 0; k < sections.length; k++) {
        if (sections[k].getBoundingClientRect().top <= probe) i = k
      }
      const from = Number(sections[i].dataset.layer)
      const next = sections[i + 1]
      let to = from
      let t = 0
      if (next) {
        const top = next.getBoundingClientRect().top
        t = Math.min(1, Math.max(0, (probe + zone / 2 - top) / zone))
        to = Number(next.dataset.layer)
      }
      const a = palettes[from]
      const b = palettes[to]
      for (const k of KEYS) root.style.setProperty(`--page-${k}`, mix(a[k], b[k], t))
      root.style.setProperty('--page-on-accent', mix(a.onAccent, b.onAccent, t > 0.5 ? 1 : 0))
    }

    const schedule = () => {
      if (live && !raf) raf = requestAnimationFrame(apply)
    }

    let live = false
    const start = () => {
      collect()
      apply()
      root.classList.add('layers-live')
      live = true
    }
    const cancelStart = whenIdle(start)

    const onThemeChange = () => {
      palettes = readPalettes()
      schedule()
    }
    const observer = new MutationObserver(onThemeChange)
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')
    scheme.addEventListener('change', onThemeChange)
    const onResize = () => {
      collect()
      schedule()
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onResize)

    return () => {
      cancelStart()
      cancelAnimationFrame(raf)
      observer.disconnect()
      scheme.removeEventListener('change', onThemeChange)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', onResize)
      root.classList.remove('layers-live')
      for (const k of KEYS) root.style.removeProperty(`--page-${k}`)
      root.style.removeProperty('--page-on-accent')
    }
  }, [pathname])

  return null
}
