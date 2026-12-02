import { RollText } from '@/components/motion/RollText'
import { WordHighlight } from '@/components/motion/WordHighlight'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'

const STATEMENT_TOKENS = [
  { text: 'I' },
  { text: 'build' },
  { text: 'React', accent: true },
  { text: 'and' },
  { text: 'Next.js', accent: true },
  { text: 'interfaces,' },
  { text: 'ASP.NET Core', accent: true },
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
      aria-label="Engineering thesis"
      className="bg-bg text-fg border-line relative flex flex-col justify-center overflow-x-clip border-b py-[clamp(4rem,10svh,7rem)] md:min-h-[calc(100svh-4rem)]"
    >
      <div className="arch-lines shell" aria-hidden="true">
        <div className="arch-lines__grid">
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
        </div>
      </div>

      <div className="shell grid-page relative z-10 gap-y-8">
        <div className="col-span-full flex flex-col justify-between gap-4 lg:col-span-3">
          <div className="t-mono space-y-1.5 text-xs">
            <p className="text-accent-text">Practice</p>
            <p className="text-muted">Full-stack &amp; data layers</p>
          </div>
          <p className="t-mono text-muted hidden text-xs lg:block">
            {profile.employer}
            <br />
            2+ yrs production
          </p>
        </div>

        <div className="col-span-full lg:col-span-9">
          <WordHighlight tokens={STATEMENT_TOKENS} />

          <div className="border-line mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
            <p className="t-mono text-muted text-xs">
              Frontend craft paired with relational database rigor
            </p>
            <TransitionLink
              href="/about"
              data-cursor="About"
              className="roll-host link-u inline-flex items-center gap-1.5 text-sm font-medium"
            >
              <RollText text="Experience & credentials" />
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
