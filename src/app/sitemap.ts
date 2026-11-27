import type { MetadataRoute } from 'next'
import { projects } from '@/data/projects'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/work', '/about', '/contact'].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))
  const work = projects.map((p) => ({
    url: `${siteUrl}/work/${p.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))
  return [...pages, ...work]
}
