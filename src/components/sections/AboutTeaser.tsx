import { Layer } from '@/components/layout/Layer'
import { Reveal } from '@/components/motion/Reveal'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'

export function AboutTeaser() {
  return (
    <Layer layer={1} labelledBy="about-teaser-title" className="!pt-0">
      <div className="grid-page gap-y-6">
        <h2 id="about-teaser-title" className="t-mono t-muted col-span-full lg:col-span-3">
          About
        </h2>
        <Reveal className="col-span-full space-y-5 lg:col-span-8 lg:col-start-5">
          {profile.bio.slice(0, 2).map((p) => (
            <p key={p} className="t-lead measure">
              {p}
            </p>
          ))}
          <p>
            <TransitionLink href="/about" className="link-u">
              More about me{' '}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </TransitionLink>
          </p>
        </Reveal>
      </div>
    </Layer>
  )
}
