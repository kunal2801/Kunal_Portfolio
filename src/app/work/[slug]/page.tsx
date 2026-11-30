import type { Metadata } from 'next'
import { Suspense, type ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { Layer } from '@/components/layout/Layer'
import { MaskedLines } from '@/components/motion/MaskedLines'
import { PageTransition } from '@/components/motion/PageTransition'
import { Reveal } from '@/components/motion/Reveal'
import { RollText } from '@/components/motion/RollText'
import { TechIcon } from '@/components/ui/TechIcon'
import { Todo } from '@/components/ui/Todo'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { CaseStudy } from '@/components/work/CaseStudy'
import { getAdjacentProject, getProject, projects } from '@/data/projects'
import { isTodo, showTodos } from '@/lib/site'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.oneLiner,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      url: `/work/${project.slug}`,
      title: project.title,
      description: project.oneLiner,
    },
  }
}

export default function ProjectPage({ params }: PageProps<'/work/[slug]'>) {
  return (
    <Suspense
      fallback={<div data-ground="base" className="section-band min-h-svh" aria-busy="true" />}
    >
      <ProjectContent params={params} />
    </Suspense>
  )
}

async function ProjectContent({ params }: Pick<PageProps<'/work/[slug]'>, 'params'>) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const next = getAdjacentProject(project.slug)
  const sections = project.sections.filter((s) => s.body.length > 0 || showTodos)

  const meta: { label: string; value: ReactNode }[] = [
    { label: 'Role', value: project.role },
    ...(project.org ? [{ label: 'Company', value: project.org }] : []),
    ...(!isTodo(project.period) ? [{ label: 'Period', value: project.period }] : []),
    {
      label: 'Links',
      value: project.links.length ? (
        <ul className="space-y-1">
          {project.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link-u" target="_blank" rel="noopener">
                {l.label}{' '}
                <span className="arrow arrow-ne" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        'Internal system, no public link'
      ),
    },
  ]

  return (
    <PageTransition>
      <Layer
        ground="inverse"
        label="Case study"
        labelledBy="project-title"
        className="volumetric-glow"
      >
        <div className="mb-10 flex items-center justify-between gap-4">
          <TransitionLink
            href="/work"
            className="link-u t-mono roll-host inline-flex items-center gap-1.5"
          >
            <span aria-hidden="true">←</span>
            <RollText text="All work" />
          </TransitionLink>
          <span className="t-mono t-muted">
            {project.index} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <MaskedLines
          as="h1"
          id="project-title"
          className="t-statement max-w-[18ch]"
          lines={[project.title]}
        />
        <p className="t-lead text-muted measure mt-6">{project.oneLiner}</p>

        <Reveal
          as="dl"
          trigger="load"
          delay={0.18}
          className="grid-page border-line mt-12 gap-y-6 border-t pt-6"
        >
          {meta.map((m) => (
            <div key={m.label} className="col-span-6 sm:col-span-6 lg:col-span-3">
              <dt className="t-mono t-muted">{m.label}</dt>
              <dd className="mt-1 font-medium">{m.value}</dd>
            </div>
          ))}
          <div className="col-span-full">
            <dt className="t-mono t-muted">Stack</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="tag">
                    <TechIcon name={s} />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </Reveal>
        {project.todos.map((t) => (
          <Todo key={t}>{t}</Todo>
        ))}
      </Layer>

      <Layer ground="surface" label="Request path" className="bg-dots">
        <CaseStudy diagram={project.diagram} sections={sections} />
      </Layer>

      <Layer ground="inverse" label="Next project" className="volumetric-glow">
        <TransitionLink
          href={`/work/${next.slug}`}
          data-cursor="Next"
          className="roll-host group block"
        >
          <span className="t-mono text-accent">Next · {next.index}</span>
          <span className="t-statement mt-3 block max-w-[18ch]">
            {next.title}{' '}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </span>
        </TransitionLink>
      </Layer>
    </PageTransition>
  )
}
