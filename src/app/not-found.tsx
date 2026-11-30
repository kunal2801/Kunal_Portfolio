import type { Metadata } from 'next'
import { Layer } from '@/components/layout/Layer'
import { MaskedLines } from '@/components/motion/MaskedLines'
import { PageTransition } from '@/components/motion/PageTransition'
import { RollText } from '@/components/motion/RollText'
import { TransitionLink } from '@/components/ui/TransitionLink'

export const metadata: Metadata = {
  title: 'Not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <PageTransition>
      <Layer
        ground="inverse"
        label="404 · Unmapped Route"
        labelledBy="nf-title"
        className="volumetric-glow flex min-h-[calc(100svh-4rem)] items-center"
      >
        <p className="t-display text-accent" aria-hidden="true">
          404
        </p>
        <MaskedLines
          as="h1"
          id="nf-title"
          className="t-h2 mt-6"
          lines={[{ text: 'Route not', italic: 'found.' }]}
        />
        <p className="t-lead measure t-muted mt-4">
          The request went down the stack and nothing answered. The page may have moved, or the link
          may be wrong.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <TransitionLink href="/" data-cursor="Home" className="btn roll-host">
            <RollText text="Back to home" />
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </TransitionLink>
          <TransitionLink href="/work" className="btn btn-secondary roll-host">
            <RollText text="See the work" />
          </TransitionLink>
        </div>
      </Layer>
    </PageTransition>
  )
}
