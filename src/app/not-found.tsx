import type { Metadata } from 'next'
import { Layer } from '@/components/layout/Layer'
import { MeltText } from '@/components/motion/MeltText'
import { PageTransition } from '@/components/motion/PageTransition'
import { ArrowLink } from '@/components/ui/ArrowLink'

export const metadata: Metadata = {
  title: 'Not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <PageTransition>
      <Layer
        ground="inverse"
        labelledBy="nf-title"
        className="flex min-h-[calc(100svh-4rem)] items-center text-center"
        innerClassName="flex flex-col items-center"
      >
        <MeltText
          as="h1"
          trigger="arrive"
          id="nf-title"
          className="t-display"
          text="Nothing"
          italic="here."
        />
        <p className="t-lead text-muted mt-6 max-w-[40ch]">
          The request went down the stack and nothing answered. The page may have moved, or the link
          may be wrong.
        </p>
        <nav
          aria-label="Leave this page"
          className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-4"
        >
          <ArrowLink href="/" back>
            Back to home
          </ArrowLink>
          <ArrowLink href="/work">See the work</ArrowLink>
        </nav>
      </Layer>
    </PageTransition>
  )
}
