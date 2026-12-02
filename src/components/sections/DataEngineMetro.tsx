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
    subtitle: 'Indexing & Stored Procedures',
    stations: ['Request', 'ASP.NET Core', 'ADO.NET', 'Stored Procs & Indexes', 'SQL Server'],
    activeStation: 3,
    summary:
      'Refactored reporting stored procedures, parameterized SQL queries, and table indexing accessed via ADO.NET — eliminating production query bottlenecks.',
    details: [
      { label: 'Access path', value: 'ADO.NET → Stored Procedures' },
      { label: 'Focus', value: 'Indexing & query execution paths' },
      { label: 'Outcome', value: 'Indexed proc throughput' },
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
  const stationCount = line.stations.length
  const packetLeftPct = ((line.activeStation + 0.5) / stationCount) * 100
  const railSpanPct = ((stationCount - 1) / stationCount) * 100
  const activeRailWidthPct = (line.activeStation / (stationCount - 1)) * railSpanPct
  const railStartPct = (0.5 / stationCount) * 100

  return (
    <div className="border-line bg-card/95 border p-4 sm:p-5">
      {/* Line Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="t-mono text-accent-text text-xs">Interactive Execution Rail</p>
          <p className="text-muted mt-1 text-sm">
            Select a backend track to trace the request packet
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Backend engineering tracks"
          className="bg-panel border-line flex flex-wrap gap-1 border p-1"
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
                className={`t-mono relative px-3 py-1.5 text-xs transition-colors ${
                  selected ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="metro-tab-pill"
                    className="bg-card border-line absolute inset-0 border"
                    transition={{ duration: dur.micro, ease: fmEase.out }}
                  />
                ) : null}
                <span className="relative z-10">{item.title}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Metro Track Visualizer: clean vertical trace on small mobile, horizontal animated rail >= 640px */}
      <div className="border-line relative mt-4 border-y py-4 sm:py-5">
        {/* Mobile vertical trace (< 640px) — hairline rows + registration squares */}
        <ol className="divide-line divide-y sm:hidden" aria-label="Execution stations">
          {line.stations.map((station, idx) => {
            const reached = idx <= line.activeStation
            const active = idx === line.activeStation
            return (
              <li key={station} className="flex items-center justify-between gap-3 py-2.5">
                <span className="flex items-center gap-2.5">
                  <span
                    className={`inline-block size-2 shrink-0 border ${
                      active
                        ? 'border-accent bg-accent'
                        : reached
                          ? 'border-accent bg-bg'
                          : 'border-field bg-bg'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="t-mono text-muted text-xs">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`t-mono text-xs ${
                      active ? 'text-accent-text font-semibold' : reached ? 'text-fg' : 'text-muted'
                    }`}
                  >
                    {station}
                  </span>
                </span>
                {active ? (
                  <span className="bg-accent text-on-accent t-mono px-2 py-0.5 text-xs font-semibold">
                    PKT
                  </span>
                ) : null}
              </li>
            )
          })}
        </ol>

        {/* Desktop horizontal trace (>= 640px): rail spans strictly between center 0 (10%) and center 4 (90%) */}
        <div className="relative hidden sm:block">
          {/* Base rail */}
          <div
            className="bg-line absolute top-8 h-[2px]"
            style={{ left: `${railStartPct}%`, right: `${railStartPct}%` }}
          />
          {/* Active progress rail */}
          <motion.div
            className="bg-accent absolute top-8 h-[2px] origin-left"
            style={{ left: `${railStartPct}%` }}
            animate={{ width: `${activeRailWidthPct}%` }}
            transition={{ duration: dur.base, ease: fmEase.out }}
          />
          {/* Animated Packet Train sitting clearly above the rail with 6px vertical air */}
          <motion.div
            aria-hidden="true"
            className="bg-accent text-on-accent t-mono absolute top-0 z-10 -translate-x-1/2 px-2 py-0.5 text-xs font-semibold"
            animate={{ left: `${packetLeftPct}%` }}
            transition={{ duration: dur.base, ease: fmEase.out }}
          >
            PKT
          </motion.div>

          {/* Stations: 32px top padding + -6px margin aligns 12px node center dead-on top-8 (32px) */}
          <div className="relative grid grid-cols-5 pt-8">
            {line.stations.map((station, idx) => {
              const reached = idx <= line.activeStation
              const active = idx === line.activeStation
              return (
                <div key={station} className="flex flex-col items-center text-center">
                  <span
                    className={`-mt-[6px] mb-2.5 size-3 border-2 transition-colors ${
                      active
                        ? 'border-accent bg-accent'
                        : reached
                          ? 'border-accent bg-bg'
                          : 'border-field bg-bg'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`t-mono text-xs ${
                      active ? 'text-accent-text font-semibold' : reached ? 'text-fg' : 'text-muted'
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
          className="mt-4 grid items-end gap-4 lg:grid-cols-12"
        >
          <div className="space-y-1.5 lg:col-span-6">
            <p className="t-mono text-accent-text text-xs">
              {line.index} · {line.subtitle}
            </p>
            <p className="text-muted text-sm leading-relaxed">{line.summary}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6">
            {line.details.map((d) => (
              <div key={d.label} className="border-line border-t pt-2.5">
                <p className="t-mono text-muted text-xs">{d.label}</p>
                <p className="mt-1 text-sm font-medium">{d.value}</p>
              </div>
            ))}
          </div>

          <div className="border-line col-span-full flex justify-end border-t pt-3">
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
