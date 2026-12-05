import type { Metadata } from 'next'
import { Suspense, type ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { ArrowUpRight, ChevronRight, X } from 'lucide-react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Morph, projectTitleName } from '@/components/motion/Morph'
import { PageTransition } from '@/components/motion/PageTransition'
import { RevealWords } from '@/components/motion/RevealWords'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { TechIcon } from '@/components/ui/TechIcon'
import { Todo } from '@/components/ui/Todo'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { CaseHero } from '@/components/work/CaseHero'
import { CaseStudy } from '@/components/work/CaseStudy'
import { getAdjacentProject, getProject, projects } from '@/data/projects'
import { yearSpan } from '@/lib/format'
import { showTodos } from '@/lib/site'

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
    <Suspense fallback={<div data-chapter="dark" className="min-h-svh" aria-busy="true" />}>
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
  const years = yearSpan(project.period)
  const lead = project.sections.find((s) => s.step?.path?.length)?.step ?? sections[0]?.step

  const meta: { label: string; value: ReactNode }[] = [
    { label: 'Role', value: project.role },
    ...(project.org ? [{ label: 'Company', value: project.org }] : []),
    ...(years ? [{ label: 'Period', value: years }] : []),
    {
      label: 'Links',
      value: project.links.length ? (
        <ul className="space-y-1">
          {project.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-accent-text inline-flex items-center gap-1 hover:underline"
                target="_blank"
                rel="noopener"
              >
                {l.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        'Internal system, no public link'
      ),
    },
    {
      label: 'Stack',
      value: (
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="tag tag--compact">
              <TechIcon name={s} />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ]

  return (
    <PageTransition variant="sheet">
      <div className="case-sheet">
        <div className="case-sheet__close">
          <GlassButton
            asChild
            size="sm"
            icon={<X aria-hidden="true" />}
            iconPosition="start"
            className="text-fg"
          >
            <TransitionLink href="/work">Close</TransitionLink>
          </GlassButton>
        </div>

        <section data-chapter="dark" aria-label="System diagram" className="case-sheet__media">
          <CaseHero diagram={project.diagram} step={lead} />
        </section>

        <section
          data-chapter="dark"
          aria-labelledby="project-title"
          className="section-band !pt-[clamp(3rem,8svh,5rem)]"
        >
          <div className="shell grid-page gap-y-10">
            <div className="col-span-full lg:col-span-6">
              <nav aria-label="Breadcrumb" className="text-muted text-sm">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li>
                    <TransitionLink href="/work" className="hover:text-fg transition-colors">
                      Work
                    </TransitionLink>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="size-3.5" />
                  </li>
                  <li aria-current="page">{project.title}</li>
                </ol>
              </nav>
              <Morph name={projectTitleName(project.slug)}>
                <h1 id="project-title" className="t-statement mt-5 max-w-[16ch]">
                  {project.title}
                </h1>
              </Morph>
              <p className="text-muted mt-4">
                {project.org ?? 'Independent build'}
                {years ? `, ${years}` : null}
              </p>
            </div>

            <div className="col-span-full lg:col-span-5 lg:col-start-8">
              <p className="t-lead">{project.oneLiner}</p>
              <dl className="case-meta mt-8">
                {meta.map((m) => (
                  <div key={m.label} className="case-meta__row">
                    <dt className="text-muted">{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
              {project.todos.map((t) => (
                <Todo key={t}>{t}</Todo>
              ))}
            </div>
          </div>
        </section>

        <section data-chapter="dark" aria-label="Case study" className="section-band !pt-0">
          <div className="shell">
            <CaseStudy diagram={project.diagram} sections={sections} />
          </div>
        </section>

        <section data-chapter="dark" aria-labelledby="case-next" className="section-band !pt-0">
          <div className="shell">
            <div className="border-line grid-page items-end gap-y-8 border-t pt-[clamp(3rem,9svh,6rem)]">
              <div className="col-span-full lg:col-span-7">
                <RevealWords
                  as="p"
                  className="t-h2 max-w-[18ch]"
                  text="Have a system like this to build?"
                />
                <div className="mt-8">
                  <GlassButton
                    asChild
                    material="tinted"
                    size="lg"
                    className="bg-accent text-on-accent"
                  >
                    <TransitionLink href="/contact">Let&apos;s talk</TransitionLink>
                  </GlassButton>
                </div>
              </div>
              <div className="col-span-full lg:col-span-4 lg:col-start-9">
                <h2 id="case-next" className="t-label text-muted">
                  Next case study
                </h2>
                <TransitionLink href={`/work/${next.slug}`} className="case-next mt-3 block">
                  <Morph name={projectTitleName(next.slug)}>
                    <span className="t-h3 block text-balance">{next.title}</span>
                  </Morph>
                </TransitionLink>
                <ArrowLink href="/work" className="mt-6">
                  All work
                </ArrowLink>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
