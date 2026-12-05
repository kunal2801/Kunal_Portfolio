'use client'

import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { getLenis } from '@/components/motion/SmoothScroll'
import { LocalTime } from '@/components/ui/LocalTime'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { nav } from '@/lib/site'

/**
 * The close: the hole's light glowing down from the top edge, the address set as large as the
 * page allows, then a directory and a quiet base line with the wordmark, the time and credits.
 */
export function Footer() {
  const scrollTop = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer data-chapter="dark" className="site-footer bg-bg text-fg relative overflow-hidden">
      <div aria-hidden="true" className="site-footer__glow" />

      <div className="shell relative pt-[clamp(7rem,24svh,13rem)] pb-8">
        <h2 className="sr-only">Contact</h2>
        <a href={`mailto:${profile.email}`} className="footer-mail">
          {profile.email}
        </a>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <GlassButton asChild material="tinted" size="lg" className="bg-accent text-on-accent">
            <TransitionLink href="/contact">Let&apos;s talk</TransitionLink>
          </GlassButton>
        </div>

        <div className="border-line mt-[clamp(5rem,16svh,9rem)] grid gap-x-6 gap-y-12 border-t pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="t-label text-muted">Availability</h3>
            <p className="t-h3 mt-4 flex items-center gap-3">
              <span aria-hidden="true" className="live-dot" />
              Open to {profile.openTo}.
            </p>
            <p className="text-muted mt-3 tabular-nums">
              {profile.location} ·{' '}
              <LocalTime timeZone={profile.timeZone} label={profile.timeZoneLabel} />
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <h3 className="t-label text-muted">Pages</h3>
            <ul className="mt-4 space-y-2 text-lg">
              <li>
                <TransitionLink href="/" className="footer-link">
                  Home
                </TransitionLink>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="footer-link">
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 lg:col-start-10">
            <h3 className="t-label text-muted">Elsewhere</h3>
            <ul className="mt-4 space-y-2 text-lg">
              {[profile.links.github, profile.links.linkedin].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link" rel="me noopener" target="_blank">
                    {link.label}
                    <ArrowUpRight className="text-muted size-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.email}`} className="footer-link">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-line text-muted mt-16 grid items-end gap-6 border-t pt-8 text-xs lg:grid-cols-12">
          <p className="text-fg text-[clamp(2.25rem,4vw,3.25rem)] leading-none font-semibold tracking-[-0.04em] lg:col-span-3">
            {profile.name}
            <span className="text-accent-text">.</span>
          </p>
          <div className="max-w-[72ch] space-y-1.5 lg:col-span-7">
            <p>
              © 2026 {profile.name}. Press Ctrl K (⌘K on a Mac) to search. Product names and logos
              are trademarks of their owners.
            </p>
            {/* Required credit: the hero's black hole (src/lib/singularity.js) is CC BY-NC-SA 3.0. */}
            <p>
              Black hole shader:{' '}
              <a
                href="https://www.shadertoy.com/view/3csSWB"
                className="hover:text-fg underline underline-offset-2 transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                &ldquo;Singularity&rdquo; by XorDev
              </a>
              , via{' '}
              <a
                href="https://github.com/AppKade/singularity"
                className="hover:text-fg underline underline-offset-2 transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                AppKade&rsquo;s Singularity
              </a>
              , licensed{' '}
              <a
                href="https://creativecommons.org/licenses/by-nc-sa/3.0/"
                className="hover:text-fg underline underline-offset-2 transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                CC BY-NC-SA 3.0
              </a>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={scrollTop}
            className="hover:text-fg inline-flex items-center gap-1.5 justify-self-start transition-colors lg:col-span-2 lg:justify-self-end"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
