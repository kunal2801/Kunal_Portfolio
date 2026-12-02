import type { ReactNode } from 'react'

type Ground = 'base' | 'surface' | 'inverse'

type Props = {
  ground?: Ground
  layer?: 0 | 1 | 2 | 3
  id?: string
  labelledBy?: string
  seams?: boolean
  className?: string
  innerClassName?: string
  children: ReactNode
}

export function Layer({
  ground,
  layer,
  id,
  labelledBy,
  seams = true,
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
      {seams ? (
        <div className="arch-lines shell" aria-hidden="true">
          <div className="arch-lines__grid">
            <div className="arch-lines__col" />
            <div className="arch-lines__col" />
            <div className="arch-lines__col" />
            <div className="arch-lines__col" />
          </div>
        </div>
      ) : null}
      <div className={`shell relative z-10 ${innerClassName}`}>{children}</div>
    </section>
  )
}
