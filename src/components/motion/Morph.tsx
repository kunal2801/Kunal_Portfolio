import { ViewTransition, type ReactNode } from 'react'

/**
 * Names an element so it carries across a page change: when the next page renders an element
 * with the same name, the browser moves and scales one into the other instead of fading them
 * separately (CSS: `.morph` in globals.css). `default="none"` keeps it still during unrelated
 * transitions; `share` keeps the pair morphing, except in a `route` change, where the title
 * stays part of its page so the page burn takes it with the rest.
 */
export function Morph({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share={{ route: 'none', default: 'morph' }} default="none">
      {children}
    </ViewTransition>
  )
}

/** The shared name for a project's title, on its tiles and its case-study heading. */
export const projectTitleName = (slug: string) => `project-title-${slug}`
