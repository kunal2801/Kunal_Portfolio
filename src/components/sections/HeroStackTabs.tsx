'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { LocalTime } from '@/components/ui/LocalTime'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { dur, fmEase } from '@/lib/motion'

type StackTabId = 'frontend' | 'backend' | 'data'

const STACK_LAYERS: {
  id: StackTabId
  num: string
  label: string
  tech: string
  trace: string
  href: string
  cta: string
}[] = [
  {
    id: 'frontend',
    num: '01',
    label: 'Interface',
    tech: 'React · UI Systems',
    trace:
      'Component interfaces, accessible semantics, and responsive client state built in React across web apps.',
    href: '/work/chat-room-app',
    cta: 'Chat Room study',
  },
  {
    id: 'backend',
    num: '02',
    label: 'Services',
    tech: 'ASP.NET Core · C#',
    trace:
      'Modular MVC workflows and RESTful Web APIs with EF Core, repository DI, and JWT authorization.',
    href: '/work/dotnet-web-api',
    cta: '.NET Web API study',
  },
  {
    id: 'data',
    num: '03',
    label: 'Data Layer',
    tech: 'SQL Server → Postgres',
    trace:
      'Refactored ADO.NET stored procedures & indexes (−20% latency) alongside live PostgreSQL migration.',
    href: '/work/query-performance-postgres-migration',
    cta: 'SQL tuning study',
  },
]

/**
 * Interactive 3-lane architecture trace rail (`assigned.html` darkroom plate),
 * allowing visitors to switch active engineering layers inline in the first viewport.
 */
export function HeroStackTabs() {
  const [active, setActive] = useState<StackTabId>('frontend')
  const current = STACK_LAYERS.find((item) => item.id === active) ?? STACK_LAYERS[0]

  return (
    <aside
      aria-label="Active engineering stack"
      className="border-line bg-card rounded-[var(--radius-sm)] border p-4 sm:p-5"
    >
      <div className="t-mono mb-3 flex items-center justify-between gap-2 text-xs tracking-[0.06em] uppercase">
        <span className="text-accent-text">Active Stack</span>
        <span className="text-muted">
          {profile.location.split(',')[0]} ·{' '}
          <LocalTime timeZone={profile.timeZone} label={profile.timeZoneLabel} />
        </span>
      </div>

      <div role="tablist" aria-label="Engineering layers" className="border-line border-b">
        {STACK_LAYERS.map((layer) => {
          const selected = layer.id === active
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(layer.id)}
              className={`border-line relative flex w-full items-center justify-between gap-3 border-t py-2.5 text-left transition-colors ${
                selected ? 'text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              <span className="flex items-center gap-2.5 text-sm font-medium">
                {selected ? (
                  <span className="bg-accent inline-block size-1.5 shrink-0" aria-hidden="true" />
                ) : null}
                <span className={`t-mono text-xs ${selected ? 'text-accent-text' : 'text-muted'}`}>
                  {layer.num}
                </span>
                <span>{layer.label}</span>
              </span>
              <span className="t-mono text-muted text-xs">{layer.tech}</span>
              {selected ? (
                <motion.span
                  layoutId="hero-lane-indicator"
                  className="bg-accent absolute inset-x-0 bottom-0 h-px"
                  transition={{ duration: dur.micro, ease: fmEase.out }}
                />
              ) : null}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: dur.micro, ease: fmEase.out }}
          className="pt-3"
        >
          <p className="text-muted text-sm leading-relaxed">{current.trace}</p>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="t-mono text-accent-text text-xs">{current.tech}</span>
            <TransitionLink
              href={current.href}
              data-cursor="Inspect"
              className="link-u t-mono text-fg inline-flex items-center gap-1 text-xs"
            >
              <span>{current.cta}</span>
              <ArrowRight className="arrow size-3" aria-hidden="true" />
            </TransitionLink>
          </div>
        </motion.div>
      </AnimatePresence>
    </aside>
  )
}
