'use client'

import { Layers, Moon, Sun } from 'lucide-react'
import { useSyncExternalStore } from 'react'

type ThemeMode = 'editorial' | 'dark' | 'light'

function current(): ThemeMode {
  const set = document.documentElement.getAttribute('data-theme')
  if (set === 'light' || set === 'dark') return set
  return 'editorial'
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const mode = useSyncExternalStore(subscribe, current, () => 'editorial' as ThemeMode)
  const next: ThemeMode = mode === 'editorial' ? 'dark' : mode === 'dark' ? 'light' : 'editorial'

  const toggle = () => {
    const root = document.documentElement
    if (next === 'editorial') {
      root.removeAttribute('data-theme')
      try {
        localStorage.removeItem('theme')
      } catch {}
    } else {
      root.setAttribute('data-theme', next)
      try {
        localStorage.setItem('theme', next)
      } catch {}
    }
  }

  const label = mode === 'editorial' ? 'Auto' : mode === 'dark' ? 'Dark' : 'Light'

  return (
    <button
      type="button"
      onClick={toggle}
      className={`t-mono border-line bg-card hover:border-field inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-[var(--radius-xs)] border px-2.5 transition-colors ${className}`}
    >
      {mode === 'dark' ? (
        <Moon className="size-3.5" aria-hidden="true" />
      ) : mode === 'light' ? (
        <Sun className="size-3.5" aria-hidden="true" />
      ) : (
        <Layers className="size-3.5" aria-hidden="true" />
      )}
      <span className="sr-only sm:not-sr-only">{label}</span>
      <span className="sr-only"> theme mode, switch to {next}</span>
    </button>
  )
}
