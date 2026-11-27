'use client'

import { useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

function current(): Theme {
  const set = document.documentElement.getAttribute('data-theme')
  if (set === 'light' || set === 'dark') return set
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  mq.addEventListener('change', cb)
  return () => {
    mo.disconnect()
    mq.removeEventListener('change', cb)
  }
}

/** Follows the system theme until the visitor picks one; the choice is remembered. */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, current, () => null)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  const toggle = () => {
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`t-mono inline-flex min-h-11 min-w-11 items-center justify-center gap-2 ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
      </svg>
      {/* Visible text stays part of the accessible name (WCAG 2.5.3). */}
      <span className="sr-only sm:not-sr-only">
        {theme === 'dark' ? 'Dark' : theme === 'light' ? 'Light' : 'Theme'}
      </span>
      {theme ? <span className="sr-only"> theme, switch to {next}</span> : null}
    </button>
  )
}
