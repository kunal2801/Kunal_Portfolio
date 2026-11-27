import type { Metadata } from 'next'
import { Layer } from '@/components/layout/Layer'
import { PageTransition } from '@/components/motion/PageTransition'
import { RevealText } from '@/components/motion/RevealText'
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
      <Layer layer={0} label="Work" labelledBy="work-heading" className="!pb-12">
        <div className="grid-page gap-y-6">
          <RevealText
            as="h1"
            id="work-heading"
            trigger="load"
            className="t-statement col-span-full lg:col-span-6"
          >
            Work
          </RevealText>
          <p className="t-lead measure col-span-full lg:col-span-5 lg:col-start-8 lg:self-end">
            Two pieces of production work from my role at Global Checks AI, and two independent
            projects. Each case study follows a request through the system.
          </p>
        </div>
      </Layer>
      <Layer layer={1} label="Index">
        <WorkIndex projects={projects} />
      </Layer>
    </PageTransition>
  )
}
