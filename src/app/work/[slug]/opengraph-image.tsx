import { getProject, projects } from '@/data/projects'
import { profile } from '@/data/profile'
import { ogSize, renderOg } from '@/lib/og'

export const alt = `Case study by ${profile.name}`
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  return renderOg({
    label: `Case study ${project?.index ?? ''} · ${profile.name}`,
    title: project?.title ?? 'Case study',
    footer: project ? project.stack.slice(0, 4).join(' · ') : profile.title,
  })
}
