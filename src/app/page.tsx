import { Suspense } from 'react'
import { PageTransition } from '@/components/motion/PageTransition'
import { AboutTeaser } from '@/components/sections/AboutTeaser'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { Hero } from '@/components/sections/Hero'
import { SelectedWork } from '@/components/sections/SelectedWork'
import { StackSection } from '@/components/sections/StackSection'

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      {/* Boundaries let React hydrate below-the-fold sections as separate, yielding tasks. */}
      <Suspense>
        <SelectedWork />
      </Suspense>
      <Suspense>
        <AboutTeaser />
      </Suspense>
      <Suspense>
        <StackSection />
      </Suspense>
      <Suspense>
        <ContactCTA />
      </Suspense>
    </PageTransition>
  )
}
