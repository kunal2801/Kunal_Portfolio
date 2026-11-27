import type { Metadata } from 'next'
import { Suspense, type ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { Layer } from '@/components/layout/Layer'
import { PageTransition } from '@/components/motion/PageTransition'
import { Reveal } from '@/components/motion/Reveal'
import { RevealText } from '@/components/motion/RevealText'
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

/**
 * With Partial Prefetching the prefetched app shell is URL-agnostic, so the params read
 * happens inside <Suspense>. All slugs are prerendered, so the content resolves from the
 * static cache right after navigation; the fallback only holds the layer's colour.
 */
export default function ProjectPage({ params }: PageProps<'/work/[slug]'>) {
  return (
    <Suspense fallback={<div data-layer="0" className="layer min-h-svh" aria-busy="true" />}>
      <ProjectContent params={params} />
    </Suspense>
  )
}

async function ProjectContent({ params }: Pick<PageProps<'/work/[slug]'>, 'params'>) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const next = getAdjacentProject(project.slug)
  // Sections the resume can't support (no body yet) are hidden in production.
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
      <Layer layer={0} label="Case study" labelledBy="project-title">
        <div className="mb-10 flex items-center justify-between gap-4">
          <TransitionLink href="/work" className="link-u t-mono">
            <span aria-hidden="true">←</span> All work
          </TransitionLink>
          <span className="t-mono t-muted">
            {project.index} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <RevealText as="h1" id="project-title" trigger="load" className="t-statement max-w-[18ch]">
          {project.title}
        </RevealText>
        <p className="t-lead measure mt-6">{project.oneLiner}</p>

        <Reveal
          as="dl"
          trigger="load"
          delay={0.3}
          staggerChildren
          className="grid-page border-line mt-12 gap-y-6 border-t pt-6"
        >
          {meta.map((m) => (
            <div key={m.label} className="col-span-2 sm:col-span-4 lg:col-span-3">
              <dt className="t-mono t-muted">{m.label}</dt>
              <dd className="mt-1">{m.value}</dd>
            </div>
          ))}
          <div className="col-span-full">
            <dt className="t-mono t-muted">Stack</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="tag">
                    {s}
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

      <Layer layer={2} label="Request path">
        <CaseStudy diagram={project.diagram} sections={sections} />
      </Layer>

      <Layer layer={3} label="Next">
        <TransitionLink href={`/work/${next.slug}`} className="group block">
          <span className="t-mono t-muted">Next project · {next.index}</span>
          <span className="t-statement mt-4 block max-w-[18ch]">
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
