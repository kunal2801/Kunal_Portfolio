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
      className="section-band flex flex-col justify-center !py-[clamp(3rem,6.5svh,4.75rem)] md:min-h-[calc(100svh-4rem)]"
    >
      <div className="arch-lines shell" aria-hidden="true">
        <div className="arch-lines__grid">
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
        </div>
      </div>

      <div className="shell relative z-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 lg:mb-8">
          <h2 id="work-title" className="t-h2">
            Systems &amp; <span className="text-accent-text font-semibold">case studies.</span>
          </h2>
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
