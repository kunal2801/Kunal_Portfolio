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
      <SelectedWork />
      <AboutTeaser />
      <StackSection />
      <ContactCTA />
    </PageTransition>
  )
}
