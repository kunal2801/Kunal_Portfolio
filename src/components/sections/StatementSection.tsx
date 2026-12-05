import { ChevronRight } from 'lucide-react'
import { WordHighlight } from '@/components/motion/WordHighlight'
import { TransitionLink } from '@/components/ui/TransitionLink'

const STATEMENT_TOKENS = [
  { text: 'I' },
  { text: 'build' },
  { text: 'React', accent: true },
  { text: 'interfaces,' },
  { text: 'ASP.NET Core', accent: true },
  { text: 'APIs' },
  { text: 'and' },
  { text: 'the' },
  { text: 'stored' },
  { text: 'procedures' },
  { text: 'beneath' },
  { text: 'them,' },
  { text: 'tuning' },
  { text: 'SQL Server', accent: true },
  { text: 'and' },
  { text: 'helping' },
  { text: 'migrate' },
  { text: 'the' },
  { text: 'platform' },
  { text: 'to' },
  { text: 'PostgreSQL.', accent: true },
]

/** The thesis, set large and centred, lighting up word by word as it crosses the viewport. It
 * shares the hero's black, so the page leaves the black hole without a seam; the first light
 * chapter starts at the work. */
export function StatementSection() {
  return (
    <section
      id="act-02"
      data-chapter="dark"
      aria-label="What I build"
      className="section-band flex flex-col justify-center md:min-h-svh"
    >
      <div className="shell relative z-10 text-center">
        <WordHighlight
          tokens={STATEMENT_TOKENS}
          className="t-h2 mx-auto max-w-[24ch] leading-[1.14]"
        />
        <TransitionLink href="/about" className="chev-link t-lead mt-10">
          Experience and credentials
          <ChevronRight aria-hidden="true" />
        </TransitionLink>
      </div>
    </section>
  )
}
