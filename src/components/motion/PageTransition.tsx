import { ViewTransition, type ReactNode } from 'react'
import { BurnAnchor } from './BurnAnchor'

/**
 * How a page arrives.
 *
 * `route` (every page but a case study): the page burn. On a link's page change the new page
 * burns through the old one from the point that was clicked: an amber ember line on a lumpy
 * front, char behind it that cools away (src/lib/burn.ts). The empty full-screen `burn`
 * element carries the fire's canvas; its live transition image lies over both pages. On any
 * other change (browser back/forward, the command palette) the page simply crossfades.
 *
 * `sheet` (a case study): it rises over the page it was opened from and sinks back when it
 * leaves, and project titles travel into place.
 *
 * The header holds still in both. CSS lives under "Route transitions" in globals.css.
 * Reduced motion makes every change instant.
 */
export function PageTransition({
  children,
  variant = 'route',
}: {
  children: ReactNode
  variant?: 'route' | 'sheet'
}) {
  if (variant === 'sheet') {
    return (
      <ViewTransition enter="sheet" exit="sheet" default="none">
        <div>{children}</div>
      </ViewTransition>
    )
  }
  return (
    <>
      <ViewTransition enter="burn" exit="burn" default="none">
        <div aria-hidden="true" className="burn" />
      </ViewTransition>
      <ViewTransition enter="burn-in" exit="burn-out" default="none">
        <div>
          <BurnAnchor />
          {children}
        </div>
      </ViewTransition>
    </>
  )
}
