'use client'

import {
  GlassButtonGroup,
  GlassButtonGroupItem,
} from '@/components/liquid-glass/glass-button-group'

export type SegmentOption<T extends string> = { value: T; label: string; count?: number }

type Props<T extends string> = {
  label: string
  options: readonly SegmentOption<T>[]
  value: T
  onChange: (value: T) => void
  /** Optional element id each option controls (a panel that shows the chosen content). */
  controls?: string
  size?: 'md' | 'lg'
  className?: string
}

/**
 * A segmented control on one body of Liquid Glass: the group is the glass, its options are
 * plain buttons, and the chosen one carries an ink pill. One tab stop; arrow keys move.
 */
export function GlassSegmented<T extends string>({
  label,
  options,
  value,
  onChange,
  controls,
  size = 'lg',
  className = '',
}: Props<T>) {
  return (
    <GlassButtonGroup aria-label={label} size={size} className={`bg-card text-fg ${className}`}>
      {options.map((o) => {
        const active = o.value === value
        return (
          <GlassButtonGroupItem
            key={o.value}
            aria-pressed={active}
            aria-controls={controls}
            onClick={() => onChange(o.value)}
            className={`transition-colors duration-200 ${
              active ? 'bg-fg text-bg' : 'text-muted hover:text-fg'
            }`}
          >
            {o.label}
            {o.count !== undefined ? (
              <span className={`tabular-nums ${active ? 'opacity-70' : ''}`}>{o.count}</span>
            ) : null}
          </GlassButtonGroupItem>
        )
      })}
    </GlassButtonGroup>
  )
}
