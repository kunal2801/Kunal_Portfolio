import { RevealWords } from '@/components/motion/RevealWords'
import { DataEngineMetro } from './DataEngineMetro'
import { StackLayers } from './StackLayers'

export function StackSection() {
  return (
    <section
      id="act-04"
      data-chapter="light"
      aria-labelledby="stack-title"
      className="section-band"
    >
      <div className="shell">
        <RevealWords
          id="stack-title"
          className="t-statement max-w-[20ch]"
          text="Faster queries. An active migration. The stack behind"
          italic="both."
        />

        <div className="card-surface mt-12 p-5 sm:p-8">
          <DataEngineMetro />
        </div>

        <div className="mt-12">
          <StackLayers compact />
        </div>
      </div>
    </section>
  )
}
