import type { ReactNode } from 'react'
import { LayerMarker } from '@/components/motion/LayerMarker'
import type { Layer as LayerN } from '@/data/types'

type Props = {
  layer: LayerN
  /** Mono label next to the trace node, e.g. "Interface". Omit for no marker. */
  label?: string
  id?: string
  labelledBy?: string
  className?: string
  innerClassName?: string
  children: ReactNode
}

/** A full-bleed section on a given stack layer, with its trace marker. */
export function Layer({
  layer,
  label,
  id,
  labelledBy,
  className = '',
  innerClassName = '',
  children,
}: Props) {
  return (
    <section
      data-layer={layer}
      id={id}
      aria-labelledby={labelledBy}
      className={`layer ${className}`}
    >
      <div className={`shell ${innerClassName}`}>
        {label ? <LayerMarker layer={layer} label={label} /> : null}
        {children}
      </div>
    </section>
  )
}
