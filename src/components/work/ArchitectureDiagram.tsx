'use client'

import { useRef } from 'react'
import type { Diagram, DiagramStep } from '@/data/types'
import { gsap, useGSAP } from '@/lib/gsap'
import { onceInView } from '@/lib/inview'
import { dur, ease } from '@/lib/motion'

const CELL_W = 280
const CELL_H = 150
const NODE_W = 208
const NODE_W_THUMB = 228

type Props = {
  diagram: Diagram
  step?: DiagramStep
  variant?: 'full' | 'thumb'
  showGrid?: boolean
  className?: string
}

const pathPairs = (path: string[] = []) => new Set(path.slice(1).map((id, i) => `${path[i]}>${id}`))

/**
 * Assembling architecture diagram.
 * Uses uniform SVG scaling (xMidYMid meet) matching the container's aspect ratio so text
 * labels and circular request packets never stretch or distort.
 */
export function ArchitectureDiagram({
  diagram,
  step,
  variant = 'full',
  showGrid = false,
  className = '',
}: Props) {
  const root = useRef<HTMLDivElement>(null)
  const dot = useRef<SVGCircleElement>(null)
  const width = diagram.cols * CELL_W
  const height = diagram.rows * CELL_H
  const nodeW = variant === 'thumb' ? NODE_W_THUMB : NODE_W
  const gridOn = showGrid && variant === 'full'

  const center = (id: string) => {
    const n = diagram.nodes.find((x) => x.id === id)
    if (!n) return { x: width / 2, y: height / 2 }
    return { x: (n.col + 0.5) * CELL_W, y: (n.row + 0.5) * CELL_H }
  }

  const active = new Set(step?.active ?? diagram.nodes.map((n) => n.id))
  const onPath = pathPairs(step?.path)
  const stepKey = `${step?.active.join(',')}|${step?.path?.join(',')}`
  const seen = useRef(false)

  useGSAP(
    (_ctx, contextSafe) => {
      const el = root.current
      if (variant === 'thumb' || !el) return
      if (!document.documentElement.classList.contains('motion')) return
      if (el.offsetParent === null) return

      const animate = contextSafe!(() => {
        const edges = el.querySelectorAll<SVGLineElement>('[data-edge-active="true"]')
        if (edges.length) {
          gsap.fromTo(
            edges,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: dur.base, ease: ease.inout, stagger: 0.14 },
          )
        }

        const nodes = el.querySelectorAll('[data-node-active="true"]')
        if (nodes.length) {
          gsap.fromTo(
            nodes,
            { scale: 0.96 },
            { scale: 1, duration: dur.base, ease: ease.out, stagger: 0.04 },
          )
        }

        const path = step?.path ?? []
        if (dot.current && path.length > 1) {
          const pts = path.map(center)
          const tl = gsap.timeline()
          tl.set(dot.current, { attr: { cx: pts[0].x, cy: pts[0].y }, opacity: 1 })
          pts.slice(1).forEach((p) =>
            tl.to(dot.current, {
              attr: { cx: p.x, cy: p.y },
              duration: 0.32,
              ease: ease.inout,
            }),
          )
          tl.to(dot.current, { opacity: 0, duration: dur.micro })
        }
      })

      if (seen.current) return animate()
      return onceInView(el, () => {
        seen.current = true
        animate()
      })
    },
    { scope: root, dependencies: [stepKey, variant], revertOnUpdate: true },
  )

  return (
    <figure className={`diagram diagram--${variant} ${className}`} ref={root}>
      <figcaption className="sr-only">
        {diagram.title}. {diagram.description}
      </figcaption>
      <div
        className={`diagram__canvas ${gridOn ? 'diagram__canvas--grid' : ''}`}
        style={{ aspectRatio: `${width} / ${height}` }}
        aria-hidden="true"
      >
        <svg
          className="diagram__edges"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="xMidYMid meet"
        >
          {gridOn ? (
            <g opacity={0.35}>
              {Array.from({ length: diagram.cols }, (_, c) => {
                const x = (c + 0.5) * CELL_W
                return (
                  <line
                    key={`col-${c}`}
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={height}
                    stroke="var(--field)"
                    strokeWidth={0.8}
                    strokeDasharray="3 5"
                  />
                )
              })}
              {Array.from({ length: diagram.rows }, (_, r) => {
                const y = (r + 0.5) * CELL_H
                return (
                  <line
                    key={`row-${r}`}
                    x1={0}
                    y1={y}
                    x2={width}
                    y2={y}
                    stroke="var(--field)"
                    strokeWidth={0.8}
                    strokeDasharray="3 5"
                  />
                )
              })}
            </g>
          ) : null}
          {diagram.edges.map((e) => {
            const a = center(e.from)
            const b = center(e.to)
            const isActive = onPath.has(`${e.from}>${e.to}`)
            return (
              <g key={`${e.from}-${e.to}`}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className="diagram__edge"
                  strokeDasharray={e.dashed ? '6 6' : undefined}
                />
                {isActive ? (
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className="diagram__edge diagram__edge--active"
                    {...(variant === 'full'
                      ? { pathLength: 1, strokeDasharray: '1', 'data-edge-active': 'true' }
                      : {})}
                  />
                ) : null}
                {e.label && variant === 'full' ? (
                  <text
                    x={(a.x + b.x) / 2}
                    y={(a.y + b.y) / 2 - 12}
                    className="diagram__edge-label"
                    textAnchor="middle"
                  >
                    {e.label}
                  </text>
                ) : null}
              </g>
            )
          })}
          {variant === 'full' ? (
            <circle ref={dot} r={5.5} cx={-20} cy={-20} className="diagram__dot" opacity={0} />
          ) : null}
        </svg>

        {gridOn ? (
          <div className="bg-bg/90 border-line t-label text-accent-text pointer-events-none absolute top-2.5 left-3 z-10 rounded-[var(--radius-xs)] border px-2 py-0.5 text-xs backdrop-blur-sm">
            {step?.path?.length
              ? `TRACE // ${step.path.join(' → ')}`
              : `GRID // ${diagram.cols}×${diagram.rows} · ${active.size} ACTIVE`}
          </div>
        ) : null}

        {diagram.nodes.map((n) => {
          const isActive = active.has(n.id)
          return (
            <div
              key={n.id}
              className={`diagram__node diagram__node--${n.variant ?? 'default'} ${isActive ? 'is-active' : ''}`}
              data-node-active={isActive}
              style={{
                left: `${(((n.col + 0.5) * CELL_W) / width) * 100}%`,
                top: `${(((n.row + 0.5) * CELL_H) / height) * 100}%`,
                width: `${(nodeW / width) * 100}%`,
              }}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="diagram__label">{n.label}</span>
                {gridOn ? (
                  <span className="t-label text-muted text-[9px]">
                    C{n.col}:R{n.row}
                  </span>
                ) : null}
              </div>
              {n.sub && variant === 'full' ? <span className="diagram__sub">{n.sub}</span> : null}
            </div>
          )
        })}
      </div>
    </figure>
  )
}

/** Mobile rendering: the step's path as a readable vertical list (no pinning). */
export function DiagramPath({ diagram, step }: { diagram: Diagram; step: DiagramStep }) {
  const ids = step.path && step.path.length ? step.path : step.active
  const nodes = ids.map((id) => diagram.nodes.find((n) => n.id === id)!).filter(Boolean)
  return (
    <ol className="diagram-path" aria-label={`${diagram.title}, this step`}>
      {nodes.map((n, i) => (
        <li key={n.id} className={step.active.includes(n.id) ? 'is-active' : ''}>
          <span className="diagram-path__label">{n.label}</span>
          {n.sub ? <span className="t-label t-muted">{n.sub}</span> : null}
          {i < nodes.length - 1 ? (
            <span className="diagram-path__arrow" aria-hidden="true">
              ↓
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  )
}
