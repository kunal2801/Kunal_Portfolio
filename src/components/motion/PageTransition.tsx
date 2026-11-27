import { ViewTransition, type ReactNode } from 'react'

/**
 * Signature #5, the trace wipe. Wraps a page's content. Navigations started by
 * <TransitionLink> carry the "route" type: the old page fades up and out while the new
 * one wipes in left → right behind a sweeping accent line (CSS in globals.css). Browser
 * back/forward carries no type, so it swaps instantly. Reduced motion zeroes the durations.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ route: 'route', default: 'none' }}
      exit={{ route: 'route', default: 'none' }}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  )
}
