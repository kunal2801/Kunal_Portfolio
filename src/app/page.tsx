import { PageTransition } from '@/components/motion/PageTransition'
import { AboutTeaser } from '@/components/sections/AboutTeaser'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { Hero } from '@/components/sections/Hero'
import { SelectedWork } from '@/components/sections/SelectedWork'
import { StackSection } from '@/components/sections/StackSection'
import { StatementSection } from '@/components/sections/StatementSection'

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <StatementSection />
      <SelectedWork />
      <StackSection />
      <AboutTeaser />
      <ExperienceSection />
    </PageTransition>
  )
}
