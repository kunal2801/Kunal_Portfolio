import { ArrowLeft, ArrowRight } from 'lucide-react'
import { TransitionLink } from '@/components/ui/TransitionLink'

type Props = {
  href: string
  children: string
  /** Points back: the arrow leads, and leaves to the left. */
  back?: boolean
  className?: string
}

/**
 * A text link over a hairline. On hover the words roll up and are replaced by themselves, the
 * arrow slides out and a fresh one slides in behind it, and the line darkens to full ink.
 */
export function ArrowLink({ href, children, back = false, className = '' }: Props) {
  const Arrow = back ? ArrowLeft : ArrowRight
  const arrows = (
    <span className="arrow-link__arrows" aria-hidden="true">
      <Arrow />
      <Arrow />
    </span>
  )
  return (
    <TransitionLink
      href={href}
      className={`arrow-link ${back ? 'arrow-link--back' : ''} ${className}`}
    >
      {back ? arrows : null}
      <span className="arrow-link__roll">
        <span className="arrow-link__t">{children}</span>
        <span className="arrow-link__t arrow-link__t--b" aria-hidden="true">
          {children}
        </span>
      </span>
      {back ? null : arrows}
    </TransitionLink>
  )
}
