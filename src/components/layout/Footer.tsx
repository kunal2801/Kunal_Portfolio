'use client'

import { RollText } from '@/components/motion/RollText'
import { getLenis } from '@/components/motion/SmoothScroll'
import { LocalTime } from '@/components/ui/LocalTime'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { nav } from '@/lib/site'
import { ThemeToggle } from './ThemeToggle'

export function Footer() {
  const scrollTop = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      data-chapter="dark"
      className="bg-bg text-fg border-line volumetric-glow relative overflow-hidden border-t"
    >
      <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative z-10 pt-16 pb-10">
        {/* Closing statement + action */}
        <div className="border-line grid-page items-end gap-y-8 border-b pb-14">
          <div className="col-span-full lg:col-span-8">
            <p className="t-mono text-accent mb-3 flex items-center gap-2">
              <span className="bg-accent inline-block size-2 rounded-full" aria-hidden="true" />
              Backend · APIs · SQL Server → PostgreSQL
            </p>
            <h2 className="t-statement max-w-[16ch]">
              Let&apos;s build what&apos;s{' '}
              <span className="t-serif-italic text-accent font-normal">reliable.</span>
            </h2>
          </div>

          <div className="col-span-full flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <a href={`mailto:${profile.email}`} className="link-u t-lead break-all">
              {profile.email}
            </a>
            <TransitionLink href="/contact" className="btn roll-host">
              <RollText text="Start a brief" />
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </TransitionLink>
          </div>
        </div>

        {/* Directory columns */}
        <div className="grid-page gap-y-10 py-12">
          <div className="col-span-full lg:col-span-5">
            <p className="t-mono text-muted">Location &amp; Local Time</p>
            <p className="mt-2 font-medium">
              {profile.location} ·{' '}
              <LocalTime timeZone={profile.timeZone} label={profile.timeZoneLabel} />
            </p>
            <p className="t-muted mt-3 max-w-[42ch] text-[0.9375rem]">{profile.shortBio}</p>
          </div>

          <nav aria-label="Footer" className="col-span-6 sm:col-span-4 lg:col-span-2">
            <h3 className="t-mono t-muted mb-3">Pages</h3>
            <ul className="space-y-2.5">
              <li>
                <TransitionLink href="/" className="roll-host inline-block">
                  <RollText text="Home" />
                </TransitionLink>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="roll-host inline-block">
                    <RollText text={item.label} />
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 sm:col-span-4 lg:col-span-3">
            <h3 className="t-mono t-muted mb-3">Elsewhere</h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={profile.links.github.href}
                  className="roll-host inline-flex items-center gap-1"
                  rel="me noopener"
                  target="_blank"
                >
                  <RollText text="GitHub" />
                  <span className="arrow arrow-ne" aria-hidden="true">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin.href}
                  className="roll-host inline-flex items-center gap-1"
                  rel="me noopener"
                  target="_blank"
                >
                  <RollText text="LinkedIn" />
                  <span className="arrow arrow-ne" aria-hidden="true">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="roll-host inline-block">
                  <RollText text="Email" />
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-full flex flex-wrap items-center justify-between gap-3 sm:col-span-4 lg:col-span-2 lg:flex-col lg:items-end">
            <ThemeToggle />
            <button
              type="button"
              onClick={scrollTop}
              className="t-mono text-muted hover:text-fg inline-flex items-center gap-1.5 transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </div>

        {/* Oversized closing wordmark */}
        <div className="border-line border-t pt-8 pb-4">
          <p
            aria-hidden="true"
            className="t-serif-italic text-fg/95 text-[clamp(3.75rem,14vw,11.5rem)] leading-[0.86] tracking-[-0.03em] select-none"
          >
            {profile.name}
            <span className="text-accent">.</span>
          </p>
        </div>

        {/* Legal & keyboard hints */}
        <div className="border-line flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <p className="t-mono t-muted">
            © 2026 {profile.name} · Shortcuts: ⌘K Command Palette · T Theme
          </p>
          <p className="t-mono t-muted">Product names and logos are trademarks of their owners.</p>
        </div>
      </div>
    </footer>
  )
}
