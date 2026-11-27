'use client'

/**
 * One shared IntersectionObserver per rootMargin for "run once when this nears the
 * viewport" work. Cheaper than creating a ScrollTrigger per element at mount: nothing is
 * measured during hydration, so entrance effects below the fold cost nothing until needed.
 */
const observers = new Map<string, IntersectionObserver>()
const callbacks = new WeakMap<Element, () => void>()

export function onceInView(el: Element, cb: () => void, rootMargin = '0px 0px -12% 0px') {
  let io = observers.get(rootMargin)
  if (!io) {
    io = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          obs.unobserve(entry.target)
          callbacks.get(entry.target)?.()
          callbacks.delete(entry.target)
        }
      },
      { rootMargin },
    )
    observers.set(rootMargin, io)
  }
  callbacks.set(el, cb)
  io.observe(el)
  const observer = io
  return () => {
    observer.unobserve(el)
    callbacks.delete(el)
  }
}
