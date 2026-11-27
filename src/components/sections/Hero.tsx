import { Layer } from '@/components/layout/Layer'
import { Reveal } from '@/components/motion/Reveal'
import { RevealText } from '@/components/motion/RevealText'
import { LocalTime } from '@/components/ui/LocalTime'
import { Todo } from '@/components/ui/Todo'
import { profile } from '@/data/profile'

export function Hero() {
  return (
    <Layer
      layer={0}
      label="Interface"
      labelledBy="hero-title"
      className="!pt-[clamp(3rem,10svh,7rem)]"
    >
      <div className="flex min-h-[calc(100svh-4rem-clamp(3rem,10svh,7rem)-var(--section-y)-5rem)] flex-col">
        <RevealText as="h1" id="hero-title" trigger="load" className="t-statement max-w-[15ch]">
          {profile.heroLine}
        </RevealText>

        <Reveal
          trigger="load"
          delay={0.35}
          staggerChildren
          className="grid-page mt-auto gap-y-8 pt-16"
        >
          <div className="col-span-full space-y-2 sm:col-span-4 lg:col-span-5">
            <p className="t-mono">{profile.heroMeta}</p>
            <p className="t-mono t-muted">
              {profile.location} ·{' '}
              <LocalTime timeZone={profile.timeZone} label={profile.timeZoneLabel} />
            </p>
          </div>

          <ul
            className="col-span-full flex flex-wrap gap-x-6 gap-y-2 sm:col-span-4 lg:col-span-4"
            aria-label="Contact links"
          >
            <li>
              <a href={`mailto:${profile.email}`} className="link-u">
                Email
              </a>
            </li>
            <li>
              <a
                href={profile.links.github.href}
                className="link-u"
                rel="me noopener"
                target="_blank"
              >
                GitHub{' '}
                <span className="arrow arrow-ne" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={profile.links.linkedin.href}
                className="link-u"
                rel="me noopener"
                target="_blank"
              >
                LinkedIn{' '}
                <span className="arrow arrow-ne" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>

          <div className="col-span-full lg:col-span-3 lg:text-right">
            {profile.openTo ? (
              <p className="t-mono">
                <span
                  className="bg-accent mr-2 inline-block size-2 rounded-full align-middle"
                  aria-hidden="true"
                />
                Open to {profile.openTo}
              </p>
            ) : (
              <Todo>{profile.todos[0]}</Todo>
            )}
          </div>
        </Reveal>
      </div>
    </Layer>
  )
}
