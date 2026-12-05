'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { GlassSegmented } from '@/components/ui/GlassSegmented'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { dur, fmEase } from '@/lib/motion'

type LineId = 'tuning' | 'migration' | 'api'

const METRO_LINES: {
  id: LineId
  tab: string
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
    tab: 'Tuning',
    title: 'SQL Server Tuning',
    subtitle: 'Indexing & Stored Procedures',
    stations: ['Request', 'ASP.NET Core', 'ADO.NET', 'Stored Procs & Indexes', 'SQL Server'],
    activeStation: 3,
    summary:
      'Optimised SQL Server stored procedures, queries and indexing strategies accessed through ADO.NET, cutting data-retrieval latency by 20%.',
    details: [
      { label: 'Access path', value: 'ADO.NET → Stored Procedures' },
      { label: 'Focus', value: 'Indexing & query execution paths' },
      { label: 'Outcome', value: '20% lower retrieval latency' },
    ],
    href: '/work/query-performance-postgres-migration',
  },
  {
    id: 'migration',
    tab: 'Migration',
    title: 'PostgreSQL Migration',
    subtitle: 'SQL Server → Postgres',
    stations: ['App Logic', 'ADO.NET DAL', 'Procedure Adaptation', 'SQL Dialect', 'PostgreSQL'],
    activeStation: 4,
    summary:
      'Contributing to an active migration from SQL Server to PostgreSQL, adapting data access layers and stored-procedure logic for cross-platform compatibility.',
    details: [
      { label: 'Direction', value: 'MS SQL Server → PostgreSQL' },
      { label: 'Scope', value: 'DAL & stored-procedure logic' },
      { label: 'Status', value: 'In progress' },
    ],
    href: '/work/query-performance-postgres-migration',
  },
  {
    id: 'api',
    tab: 'Web API',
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
 * A request traced along a rail of stations, one line per piece of backend work.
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
    <div>
      {/* Line Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="t-h3">Trace a request.</h3>
          <p className="text-muted t-small mt-1">
            Pick a piece of backend work and follow the packet to where the change happened.
          </p>
        </div>

        <GlassSegmented
          label="Backend work"
          controls="metro-detail"
          size="md"
          options={METRO_LINES.map((l) => ({ value: l.id, label: l.tab }))}
          value={selectedId}
          onChange={setSelectedId}
        />
      </div>

      {/* Metro Track Visualizer: clean vertical trace on small mobile, horizontal animated rail >= 640px */}
      <div className="border-line relative mt-6 border-y py-5 sm:py-6">
        {/* Mobile vertical trace (< 640px) — hairline rows + registration squares */}
        <ol className="divide-line divide-y sm:hidden" aria-label="Execution stations">
          {line.stations.map((station, idx) => {
            const reached = idx <= line.activeStation
            const active = idx === line.activeStation
            return (
              <li key={station} className="flex items-center justify-between gap-3 py-2.5">
                <span className="flex items-center gap-2.5">
                  <span
                    className={`inline-block size-2 shrink-0 rounded-full border ${
                      active
                        ? 'border-accent bg-accent'
                        : reached
                          ? 'border-accent bg-bg'
                          : 'border-field bg-bg'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="t-label text-muted text-xs">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`t-label text-xs ${
                      active ? 'text-accent-text font-semibold' : reached ? 'text-fg' : 'text-muted'
                    }`}
                  >
                    {station}
                  </span>
                </span>
                {active ? (
                  <span className="bg-accent text-on-accent t-label rounded-full px-2 py-0.5 text-xs font-semibold">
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
            className="bg-accent text-on-accent t-label absolute top-0 z-10 -translate-x-1/2 rounded-full px-2 py-0.5 text-xs font-semibold"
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
                    className={`-mt-[6px] mb-2.5 size-3 rounded-full border-2 transition-colors ${
                      active
                        ? 'border-accent bg-accent'
                        : reached
                          ? 'border-accent bg-bg'
                          : 'border-field bg-bg'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`t-label text-xs ${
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
          id="metro-detail"
          aria-live="polite"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: dur.micro, ease: fmEase.out }}
          className="mt-4 grid items-end gap-4 lg:grid-cols-12"
        >
          <div className="space-y-1.5 lg:col-span-6">
            <h4 className="font-semibold">
              {line.title} <span className="text-muted font-normal">· {line.subtitle}</span>
            </h4>
            <p className="text-muted text-sm leading-relaxed">{line.summary}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6">
            {line.details.map((d) => (
              <div key={d.label} className="border-line border-t pt-2.5">
                <p className="t-label text-muted text-xs">{d.label}</p>
                <p className="mt-1 text-sm font-medium">{d.value}</p>
              </div>
            ))}
          </div>

          <div className="border-line col-span-full flex justify-end border-t pt-3">
            <TransitionLink href={line.href} className="chev-link t-small">
              Read the case study
              <ChevronRight aria-hidden="true" />
            </TransitionLink>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
