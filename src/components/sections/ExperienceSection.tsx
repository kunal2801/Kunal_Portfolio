'use client'

import { BadgeCheck, Building2, GraduationCap } from 'lucide-react'
import { useEffect, useRef, type CSSProperties } from 'react'
import { LiquidHeading } from '@/components/motion/LiquidHeading'
import { certifications, experience, training } from '@/data/experience'
import { profile } from '@/data/profile'
import { yearSpan } from '@/lib/format'
import { onceInView } from '@/lib/inview'

const CERT_PREFIX = 'Microsoft Certified: '

/** Every row from the resume: the role, the degree and the certification. */
const ROWS = [
  ...experience.map((x) => ({
    icon: x.kind === 'work' ? Building2 : GraduationCap,
    org: x.kind === 'work' ? profile.employer : x.org,
    role: x.title,
    when: yearSpan(x.period) ?? '',
    points: x.points,
  })),
  ...certifications.map((c) => ({
    icon: BadgeCheck,
    org: c.startsWith(CERT_PREFIX) ? 'Microsoft Certified' : c,
    role: c.startsWith(CERT_PREFIX) ? c.slice(CERT_PREFIX.length) : 'Certification',
    when: 'Certification',
    points: [] as string[],
  })),
]

/**
 * Experience as a split chapter: the title holds the left half while the rows run down the
 * right, each drawn in by its hairline the first time it is seen. `detailed` (the about page)
 * adds what each role involved, from the resume, under its row.
 */
export function ExperienceSection({ detailed = false }: { detailed?: boolean }) {
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list || !document.documentElement.classList.contains('motion')) return
    list.classList.add('is-pending')
    return onceInView(list, () => list.classList.replace('is-pending', 'is-in'), '0px 0px -15% 0px')
  }, [])

  return (
    <section id="act-06" data-chapter="dark" aria-labelledby="xp-title" className="section-band">
      <div className="shell grid-page gap-y-12">
        <div className="col-span-full lg:col-span-5">
          <LiquidHeading
            id="xp-title"
            text="Experience"
            className="t-display lg:sticky lg:top-28"
          />
        </div>

        <div className="col-span-full lg:col-span-6 lg:col-start-7">
          <ol ref={listRef} className="xp-list">
            {ROWS.map((row, i) => {
              const Icon = row.icon
              return (
                <li key={row.org} className="xp-row" style={{ '--i': i } as CSSProperties}>
                  <span className="xp-row__tile" aria-hidden="true">
                    <Icon strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0">
                    <p className="xp-row__org">{row.org}</p>
                    <p className="text-muted mt-1">{row.role}</p>
                  </div>
                  <p className="xp-row__when text-muted">{row.when}</p>
                  {detailed && row.points.length ? (
                    <ul className="xp-row__points">
                      {row.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              )
            })}
          </ol>

          <div className="mt-12">
            <h3 className="t-label text-muted">Training</h3>
            <ul className="mt-4 space-y-2">
              {training.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
