'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Code2, Database, GitCompare } from 'lucide-react'
import { useState } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { dur, fmEase } from '@/lib/motion'

type TabId = 'api' | 'tuning' | 'migration'

const TABS: {
  id: TabId
  num: string
  label: string
  icon: typeof Code2
  href: string
  cta: string
}[] = [
  {
    id: 'api',
    num: '01',
    label: 'Web API',
    icon: Code2,
    href: '/work/dotnet-web-api',
    cta: 'Open Web API case study',
  },
  {
    id: 'tuning',
    num: '02',
    label: 'SQL Tuning',
    icon: Database,
    href: '/work/query-performance-postgres-migration',
    cta: 'Open −20% latency case study',
  },
  {
    id: 'migration',
    num: '03',
    label: 'PG Migration',
    icon: GitCompare,
    href: '/work/query-performance-postgres-migration',
    cta: 'Open migration case study',
  },
]

export function HeroWorkbench() {
  const [active, setActive] = useState<TabId>('api')
  const currentTab = TABS.find((t) => t.id === active) ?? TABS[0]

  return (
    <div
      data-ground="inverse"
      className="bg-bg text-fg border-line relative z-10 overflow-hidden rounded-[var(--radius-md)] border shadow-2xl"
    >
      {/* Window chrome */}
      <div className="border-line flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <i className="bg-muted/40 block size-2.5 rounded-full" />
            <i className="bg-muted/40 block size-2.5 rounded-full" />
            <i className="bg-muted/40 block size-2.5 rounded-full" />
          </span>
          <span className="t-mono text-muted ml-1">kunal-backend · workbench</span>
        </div>

        <div
          role="tablist"
          aria-label="Engineering samples"
          className="bg-panel border-line flex items-center gap-1 rounded-[var(--radius-xs)] border p-1"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon
            const selected = active === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`workbench-panel-${tab.id}`}
                id={`workbench-tab-${tab.id}`}
                onClick={() => setActive(tab.id)}
                className={`relative inline-flex min-h-8 items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs font-medium transition-colors ${
                  selected ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="hero-workbench-tab"
                    className="bg-card border-line absolute inset-0 rounded-[4px] border"
                    transition={{ duration: dur.micro, ease: fmEase.out }}
                  />
                ) : null}
                <Icon className="relative z-10 size-3.5" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab content */}
      <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {active === 'api' && (
              <motion.div
                key="api"
                id="workbench-panel-api"
                role="tabpanel"
                aria-labelledby="workbench-tab-api"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: dur.micro, ease: fmEase.out }}
              >
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="t-mono text-muted">Controllers/RecordsController.cs</span>
                  <span className="t-mono text-accent">ASP.NET Core · EF Core · JWT</span>
                </div>
                <pre className="panel-surface text-fg overflow-x-auto p-3.5 font-mono text-[12.5px] leading-relaxed">
                  <code>{`[ApiController, Route("api/v1/[controller]")]
[Authorize(Roles = "Admin,Operator")]
public class RecordsController(IRecordRepo repo)
  : ControllerBase
{
  [HttpGet("{id:int}")]
  [ProducesResponseType(typeof(RecordDto), 200)]
  public async Task<IActionResult> GetById(
    int id, CancellationToken ct)
  {
    var item = await repo.GetAsync(id, ct);
    return item is null ? NotFound() : Ok(item);
  }
}`}</code>
                </pre>
              </motion.div>
            )}

            {active === 'tuning' && (
              <motion.div
                key="tuning"
                id="workbench-panel-tuning"
                role="tabpanel"
                aria-labelledby="workbench-tab-tuning"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: dur.micro, ease: fmEase.out }}
              >
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="t-mono text-muted">SQL Server · Stored Procedures</span>
                  <span className="t-mono text-accent">−20% retrieval latency</span>
                </div>
                <pre className="panel-surface text-fg overflow-x-auto p-3.5 font-mono text-[12.5px] leading-relaxed">
                  <code>{`-- ADO.NET -> Tuned Procedure + Indexing Strategy
CREATE OR ALTER PROCEDURE dbo.usp_GetWorkflowReport
  @CategoryId INT,
  @FromDate   DATETIME2
AS
BEGIN
  SET NOCOUNT ON;
  SELECT r.ReportId, r.CategoryId, r.Status, r.UpdatedAt
  FROM dbo.WorkflowReports AS r
  WHERE r.CategoryId = @CategoryId
    AND r.UpdatedAt >= @FromDate;
END`}</code>
                </pre>
              </motion.div>
            )}

            {active === 'migration' && (
              <motion.div
                key="migration"
                id="workbench-panel-migration"
                role="tabpanel"
                aria-labelledby="workbench-tab-migration"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: dur.micro, ease: fmEase.out }}
              >
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="t-mono text-muted">
                    Active Migration · SQL Server → PostgreSQL
                  </span>
                  <span className="t-mono text-accent">Cross-Platform Compatibility</span>
                </div>
                <div className="panel-surface space-y-2.5 p-3.5 text-sm">
                  <div className="border-line flex items-center justify-between border-b pb-2.5">
                    <div>
                      <p className="t-mono text-muted">01 · Source</p>
                      <p className="font-medium">SQL Server Stored Procedures &amp; T-SQL</p>
                    </div>
                    <span className="t-mono text-muted">ADO.NET</span>
                  </div>
                  <div className="border-line flex items-center justify-between border-b pb-2.5">
                    <div>
                      <p className="t-mono text-muted">02 · Adaptation</p>
                      <p className="font-medium">Data Access Layer &amp; Procedure Logic</p>
                    </div>
                    <span className="t-mono text-accent">Adapting</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="t-mono text-muted">03 · Target</p>
                      <p className="font-medium">PostgreSQL Production Compatibility</p>
                    </div>
                    <span className="t-mono text-fg">Active</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Side status column */}
        <div className="panel-surface flex flex-col justify-between gap-3 p-3.5 lg:col-span-4">
          <div className="space-y-3">
            <div>
              <p className="t-mono text-muted">Platform</p>
              <p className="mt-0.5 text-sm font-medium">Global Checks AI (BLYD Group)</p>
            </div>
            <div className="border-line border-t pt-3">
              <p className="t-mono text-muted">Core stack</p>
              <p className="mt-0.5 text-sm font-medium">ASP.NET Core · C# · ADO.NET</p>
            </div>
            <div className="border-line border-t pt-3">
              <p className="t-mono text-muted">Verified impact</p>
              <p className="text-accent mt-0.5 text-sm font-medium">−20% retrieval latency</p>
            </div>
          </div>

          <TransitionLink
            href={currentTab.href}
            data-cursor="Open"
            className="link-u border-line inline-flex items-center justify-between border-t pt-3 text-sm font-medium"
          >
            <span>{currentTab.cta}</span>
            <ArrowRight className="arrow size-3.5" aria-hidden="true" />
          </TransitionLink>
        </div>
      </div>
    </div>
  )
}
