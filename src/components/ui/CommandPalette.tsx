'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Check, Copy, FileCode2, Home, Mail, Search, User, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { getLenis } from '@/components/motion/SmoothScroll'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { useModKey } from '@/lib/platform'

type ActionItem = {
  id: string
  group: string
  label: string
  hint?: string
  icon: typeof Home
  run: () => void
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const mod = useModKey()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedToast, setCopiedToast] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const actions = useMemo<ActionItem[]>(() => {
    const go = (href: string) => {
      setOpen(false)
      router.push(href)
    }

    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(profile.email)
      } catch {}
      setCopiedToast(true)
      setTimeout(() => setCopiedToast(false), 2200)
      setOpen(false)
    }

    const scrollTop = () => {
      setOpen(false)
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(0)
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return [
      { id: 'home', group: 'Navigate', label: 'Home', hint: '/', icon: Home, run: () => go('/') },
      {
        id: 'work',
        group: 'Navigate',
        label: 'All Work & Case Studies',
        hint: '/work',
        icon: FileCode2,
        run: () => go('/work'),
      },
      {
        id: 'about',
        group: 'Navigate',
        label: 'About & Experience',
        hint: '/about',
        icon: User,
        run: () => go('/about'),
      },
      {
        id: 'contact',
        group: 'Navigate',
        label: 'Contact · Let’s talk',
        hint: '/contact',
        icon: Mail,
        run: () => go('/contact'),
      },
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: 'Case Studies',
        label: `${p.index} · ${p.title}`,
        hint: p.kind === 'work' ? 'Production' : 'Independent',
        icon: FileCode2,
        run: () => go(`/work/${p.slug}`),
      })),
      {
        id: 'copy-email',
        group: 'Actions',
        label: `Copy email (${profile.email})`,
        hint: 'Clipboard',
        icon: Copy,
        run: copyEmail,
      },
      {
        id: 'top',
        group: 'Actions',
        label: 'Back to top',
        hint: '↑',
        icon: ArrowUp,
        run: scrollTop,
      },
    ]
  }, [router])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q)),
    )
  }, [actions, query])

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) {
          setOpen(false)
        } else {
          setQuery('')
          setActiveIndex(0)
          setOpen(true)
        }
      }
    }

    const onOpenEvent = () => {
      setQuery('')
      setActiveIndex(0)
      setOpen(true)
    }
    window.addEventListener('keydown', onGlobalKey)
    window.addEventListener('open-command-palette', onOpenEvent)
    return () => {
      window.removeEventListener('keydown', onGlobalKey)
      window.removeEventListener('open-command-palette', onOpenEvent)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const lenis = getLenis()
    lenis?.stop()
    const id = requestAnimationFrame(() => inputRef.current?.focus())

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        filtered[activeIndex].run()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('keydown', onKey)
      lenis?.start()
    }
  }, [open, filtered, activeIndex])

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            data-chapter="dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0 }}
            className="fixed inset-0 z-[140] flex items-start justify-center bg-black/40 px-4 pt-[14vh]"
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false)
            }}
          >
            {/* Opened from the keyboard many times a day, so it appears and leaves instantly. */}
            <div className="glass text-fg w-full max-w-[600px] overflow-hidden">
              <div className="border-line flex items-center gap-3 border-b px-5 py-4">
                <Search className="text-muted size-4 shrink-0" aria-hidden="true" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setActiveIndex(0)
                  }}
                  placeholder="Jump to a project, route, or action..."
                  aria-label="Search commands"
                  className="placeholder:text-muted w-full bg-transparent text-lg focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close command palette"
                  className="text-muted hover:text-fg rounded-full p-1"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <ul className="max-h-[340px] overflow-y-auto p-2" role="listbox">
                {filtered.length === 0 ? (
                  <li className="text-muted px-3 py-6 text-center text-sm">No matching commands</li>
                ) : (
                  filtered.map((item, idx) => {
                    const Icon = item.icon
                    const active = idx === activeIndex
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={active}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.run}
                          className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-sm ${
                            active ? 'bg-accent text-on-accent' : 'text-fg'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <Icon className="size-4 shrink-0 opacity-80" aria-hidden="true" />
                            <span className="truncate font-medium">{item.label}</span>
                          </span>
                          <span
                            className={`shrink-0 text-xs ${active ? 'opacity-90' : 'text-muted'}`}
                          >
                            {item.hint ?? item.group}
                          </span>
                        </button>
                      </li>
                    )
                  })
                )}
              </ul>

              <div className="border-line text-muted flex items-center justify-between border-t px-5 py-2.5 text-xs">
                <span>↑↓ Navigate · ↵ Open</span>
                <span>{mod === '⌘' ? '⌘K' : 'Ctrl K'} to toggle</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Copied email toast */}
      <AnimatePresence>
        {copiedToast ? (
          <motion.div
            role="status"
            aria-live="polite"
            data-chapter="dark"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="glass text-fg fixed right-5 bottom-16 z-[150] inline-flex items-center gap-2 !rounded-full px-4 py-2.5 text-sm font-medium"
          >
            <Check className="text-accent-text size-3.5" aria-hidden="true" />
            Copied {profile.email}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
