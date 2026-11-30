import { IrisSection } from '@/components/motion/IrisSection'
import { Metric } from '@/components/ui/Metric'
import { DataEngineMetro } from './DataEngineMetro'
import { StackLayers } from './StackLayers'

export function StackSection() {
  return (
    <IrisSection id="act-04" labelledBy="stack-title">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="t-mono text-accent mb-2">ACT 04 · DATA ENGINE</p>
          <h2 id="stack-title" className="t-h2">
            Performance,{' '}
            <span className="t-serif-italic text-accent font-normal">migration &amp; stack.</span>
          </h2>
        </div>
        <Metric value={20} prefix="−" suffix="%" label="Data-retrieval latency" />
      </div>

      <DataEngineMetro />

      <div className="mt-12">
        <StackLayers />
      </div>
    </IrisSection>
  )
}
