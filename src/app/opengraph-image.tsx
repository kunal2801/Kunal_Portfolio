import { profile } from '@/data/profile'
import { ogSize, renderOg } from '@/lib/og'

export const alt = `${profile.name}, ${profile.title}: ${profile.heroLine}`
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return renderOg({
    label: `${profile.name} · ${profile.title}`,
    title: profile.heroLine,
    footer: 'ASP.NET Core · C# · SQL Server · PostgreSQL',
  })
}
