'use client'

import { motion } from 'framer-motion'
import { Command } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { RollText } from '@/components/motion/RollText'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { dur, fmEase } from '@/lib/motion'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'

const CENTER_NAV = [
  { href: '/work', label: 'Work', count: projects.length },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

const ALL_NAV = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

export function Header() {
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  const openCommandPalette = () => {
    window.dispatchEvent(new Event('open-command-palette'))
  }

  return (
    <header
      data-chapter="dark"
      className="site-header bg-bg/92 border-line text-fg fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
      style={{ viewTransitionName: 'site-header' }}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: Darkroom registration mark + Name */}
        <TransitionLink
          href="/"
          className="roll-host inline-flex items-center gap-2.5 justify-self-start"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1.5"
              y="1.5"
              width="17"
              height="17"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <rect x="7.5" y="7.5" width="5" height="5" fill="var(--accent)" />
          </svg>
          <span className="t-mono text-fg text-xs font-medium tracking-[0.08em] uppercase">
            {profile.name}
            <span className="text-muted hidden sm:inline"> · {profile.title}</span>
          </span>
        </TransitionLink>

        {/* Center: RollText navigation */}
        <nav aria-label="Primary" className="hidden justify-self-center sm:block">
          <ul className="flex items-center gap-8">
            {CENTER_NAV.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.href} className="relative py-1">
                  <TransitionLink
                    href={item.href}
                    className={`roll-host relative inline-flex min-h-11 items-center gap-1 text-[0.9375rem] font-medium transition-colors ${
                      active ? 'text-fg' : 'text-muted hover:text-fg'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <RollText text={item.label} />
                    {'count' in item ? (
                      <sup className="t-mono text-accent-text text-xs">({item.count})</sup>
                    ) : null}
                    {active ? (
                      <motion.span
                        layoutId="nav-active-bar"
                        className="bg-accent absolute inset-x-0 bottom-1.5 h-[2px]"
                        transition={{ duration: dur.micro, ease: fmEase.out }}
                      />
                    ) : null}
                  </TransitionLink>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Right: Command Palette trigger, Theme mode, Primary CTA */}
        <div className="hidden items-center gap-2 justify-self-end sm:flex">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="t-mono border-line bg-card text-muted hover:border-field hover:text-fg hidden min-h-10 items-center gap-1.5 rounded-[var(--radius-xs)] border px-2.5 text-xs transition-colors md:inline-flex"
          >
            <Command className="size-3" aria-hidden="true" />
            <span>K</span>
          </button>
          <ThemeToggle />
          <TransitionLink
            href="/contact"
            className="btn roll-host t-mono min-h-10 px-4 text-xs font-medium tracking-[0.04em]"
          >
            <RollText text="Start a brief" />
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </TransitionLink>
        </div>

        <MobileMenu items={ALL_NAV} isActive={isActive} />
      </div>
    </header>
  )
}
