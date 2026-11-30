import { WordHighlight } from '@/components/motion/WordHighlight'

const STATEMENT_TOKENS = [
  { text: 'I' },
  { text: 'engineer' },
  { text: 'ASP.NET Core', accent: true },
  { text: 'MVC' },
  { text: 'modules,' },
  { text: 'RESTful' },
  { text: 'Web' },
  { text: 'APIs,' },
  { text: 'and' },
  { text: 'stored-procedure' },
  { text: 'data' },
  { text: 'layers' },
  { text: '—' },
  { text: 'cutting' },
  { text: 'SQL Server', accent: true },
  { text: 'retrieval' },
  { text: 'latency' },
  { text: 'by' },
  { text: '−20%', accent: true },
  { text: 'while' },
  { text: 'migrating' },
  { text: 'production' },
  { text: 'workloads' },
  { text: 'to' },
  { text: 'PostgreSQL.', accent: true },
]

export function StatementSection() {
  return (
    <section
      id="act-02"
      data-chapter="light"
      aria-labelledby="statement-label"
      className="section-band border-line border-b"
    >
      <div className="shell grid-page gap-y-6">
        <div className="col-span-full lg:col-span-3">
          <p id="statement-label" className="t-mono text-accent">
            ACT 02 · NARRATIVE
          </p>
          <p className="t-mono text-muted mt-2">Backend precision</p>
        </div>
        <div className="col-span-full lg:col-span-9">
          <WordHighlight tokens={STATEMENT_TOKENS} />
        </div>
      </div>
    </section>
  )
}
