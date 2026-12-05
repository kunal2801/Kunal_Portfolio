import { LiquidHeading } from '@/components/motion/LiquidHeading'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { WorkReel } from '@/components/work/WorkReel'
import { projects } from '@/data/projects'

/** The case studies, under a title that sets out of molten light as it rises. */
export function SelectedWork() {
  return (
    <section id="act-03" data-chapter="dark" aria-labelledby="work-title" className="section-band">
      <div className="shell flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <LiquidHeading id="work-title" text="Selected" italic="work." className="t-display" />
        <ArrowLink href="/work" className="mb-[0.6em]">
          {`All work (${projects.length})`}
        </ArrowLink>
      </div>
      <WorkReel projects={projects} />
    </section>
  )
}
