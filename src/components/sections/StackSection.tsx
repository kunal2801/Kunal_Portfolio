import { Layer } from '@/components/layout/Layer'
import { RevealText } from '@/components/motion/RevealText'
import { Metric } from '@/components/ui/Metric'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { StackLayers } from './StackLayers'

export function StackSection() {
  return (
    <Layer layer={2} label="Data" labelledBy="stack-title">
      <RevealText as="h2" id="stack-title" className="t-h2 mb-10">
        The stack
      </RevealText>
      <StackLayers />

      <div className="grid-page mt-[var(--section-y)] items-end gap-y-6">
        <Metric
          value={20}
          prefix="−"
          suffix="%"
          label="Data-retrieval latency"
          className="col-span-full lg:col-span-5"
        />
        <div className="col-span-full space-y-4 lg:col-span-6 lg:col-start-7">
          <p className="t-lead measure">
            Cut by optimizing SQL Server stored procedures, queries and indexing strategies accessed
            via ADO.NET. Next: helping move the data layer from SQL Server to PostgreSQL.
          </p>
          <TransitionLink
            href="/work/query-performance-postgres-migration"
            className="link-u inline-block"
          >
            Read the case study{' '}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </TransitionLink>
        </div>
      </div>
    </Layer>
  )
}
