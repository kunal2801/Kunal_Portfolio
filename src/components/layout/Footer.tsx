import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { nav } from '@/lib/site'
import { ThemeToggle } from './ThemeToggle'

export function Footer() {
  return (
    <footer data-layer="3" className="bg-bg text-fg relative">
      <div className="shell grid-page border-line gap-y-10 border-t py-12">
        <div className="col-span-full lg:col-span-5">
          <p className="t-lead">{profile.name}</p>
          <p className="t-muted mt-2 max-w-[42ch]">{profile.shortBio}</p>
        </div>

        <nav aria-label="Footer" className="col-span-2 sm:col-span-3 lg:col-span-2">
          <p className="t-mono t-muted mb-3">Pages</p>
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <TransitionLink href={item.href} className="link-u">
                  {item.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 sm:col-span-3 lg:col-span-3">
          <p className="t-mono t-muted mb-3">Elsewhere</p>
          <ul className="space-y-2">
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
            <li>
              <a href={`mailto:${profile.email}`} className="link-u">
                Email
              </a>
            </li>
          </ul>
        </div>

        <div className="col-span-full flex flex-wrap items-center justify-between gap-4 lg:col-span-2 lg:flex-col lg:items-end">
          <ThemeToggle />
        </div>

        <p className="t-mono t-muted col-span-full">
          © {profile.name} · Built with Next.js, GSAP and Lenis
        </p>
      </div>
    </footer>
  )
}
