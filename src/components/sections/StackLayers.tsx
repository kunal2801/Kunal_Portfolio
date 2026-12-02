import { TechIcon } from '@/components/ui/TechIcon'
import { skills } from '@/data/skills'

/**
 * Skills drawn as the layers of a stack, top (closest to the user) to bottom.
 * Items listed on the resume but not shown in a role or project are muted.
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
            <dt className="t-mono text-muted">{g.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <li
                    key={item.name}
                    className={`tag ${compact ? 'tag--compact' : ''} ${
                      item.evidence === 'listed' ? 'tag--listed' : ''
                    }`}
                  >
                    <TechIcon name={item.name} />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <p className="t-mono t-muted mt-3 flex flex-wrap items-center gap-2">
        <span className="tag tag--listed !min-h-0 py-0.5 text-xs">Muted</span>
        <span>Listed on resume, not yet featured in a case study here</span>
      </p>
    </div>
  )
}
