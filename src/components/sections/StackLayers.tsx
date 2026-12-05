import { TechIcon } from '@/components/ui/TechIcon'
import { skills } from '@/data/skills'

/**
 * Skills drawn as the layers of a stack, top (closest to the user) to bottom. Every item is
 * on the resume, so all are shown the same way.
 */
export function StackLayers({
  includeFoundations = false,
  compact = false,
}: {
  includeFoundations?: boolean
  compact?: boolean
}) {
  const groups = includeFoundations ? skills : skills.filter((g) => g.id !== 'foundations')
  return (
    <div>
      <dl className="border-line border-b">
        {groups.map((g) => (
          <div key={g.id} className={`stack-band ${compact ? 'stack-band--compact' : ''}`}>
            <dt className="t-label text-muted">{g.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <li key={item.name} className={`tag ${compact ? 'tag--compact' : ''}`}>
                    <TechIcon name={item.name} />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
