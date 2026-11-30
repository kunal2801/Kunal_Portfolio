import type { ReactNode } from 'react'

type Ground = 'base' | 'surface' | 'inverse'

type Props = {
  ground?: Ground
  layer?: 0 | 1 | 2 | 3
  label?: string
  id?: string
  labelledBy?: string
  className?: string
  innerClassName?: string
  children: ReactNode
}

export function Layer({
  ground,
  layer,
  label,
  id,
  labelledBy,
  className = '',
  innerClassName = '',
  children,
}: Props) {
  const activeGround =
    ground ?? (layer === 1 ? 'surface' : layer === 2 || layer === 3 ? 'inverse' : 'base')
  const chapter = activeGround === 'inverse' ? 'dark' : 'light'

  return (
    <section
      data-ground={activeGround}
      data-chapter={chapter}
      id={id}
      aria-labelledby={labelledBy}
      className={`section-band ${className}`}
    >
      <div className={`shell ${innerClassName}`}>
        {label ? <p className="t-mono text-accent mb-4">{label}</p> : null}
        {children}
      </div>
    </section>
  )
}
