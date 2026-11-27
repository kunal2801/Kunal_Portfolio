'use client'

/** Run non-urgent setup after hydration, when the main thread is idle. Returns a cancel fn. */
export function whenIdle(cb: () => void, timeout = 1500) {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(cb, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = setTimeout(cb, 200)
  return () => clearTimeout(id)
}
