import { Layer } from '@/components/layout/Layer'
import { RevealText } from '@/components/motion/RevealText'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { WorkTable } from '@/components/work/WorkTable'
import { projects } from '@/data/projects'

export function SelectedWork() {
  return (
    <Layer layer={1} label="Service" labelledBy="work-title">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <RevealText as="h2" id="work-title" className="t-h2">
          Selected work
        </RevealText>
        <TransitionLink href="/work" className="link-u">
          All work ({projects.length}){' '}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </TransitionLink>
      </div>
      <WorkTable projects={projects} />
    </Layer>
  )
}
