'use client'

import { Layers, Moon, Sun } from 'lucide-react'
import { useSyncExternalStore, type MouseEvent } from 'react'
import { cycleTheme, getNextThemeMode, getThemeMode, type ThemeMode } from '@/lib/theme'

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const mode = useSyncExternalStore(subscribe, getThemeMode, () => 'editorial' as ThemeMode)
  const next = getNextThemeMode(mode)

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    cycleTheme({
      x: rect.left + rect.width * 0.5,
      y: rect.top + rect.height * 0.5,
    })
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
