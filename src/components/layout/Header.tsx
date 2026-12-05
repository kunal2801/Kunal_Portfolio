'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState, type CSSProperties } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { useModKey } from '@/lib/platform'

type Chapter = 'light' | 'dark'

/**
 * Reads the chapter (light/dark ground) of whatever section sits under the header, so the
 * header's ink always matches the page beneath it, and whether the page has left the top.
 */
function useChapterUnderHeader(pathname: string) {
  const [chapter, setChapter] = useState<Chapter>('dark')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      setScrolled(window.scrollY > 8)
      // Geometry, not hit-testing: overlays (preloader, palette) never get in the way. Of the
      // page's bands spanning the header's bottom edge, the innermost (shortest) one wins.
      const edge = 64
      let best: HTMLElement | null = null
      let bestHeight = Infinity
      for (const el of document.querySelectorAll<HTMLElement>(
        'main [data-chapter], footer[data-chapter]',
      )) {
        const r = el.getBoundingClientRect()
        if (r.top <= edge && r.bottom > edge && r.height < bestHeight) {
          best = el
          bestHeight = r.height
        }
      }
      if (best) setChapter(best.dataset.chapter === 'light' ? 'light' : 'dark')
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])

  return { chapter, scrolled }
}

/**
 * The site header: the name on the left and the pages as plain words on the right, with no
 * bar behind them. Each link draws an underline on hover and keeps it on the current page;
 * Work carries the number of case studies. On first load the words rise into place. The
 * header stays pinned on the home page, fading the ground in behind it once the page moves;
 * on every other page it sits at the top and scrolls away with the page.
 */
export function Header({ workCount }: { workCount: number }) {
  const pathname = usePathname()
  const { chapter, scrolled } = useChapterUnderHeader(pathname)
  const mod = useModKey()
  const pinned = pathname === '/'

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  const pages = [
    { href: '/work', label: 'Work', count: workCount },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <header
      data-chapter={chapter}
      data-scrolled={scrolled || undefined}
      data-pinned={pinned || undefined}
      className="site-header text-fg"
      style={{ viewTransitionName: 'site-header' }}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <TransitionLink href="/" className="site-header__home" aria-label={`${profile.name}, home`}>
          <span
            className="nav-in inline-flex items-baseline gap-3"
            style={{ '--i': 0 } as CSSProperties}
          >
            <span className="text-xl font-semibold tracking-[-0.03em]">
              {profile.name}
              <span className="text-accent-text">.</span>
            </span>
            <span className="t-label text-muted hidden text-[11px] tracking-[0.08em] uppercase md:inline">
              {profile.jobTitle}
            </span>
          </span>
        </TransitionLink>

        <nav aria-label="Primary" className="site-nav">
          {pages.map((item, i) => (
            <TransitionLink
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className="site-nav__link"
            >
              <span className="nav-in" style={{ '--i': i + 1 } as CSSProperties}>
                {item.label}
                {item.count ? (
                  <>
                    <sup className="site-nav__count" aria-hidden="true">
                      {item.count}
                    </sup>
                    <span className="sr-only"> ({item.count} case studies)</span>
                  </>
                ) : null}
              </span>
            </TransitionLink>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
            aria-keyshortcuts="Control+K Meta+K"
            className="site-nav__link site-nav__search"
          >
            <span className="nav-in" style={{ '--i': pages.length + 1 } as CSSProperties}>
              Search
              {mod ? (
                <sup className="site-nav__count" aria-hidden="true">
                  {mod === '⌘' ? '⌘K' : 'Ctrl K'}
                </sup>
              ) : null}
            </span>
          </button>
        </nav>
      </div>
    </header>
  )
}
