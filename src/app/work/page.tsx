import type { Metadata } from 'next'
import { Layer } from '@/components/layout/Layer'
import { MeltText } from '@/components/motion/MeltText'
import { PageTransition } from '@/components/motion/PageTransition'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { WorkIndex } from '@/components/work/WorkIndex'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected work by Kunal: ASP.NET Core platform modules, SQL Server performance tuning and a PostgreSQL migration, a secured .NET Web API and a real-time React chat app.',
  alternates: { canonical: '/work' },
  openGraph: { url: '/work' },
}

export default function WorkPage() {
  return (
    <PageTransition>
      <Layer
        ground="inverse"
        labelledBy="work-heading"
        className="!pt-[calc(var(--section-y)+2rem)] !pb-[clamp(3rem,8svh,5rem)]"
      >
        <ArrowLink href="/" back>
          Back to home
        </ArrowLink>
        <div className="grid-page mt-10 items-end gap-y-6">
          <MeltText
            as="h1"
            trigger="arrive"
            id="work-heading"
            className="t-display col-span-full lg:col-span-7"
            lines={[{ text: 'Every build,' }, { text: 'end to', italic: 'end.' }]}
          />
          <p className="t-lead text-muted col-span-full max-w-[44ch] lg:col-span-4 lg:col-start-9 lg:pb-[0.6em]">
            Two production platforms at Global Checks AI and two independent builds. Each case study
            traces an HTTP request from entry to storage.
          </p>
        </div>
      </Layer>
      <Layer ground="inverse" className="!pt-0">
        <WorkIndex projects={projects} />
        <nav
          aria-label="Leave the work index"
          className="border-line mt-[clamp(4rem,10svh,6rem)] flex flex-wrap items-center justify-between gap-6 border-t pt-8"
        >
          <ArrowLink href="/" back>
            Back to home
          </ArrowLink>
          <ArrowLink href="/about">About me</ArrowLink>
        </nav>
      </Layer>
    </PageTransition>
  )
}
