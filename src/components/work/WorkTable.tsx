'use client'

import { useRef, useState } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import type { Project } from '@/data/types'
import { gsap, useGSAP } from '@/lib/gsap'
import { onceInView } from '@/lib/inview'
import { isTodo } from '@/lib/site'
import { dur, ease, hasFinePointer, prefersReducedMotion, shift, stagger } from '@/lib/motion'
import { ArchitectureDiagram } from './ArchitectureDiagram'

const LERP = 0.15
const OFFSET = 24

/**
 * The work list as a "result set": typeset rows that reveal like a query returning
 * (rule draws, then cells rise). Signature #6: on fine pointers a small diagram preview
 * follows the cursor; on keyboard focus (or with reduced motion) it docks at the row's end.
 */
export function WorkTable({
  projects,
  headingLevel = 'h3',
}: {
  projects: Project[]
  headingLevel?: 'h2' | 'h3'
}) {
  const list = useRef<HTMLOListElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<Project | null>(null)
  const target = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })
  const follow = useRef(false)
  const Heading = headingLevel

  // Row reveal
  useGSAP(
    (_ctx, contextSafe) => {
      const el = list.current
      if (!el || !document.documentElement.classList.contains('motion')) return
      // Built only when the list nears the viewport, so hydration does no work for it.
      const play = contextSafe!(() => {
        gsap.set(el, { opacity: 1 })
        const rows = el.querySelectorAll('.work-row')
        const tl = gsap.timeline()
        tl.from(el.querySelectorAll('.work-row__rule'), {
          scaleX: 0,
          duration: dur.base,
          ease: ease.inout,
          stagger: stagger.row,
        })
        tl.from(
          Array.from(rows).map((r) => r.querySelector('.work-row__link')),
          { opacity: 0, y: shift.md, duration: dur.reveal, ease: ease.out, stagger: stagger.row },
          dur.base * 0.5,
        )
      })
      return onceInView(el, play, '0px 0px -15% 0px')
    },
    { scope: list },
  )

  // Preview follower: a rAF lerp loop, only while hovering with a fine pointer.
  useGSAP(
    () => {
      const el = preview.current
      if (!el || !hasFinePointer()) return
      const tick = () => {
        if (!follow.current) return
        pos.current.x += (target.current.x - pos.current.x) * LERP
        pos.current.y += (target.current.y - pos.current.y) * LERP
        el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`
      }
      gsap.ticker.add(tick)
      return () => gsap.ticker.remove(tick)
    },
    { scope: list },
  )

  const place = (x: number, y: number, snap: boolean) => {
    const el = preview.current
    if (!el) return
    const w = el.offsetWidth
    const h = el.offsetHeight
    const nx = Math.min(window.innerWidth - w - 16, x + OFFSET)
    const ny = Math.min(window.innerHeight - h - 16, Math.max(16, y - h / 2))
    target.current = { x: nx, y: ny }
    if (snap) {
      pos.current = { x: nx, y: ny }
      el.style.transform = `translate3d(${nx}px, ${ny}px, 0)`
    }
  }

  const dock = (row: HTMLElement) => {
    const r = row.getBoundingClientRect()
    follow.current = false
    place(r.right - (preview.current?.offsetWidth ?? 0) - OFFSET * 2, r.top + r.height / 2, true)
  }

  return (
    <div className="relative">
      <ol
        ref={list}
        data-reveal="block"
        className="border-line border-b"
        onPointerLeave={() => setHovered(null)}
      >
        {projects.map((p) => (
          <li key={p.slug} className="work-row">
            <span className="work-row__rule" aria-hidden="true" />
            <TransitionLink
              href={`/work/${p.slug}`}
              className="work-row__link"
              onPointerEnter={(e) => {
                setHovered(p)
                if (prefersReducedMotion()) {
                  dock(e.currentTarget)
                } else {
                  follow.current = true
                  place(e.clientX, e.clientY, !hovered)
                }
              }}
              onPointerMove={(e) => {
                if (follow.current) place(e.clientX, e.clientY, false)
              }}
              onFocus={(e) => {
                if (hasFinePointer()) {
                  setHovered(p)
                  dock(e.currentTarget)
                }
              }}
              onBlur={() => setHovered(null)}
            >
              <span className="work-row__index t-mono">{p.index}</span>
              <div className="min-w-0">
                <Heading className="t-h3">{p.title}</Heading>
                <p className="t-muted mt-2 max-w-[52ch]">{p.oneLiner}</p>
              </div>
              <span className="t-mono t-muted col-start-2 lg:col-start-auto">
                {p.stack.slice(0, 3).join(' · ')}
              </span>
              <span className="t-mono t-muted col-start-2 lg:col-start-auto">
                {isTodo(p.period) ? (p.kind === 'personal' ? 'Personal project' : '') : p.period}
              </span>
              <span className="arrow hidden lg:inline-block" aria-hidden="true">
                →
              </span>
            </TransitionLink>
          </li>
        ))}
      </ol>

      <div
        ref={preview}
        className={`row-preview ${hovered ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        {hovered ? (
          <>
            <p className="t-mono t-muted mb-3">
              {hovered.index} · {hovered.diagram.title}
            </p>
            <ArchitectureDiagram diagram={hovered.diagram} variant="thumb" />
          </>
        ) : null}
      </div>
    </div>
  )
}
