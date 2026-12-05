'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

type Props = {
  text: string
  /** The one emphasised word, set in the serif accent after `text`. */
  italic?: string
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
}

/** A small, fixed wobble per letter, so the melt looks poured rather than uniform. */
const wobble = (i: number) => (((i * 37 + 11) % 13) / 12 - 0.5).toFixed(2)

/**
 * A section title that arrives as molten light and sets into type: while it rises through the
 * lower half of the viewport its letters are blurred, gooey (an SVG alpha threshold, see
 * <LiquidDefs>) and amber, and they settle into crisp ink by the time the title nears the
 * middle. Scrubbed by scroll, so it reverses on the way back up. Reduced motion and no-JS show
 * the set type.
 */
export function LiquidHeading({ text, italic, as = 'h2', id, className = '' }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)
  const Tag = as

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const top = el.getBoundingClientRect().top
      const p = Math.min(1, Math.max(0, (vh * 0.98 - top) / (vh * 0.48)))
      const liquid = (1 - p) ** 2
      el.style.setProperty('--liquid', liquid.toFixed(3))
      el.classList.toggle('is-set', liquid < 0.004)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  let n = 0
  const letters = (word: string) =>
    Array.from(word).map((ch) => {
      const i = n++
      return (
        <span key={i} className="liquid__char" style={{ '--r': wobble(i) } as CSSProperties}>
          {ch}
        </span>
      )
    })
  const words = text.split(' ').filter(Boolean)

  return (
    <Tag
      ref={ref}
      id={id}
      className={`liquid ${className}`}
      aria-label={italic ? `${text} ${italic}` : text}
    >
      <span aria-hidden="true" className="liquid__ink">
        {words.map((w, i) => (
          <span key={`${w}-${i}`}>
            <span className="liquid__word">{letters(w)}</span>
            {i < words.length - 1 || italic ? ' ' : null}
          </span>
        ))}
        {italic ? <em className="t-accent liquid__word">{letters(italic)}</em> : null}
      </span>
    </Tag>
  )
}

/** The alpha threshold behind the liquid look: blurred letters merge, then cut to hard edges. */
export function LiquidDefs() {
  return (
    <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute size-0">
      <filter id="liquid-goo" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
      </filter>
    </svg>
  )
}
