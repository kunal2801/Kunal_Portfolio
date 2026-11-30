import type { Metadata } from 'next'
import { Layer } from '@/components/layout/Layer'
import { MaskedLines } from '@/components/motion/MaskedLines'
import { PageTransition } from '@/components/motion/PageTransition'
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
        label="01 · Selected Work"
        labelledBy="work-heading"
        className="volumetric-glow !pb-14"
      >
        <div className="grid-page gap-y-6">
          <div className="col-span-full lg:col-span-6">
            <MaskedLines
              as="h1"
              id="work-heading"
              className="t-statement"
              lines={[{ text: 'Production', italic: 'systems.' }]}
            />
          </div>
          <p className="t-lead text-muted measure col-span-full lg:col-span-6 lg:self-end">
            Two production platforms at Global Checks AI and two independent builds. Each case study
            traces an HTTP request from entry to storage.
          </p>
        </div>
      </Layer>
      <Layer ground="surface" label="02 · Case Studies" className="bg-dots">
        <WorkIndex projects={projects} />
      </Layer>
    </PageTransition>
  )
}
