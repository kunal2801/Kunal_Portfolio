import { IrisSection } from '@/components/motion/IrisSection'
import { Metric } from '@/components/ui/Metric'
import { DataEngineMetro } from './DataEngineMetro'
import { StackLayers } from './StackLayers'

export function StackSection() {
  return (
    <IrisSection
      id="act-04"
      labelledBy="stack-title"
      className="flex flex-col justify-center !py-[clamp(1.75rem,3.5svh,2.75rem)] md:min-h-[calc(100svh-4rem)]"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <h2 id="stack-title" className="t-h2">
          Performance,{' '}
          <span className="text-accent-text font-semibold">migration &amp; stack.</span>
        </h2>
        <Metric value={20} prefix="−" suffix="%" label="Data-retrieval latency" />
      </div>

      <DataEngineMetro />

      <div className="mt-4">
        <StackLayers compact />
      </div>
    </IrisSection>
  )
}
