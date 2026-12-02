import { RollText } from '@/components/motion/RollText'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { certifications, experience } from '@/data/experience'
import { profile } from '@/data/profile'

export function AboutTeaser() {
  const work = experience[0]

  return (
    <section
      id="act-05"
      data-chapter="light"
      aria-labelledby="about-teaser-title"
      className="section-band border-line border-t !py-[clamp(3.25rem,7.5svh,5.5rem)]"
    >
      <div className="arch-lines shell" aria-hidden="true">
        <div className="arch-lines__grid">
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
          <div className="arch-lines__col" />
        </div>
      </div>

      <div className="shell relative z-10">
        <div className="border-line bg-bg/92 grid-page gap-y-8 border-y py-8 sm:py-10">
          <div className="col-span-full lg:col-span-3">
            <h2 id="about-teaser-title" className="t-h3">
              {profile.name}
            </h2>
            <p className="t-mono text-muted mt-1">{work.title}</p>
            <p className="t-mono text-muted mt-0.5">{work.org}</p>
            <p className="t-mono text-accent-text mt-3">{work.period}</p>
            <p className="t-mono text-muted border-line mt-4 border-t pt-3 text-xs">
              {certifications[0]}
            </p>
          </div>

          <div className="col-span-full space-y-4 lg:col-span-9">
            {profile.bio.slice(0, 2).map((p) => (
              <p key={p} className="t-lead measure">
                {p}
              </p>
            ))}
            <ul className="border-line grid gap-3 border-t pt-4 sm:grid-cols-2">
              {work.points.slice(0, 2).map((pt) => (
                <li key={pt} className="text-muted text-sm leading-relaxed">
                  {pt}
                </li>
              ))}
            </ul>
            <p className="pt-2">
              <TransitionLink
                href="/about"
                className="roll-host inline-flex items-center gap-1.5 font-medium"
                data-cursor="About"
              >
                <RollText text="Full timeline & credentials" />
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </TransitionLink>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
