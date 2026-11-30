'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { dur, fmEase } from '@/lib/motion'

type LineId = 'tuning' | 'migration' | 'api'

const METRO_LINES: {
  id: LineId
  index: string
  title: string
  subtitle: string
  stations: string[]
  activeStation: number
  summary: string
  details: { label: string; value: string }[]
  href: string
}[] = [
  {
    id: 'tuning',
    index: 'LINE 01',
    title: 'SQL Server Tuning',
    subtitle: '−20% retrieval latency',
    stations: ['Request', 'ASP.NET Core', 'ADO.NET', 'Stored Procs & Indexes', 'SQL Server'],
    activeStation: 3,
    summary:
      'Refactored reporting stored procedures, parameterized SQL queries, and table indexing accessed via ADO.NET — cutting production data-retrieval latency by 20%.',
    details: [
      { label: 'Access path', value: 'ADO.NET → Stored Procedures' },
      { label: 'Focus', value: 'Indexing & query execution paths' },
      { label: 'Impact', value: '−20% data-retrieval latency' },
    ],
    href: '/work/query-performance-postgres-migration',
  },
  {
    id: 'migration',
    index: 'LINE 02',
    title: 'PostgreSQL Migration',
    subtitle: 'SQL Server → Postgres',
    stations: ['App Logic', 'ADO.NET DAL', 'Procedure Adaptation', 'SQL Dialect', 'PostgreSQL'],
    activeStation: 4,
    summary:
      'Actively migrating platform workloads from SQL Server to PostgreSQL by adapting data access layers and translating stored-procedure logic for cross-platform compatibility.',
    details: [
      { label: 'Direction', value: 'MS SQL Server → PostgreSQL' },
      { label: 'Scope', value: 'DAL & stored-procedure logic' },
      { label: 'Status', value: 'Active production migration' },
    ],
    href: '/work/query-performance-postgres-migration',
  },
  {
    id: 'api',
    index: 'LINE 03',
    title: 'ASP.NET Core Web API',
    subtitle: 'EF Core · JWT · Swagger',
    stations: ['HTTP Client', 'Auth & Role Guard', 'Controller', 'Repository + DI', 'SQL Server'],
    activeStation: 3,
    summary:
      'Built clean RESTful CRUD APIs using ASP.NET Core, Entity Framework Core code-first models, repository pattern, dependency injection, JWT role auth, and OpenAPI docs.',
    details: [
      { label: 'Architecture', value: 'Repository Pattern + DI' },
      { label: 'Security', value: 'JWT Bearer + Role Authorization' },
      { label: 'Docs', value: 'Swagger / OpenAPI' },
    ],
    href: '/work/dotnet-web-api',
  },
]

/**
 * Interactive Backend Metro Track (inspired by justkamalthings.com's Open-Source Metro Visualizer).
 * Switching lines animates the request packet along the rail to the active node.
 */
export function DataEngineMetro() {
  const [selectedId, setSelectedId] = useState<LineId>('tuning')
  const line = METRO_LINES.find((l) => l.id === selectedId) ?? METRO_LINES[0]
  const packetPct = (line.activeStation / (line.stations.length - 1)) * 100

  return (
    <div className="card-surface p-5 sm:p-7">
      {/* Line Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="t-mono text-accent">Interactive Execution Rail</p>
          <p className="text-muted mt-1 text-sm">
            Select a backend track to trace the request packet
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Backend engineering tracks"
          className="bg-panel border-line flex flex-wrap gap-1 rounded-[var(--radius-sm)] border p-1"
        >
          {METRO_LINES.map((item) => {
            const selected = item.id === selectedId
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setSelectedId(item.id)}
                className={`t-mono relative rounded-[4px] px-3 py-1.5 text-xs transition-colors ${
                  selected ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="metro-tab-pill"
                    className="bg-card border-line absolute inset-0 rounded-[4px] border"
                    transition={{ duration: dur.micro, ease: fmEase.out }}
                  />
                ) : null}
                <span className="relative z-10">{item.title}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Metro Track Visualizer */}
      <div className="panel-surface relative mt-6 overflow-x-auto px-6 py-8">
        <div className="relative min-w-[540px]">
          {/* Base rail */}
          <div className="bg-line absolute top-3.5 right-6 left-6 h-[2px]" />
          {/* Active progress rail */}
          <motion.div
            className="bg-accent absolute top-3.5 left-6 h-[2px] origin-left"
            animate={{ width: `calc(${packetPct}% - 12px)` }}
            transition={{ duration: dur.base, ease: fmEase.out }}
          />
          {/* Animated Packet Train */}
          <motion.div
            aria-hidden="true"
            className="bg-accent text-on-accent t-mono absolute top-0 -translate-x-1/2 rounded-full px-2.5 py-0.5 text-[10px] font-semibold shadow-lg"
            animate={{ left: `${packetPct}%` }}
            transition={{ duration: dur.base, ease: fmEase.out }}
          >
            PKT
          </motion.div>

          {/* Stations */}
          <div className="relative grid grid-cols-5 pt-7">
            {line.stations.map((station, idx) => {
              const reached = idx <= line.activeStation
              const active = idx === line.activeStation
              return (
                <div key={station} className="flex flex-col items-center text-center">
                  <span
                    className={`-mt-[19px] mb-3 size-3 rounded-full border-2 transition-colors ${
                      active
                        ? 'border-accent bg-accent ring-accent/25 ring-4'
                        : reached
                          ? 'border-accent bg-bg'
                          : 'border-field bg-bg'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`t-mono text-[11px] ${
                      active ? 'text-accent font-semibold' : reached ? 'text-fg' : 'text-muted'
                    }`}
                  >
                    {station}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Selected Track Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={line.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: dur.micro, ease: fmEase.out }}
          className="mt-6 grid items-end gap-6 lg:grid-cols-12"
        >
          <div className="space-y-2 lg:col-span-6">
            <p className="t-mono text-accent">
              {line.index} · {line.subtitle}
            </p>
            <p className="text-muted text-[0.9375rem] leading-relaxed">{line.summary}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-6">
            {line.details.map((d) => (
              <div key={d.label} className="panel-surface p-3">
                <p className="t-mono text-muted text-[10px]">{d.label}</p>
                <p className="mt-1 text-xs font-medium">{d.value}</p>
              </div>
            ))}
          </div>

          <div className="border-line col-span-full flex justify-end border-t pt-4">
            <TransitionLink
              href={line.href}
              className="link-u inline-flex items-center gap-1.5 text-sm font-medium"
            >
              Read full case study
              <ArrowRight className="arrow size-3.5" aria-hidden="true" />
            </TransitionLink>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
