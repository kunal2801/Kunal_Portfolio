import type { CSSProperties } from 'react'

/**
 * Character-staggered vertical roll micro-interaction (18ms per letter, inspired by aerukart.com).
 * Keeps clean single-string accessible text while animating visual duplicates on hover/focus.
 */
export function RollText({ text, className = '' }: { text: string; className?: string }) {
  const chars = Array.from(text)
  return (
    <span className={`roll-text ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((ch, i) => (
          <span key={`${ch}-${i}`} className="roll-text__char">
            <span className="roll-text__stack" style={{ '--char-i': i } as CSSProperties}>
              <span>{ch === ' ' ? '\u00A0' : ch}</span>
              <span className="roll-text__hover">{ch === ' ' ? '\u00A0' : ch}</span>
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}
