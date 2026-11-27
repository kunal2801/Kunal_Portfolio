'use client'

import { useRef } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { getLenis } from '@/lib/lenis'
import { ThemeToggle } from './ThemeToggle'

type Props = {
  items: readonly { href: string; label: string }[]
  isActive: (href: string) => boolean
}

/**
 * Below 640px the three links move into a native <dialog>, which gives focus trapping,
 * Escape-to-close and an inert background for free.
 */
export function MobileMenu({ items, isActive }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)

  const open = () => {
    dialog.current?.showModal()
    getLenis()?.stop()
  }
  const close = () => dialog.current?.close()
  const onClose = () => getLenis()?.start()

  return (
    <div className="sm:hidden">
      <button
        type="button"
        className="t-mono min-h-11 px-2"
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        onClick={open}
      >
        Menu
      </button>
      <dialog
        id="mobile-menu"
        ref={dialog}
        onClose={onClose}
        aria-label="Menu"
        data-layer="3"
        data-layer-static=""
        className="mobile-menu bg-bg text-fg m-0 h-dvh max-h-none w-full max-w-none p-0 backdrop:bg-transparent"
      >
        <div className="shell flex h-full flex-col pb-8">
          <div className="flex h-16 items-center justify-between">
            <span className="t-mono t-muted">L3 / Navigation</span>
            <button type="button" className="t-mono min-h-11 px-2" onClick={close}>
              Close
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-10">
            <ul className="flex flex-col gap-4">
              <li>
                <TransitionLink
                  href="/"
                  onClick={close}
                  className="t-h2"
                  aria-current={isActive('/') ? 'page' : undefined}
                >
                  Home
                </TransitionLink>
              </li>
              {items.map((item) => (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    onClick={close}
                    className="t-h2"
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex items-end justify-between gap-4">
            <a href={`mailto:${profile.email}`} className="link-u font-mono text-sm break-all">
              {profile.email}
            </a>
            <ThemeToggle />
          </div>
        </div>
      </dialog>
    </div>
  )
}
