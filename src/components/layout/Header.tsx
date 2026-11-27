'use client'

import { usePathname } from 'next/navigation'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { nav } from '@/lib/site'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header
      className="site-header bg-bg text-fg fixed inset-x-0 top-0 z-50"
      style={{ viewTransitionName: 'site-header' }}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <TransitionLink
          href="/"
          className="flex items-baseline gap-3"
          aria-label={`${profile.name}, home`}
        >
          <span className="text-[1.0625rem] font-medium tracking-tight">{profile.name}</span>
          <span className="t-mono t-muted hidden md:inline">{profile.title}</span>
        </TransitionLink>

        <nav aria-label="Primary" className="hidden sm:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <TransitionLink
                  href={item.href}
                  className="link-u"
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </TransitionLink>
              </li>
            ))}
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>

        <MobileMenu items={nav} isActive={isActive} />
      </div>
    </header>
  )
}
