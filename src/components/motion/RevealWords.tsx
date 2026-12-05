'use client'

import { Fragment, useEffect, useRef, type CSSProperties } from 'react'
import { onceInView } from '@/lib/inview'
import { MeltText } from './MeltText'

type Props = {
  text: string
  /** The one emphasised word, set in the serif accent after `text`. */
  italic?: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  id?: string
  className?: string
}

/**
 * A heading that melts in the first time it nears the viewport (see MeltText): amber liquid
 * condensing into type from the left, then cooling to ink. Plays once. Visible without JS and
 * under reduced motion.
 */
export function RevealWords({ text, italic, as = 'h2', id, className = '' }: Props) {
  return (
    <MeltText trigger="view" text={text} italic={italic} as={as} id={id} className={className} />
  )
}

/**
 * A list set as one large line, items divided by slashes ("Interfaces / APIs / Data layers"),
 * revealed item by item the same way. The slashes are drawn, not read: the element is named
 * by `label` followed by the items as a plain list.
 */
export function RevealList({
  items,
  label,
  as = 'p',
  id,
  className = '',
}: {
  items: string[]
  label?: string
  as?: 'h2' | 'p'
  id?: string
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null)
  const Tag = as

  useEffect(() => {
    const el = ref.current
    if (!el || !document.documentElement.classList.contains('motion')) return
    el.classList.add('is-pending')
    return onceInView(el, () => el.classList.replace('is-pending', 'is-in'), '0px 0px -8% 0px')
  }, [])

  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal-words reveal-list ${className}`}
      aria-label={`${label ? `${label}: ` : ''}${items.join(', ')}`}
    >
      {items.map((item, i) => (
        // The space between items sits outside the unbreakable item, so the list wraps there.
        <Fragment key={item}>
          <span aria-hidden="true" className="reveal-list__item">
            <span className="reveal-words__w" style={{ '--i': i * 2 } as CSSProperties}>
              {item}
            </span>
            {i < items.length - 1 ? (
              <span
                className="reveal-list__sep reveal-words__w"
                style={{ '--i': i * 2 + 1 } as CSSProperties}
              >
                /
              </span>
            ) : null}
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  )
}
