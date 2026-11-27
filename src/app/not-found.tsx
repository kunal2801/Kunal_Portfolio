import type { Metadata } from 'next'
import { Layer } from '@/components/layout/Layer'
import { TransitionLink } from '@/components/ui/TransitionLink'

export const metadata: Metadata = {
  title: 'Not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <Layer layer={2} label="404" labelledBy="nf-title" className="min-h-[calc(100svh-4rem)]">
      <p className="t-display" aria-hidden="true">
        404
      </p>
      <h1 id="nf-title" className="t-h2 mt-6">
        Route not found.
      </h1>
      <p className="t-lead measure t-muted mt-4">
        The request went down the stack and nothing answered. The page may have moved, or the link
        may be wrong.
      </p>
      <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <TransitionLink href="/" className="link-u">
          Back to home{' '}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </TransitionLink>
        <TransitionLink href="/work" className="link-u">
          See the work{' '}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </TransitionLink>
      </p>
    </Layer>
  )
}
