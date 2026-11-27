'use client'

/**
 * Tiny signal so entrance animations wait for the preloader.
 * Resolves immediately when no preloader is shown.
 */
let resolved = false
const waiters = new Set<() => void>()

/**
 * False during the first hydration of a hard load, true afterwards. Lets entrance effects tell
 * "already painted by SSR" (animating would flash) from "mounting before paint" (client nav).
 */
let hydrated = false
export const markHydrated = () => {
  hydrated = true
}
export const isHydrated = () => hydrated

export function markIntroDone() {
  resolved = true
  waiters.forEach((fn) => fn())
  waiters.clear()
}

export function onIntroDone(fn: () => void) {
  if (resolved || !document.documentElement.classList.contains('is-preloading')) {
    fn()
    return () => {}
  }
  waiters.add(fn)
  return () => waiters.delete(fn)
}
