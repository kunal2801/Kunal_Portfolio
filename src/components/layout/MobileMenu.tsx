'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { getLenis } from '@/components/motion/SmoothScroll'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { profile } from '@/data/profile'
import { dur, fmEase } from '@/lib/motion'
import { ThemeToggle } from './ThemeToggle'

type Props = {
  items: readonly { href: string; label: string }[]
  isActive: (href: string) => boolean
}

export function MobileMenu({ items, isActive }: Props) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    getLenis()?.stop()
    closeRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      getLenis()?.start()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <div className="sm:hidden">
      <button
        ref={triggerRef}
        type="button"
        className="t-mono border-line bg-card inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-xs)] border px-3"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <Menu className="size-4" aria-hidden="true" />
        Menu
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            data-chapter="dark"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: dur.micro, ease: fmEase.out }}
            className="bg-bg text-fg fixed inset-0 z-[100] flex h-dvh flex-col overflow-hidden"
          >
            <div className="arch-lines shell opacity-80" aria-hidden="true">
              <div className="arch-lines__grid">
                <div className="arch-lines__col" />
                <div className="arch-lines__col" />
                <div className="arch-lines__col" />
                <div className="arch-lines__col" />
              </div>
            </div>
            <div className="shell border-line relative z-10 flex h-16 items-center justify-between border-b">
              <span className="t-mono t-muted">{profile.name} · Menu</span>
              <button
                ref={closeRef}
                type="button"
                className="t-mono border-line bg-card inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-xs)] border px-3"
                onClick={close}
              >
                <X className="size-4" aria-hidden="true" />
                Close
              </button>
            </div>

            <div className="shell flex flex-1 flex-col py-8">
              <nav aria-label="Mobile">
                <ul className="divide-line border-line flex flex-col divide-y border-b">
                  {items.map((item, i) => (
                    <li key={item.href}>
                      <TransitionLink
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="t-h2 flex min-h-14 items-center justify-between py-3"
                        aria-current={isActive(item.href) ? 'page' : undefined}
                      >
                        <span>{item.label}</span>
                        <span className="t-mono text-accent-text">0{i + 1}</span>
                      </TransitionLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                <a href={`mailto:${profile.email}`} className="link-u font-mono text-sm break-all">
                  {profile.email}
                </a>
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
