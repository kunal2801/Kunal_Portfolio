import { Reveal } from '@/components/motion/Reveal'
import { skills } from '@/data/skills'

/**
 * Skills drawn as the layers of a stack, top (closest to the user) to bottom.
 * Items listed on the resume but not shown in a role or project are muted.
 */
export function StackLayers({ includeFoundations = false }: { includeFoundations?: boolean }) {
  const groups = includeFoundations ? skills : skills.filter((g) => g.id !== 'foundations')
  return (
    <div>
      <Reveal as="dl" staggerChildren className="border-line border-b">
        {groups.map((g) => (
          <div key={g.id} className="stack-band">
            <dt className="t-mono">{g.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item.name}
                    className={`tag ${item.evidence === 'listed' ? 'tag--listed' : ''}`}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </Reveal>
      <p className="t-mono t-muted mt-4">
        <span className="tag tag--listed mr-2 !min-h-0 py-0.5">Muted</span> listed on my resume, not
        yet shown in a project here
      </p>
    </div>
  )
}
