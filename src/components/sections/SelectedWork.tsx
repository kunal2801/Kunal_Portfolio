import { RollText } from '@/components/motion/RollText'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { WorkShowcase } from '@/components/work/WorkShowcase'
import { projects } from '@/data/projects'

export function SelectedWork() {
  return (
    <section
      id="act-03"
      data-chapter="light"
      aria-labelledby="work-title"
      className="section-band bg-dots"
    >
      <div className="shell">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="t-mono text-accent mb-2">ACT 03 · SELECTED WORK</p>
            <h2 id="work-title" className="t-h2">
              Systems &amp;{' '}
              <span className="t-serif-italic text-accent font-normal">case studies.</span>
            </h2>
          </div>
          <TransitionLink
            href="/work"
            className="roll-host inline-flex items-center gap-1.5 font-medium"
            data-cursor="Archive"
          >
            <RollText text={`All work (${projects.length})`} />
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </TransitionLink>
        </div>

        <WorkShowcase projects={projects} />
      </div>
    </section>
  )
}
