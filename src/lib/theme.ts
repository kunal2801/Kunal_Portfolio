import { prefersReducedMotion } from './motion'

export type ThemeMode = 'editorial' | 'dark' | 'light'

export function isLightThemeActive() {
  if (typeof document === 'undefined') return false
  return document.documentElement.getAttribute('data-theme') === 'light'
}

export function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}

export function getThemeMode(): ThemeMode {
  if (typeof document === 'undefined') return 'editorial'
  const set = document.documentElement.getAttribute('data-theme')
  if (set === 'light' || set === 'dark') return set
  return 'editorial'
}

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  return current === 'editorial' ? 'dark' : current === 'dark' ? 'light' : 'editorial'
}

function applyThemeAttr(next: ThemeMode) {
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

/**
 * Cycles Editorial (Auto) -> Dark -> Light with a radial View Transition wipe
 * radiating from the trigger coordinates (inspired by justkamalthings.com).
 */
export function cycleTheme(origin?: { x: number; y: number }): ThemeMode {
  const next = getNextThemeMode(getThemeMode())
  if (typeof document === 'undefined') return next

  const root = document.documentElement
  const startVT = (
    document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>
        finished: Promise<void>
      }
    }
  ).startViewTransition

  if (!startVT || prefersReducedMotion()) {
    applyThemeAttr(next)
    return next
  }

  const x = origin?.x ?? window.innerWidth * 0.5
  const y = origin?.y ?? window.innerHeight * 0.5
  const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

  root.classList.add('theme-wipe')
  const transition = startVT.call(document, () => {
    applyThemeAttr(next)
  })

  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`],
        },
        {
          duration: 520,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    .catch(() => {})

  transition.finished.finally(() => {
    root.classList.remove('theme-wipe')
  })

  return next
}
