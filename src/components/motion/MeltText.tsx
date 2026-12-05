'use client'

import { useLayoutEffect, useRef, type CSSProperties, type Ref } from 'react'
import { onceInView } from '@/lib/inview'
import { isSoftNav } from '@/lib/navigation'

export type MeltLine = {
  text?: string
  /** The one emphasised word, set in the serif accent after the line's text. */
  italic?: string
}

type Props = {
  /** One line of text; or use `lines` for a heading set on several lines. */
  text?: string
  italic?: string
  lines?: MeltLine[]
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  id?: string
  className?: string
  /**
   * `arrive`: plays when the page mounts, after the preloader on a first visit or once the
   * page burn has opened the page on a client navigation. `view`: plays the first time the
   * text nears the viewport.
   */
  trigger?: 'arrive' | 'view'
  /** Letters already melted before this one, when a heading is built from several pieces. */
  start?: number
}

/** How long the burn takes to open the page before an arriving title starts to set. */
const AFTER_BURN = 420

/** A small, fixed wobble per letter, so the melt looks poured rather than uniform. */
const wobble = (i: number) => (((i * 37 + 11) % 13) / 12 - 0.5).toFixed(2)

/**
 * Type that sets out of molten light. The whole line starts as amber liquid (blurred letters
 * run through the #liquid-goo threshold, so they merge into droplets) and condenses into crisp
 * letters one after another from the left; each letter then cools from amber to ink. Plays
 * once. Visible as plain type without JS and under reduced motion.
 *
 * As a `span` it is one piece of a larger heading: the caller names the heading, and passes
 * `start` so the sweep carries on from the previous piece.
 */
export function MeltText({
  text,
  italic,
  lines,
  as = 'h2',
  id,
  className = '',
  trigger = 'view',
  start = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const Tag = as
  const rows: MeltLine[] = lines ?? [{ text, italic }]

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !document.documentElement.classList.contains('motion')) return
    const chars = el.querySelectorAll('.melt__char')
    const last = chars[chars.length - 1]
    const settle = (e: Event) => {
      if (e.target === last && (e as AnimationEvent).animationName === 'melt-cool') {
        el.classList.add('is-set')
      }
    }
    el.addEventListener('animationend', settle)
    const play = (delay: number) => {
      el.style.setProperty('--melt-delay', `${delay}ms`)
      el.classList.remove('is-pending')
      el.classList.add('is-melting')
    }

    let stop: (() => void) | undefined
    if (trigger === 'view') {
      el.classList.add('is-pending')
      stop = onceInView(el, () => play(0), '0px 0px -8% 0px')
    } else {
      play(isSoftNav() ? AFTER_BURN : 0)
    }
    return () => {
      stop?.()
      el.removeEventListener('animationend', settle)
    }
  }, [trigger])

  let n = start
  const letters = (word: string) =>
    Array.from(word).map((ch) => {
      const i = n++
      return (
        <span
          key={i}
          className="melt__char"
          style={{ '--i': i, '--r': wobble(i) } as CSSProperties}
        >
          {ch}
        </span>
      )
    })
  const words = (line: string) => line.split(' ').filter(Boolean)
  const label = rows
    .map((r) => [r.text, r.italic].filter(Boolean).join(' '))
    .join(' ')
    .trim()
  const many = rows.length > 1

  const ink = rows.map((row, r) => {
    const ws = words(row.text ?? '')
    const content = (
      <>
        {ws.map((w, i) => (
          <span key={`${w}-${i}`}>
            <span className="melt__word">{letters(w)}</span>
            {i < ws.length - 1 || row.italic ? ' ' : null}
          </span>
        ))}
        {row.italic ? <em className="t-accent melt__word">{letters(row.italic)}</em> : null}
      </>
    )
    return many ? (
      <span key={r} className="block">
        {content}
      </span>
    ) : (
      <span key={r}>{content}</span>
    )
  })

  if (as === 'span') {
    return (
      <span ref={ref as Ref<HTMLSpanElement>} aria-hidden="true" className={`melt ${className}`}>
        <span className="melt__ink">{ink}</span>
      </span>
    )
  }
  return (
    <Tag
      ref={ref as Ref<HTMLHeadingElement>}
      id={id}
      className={`melt ${className}`}
      aria-label={label}
    >
      <span aria-hidden="true" className="melt__ink">
        {ink}
      </span>
    </Tag>
  )
}
