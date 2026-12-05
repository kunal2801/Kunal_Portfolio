'use client'

import { useLayoutEffect, useRef } from 'react'

/**
 * Records how far down the document the arriving page starts (--vt-oy), in the same commit
 * that mounts it, so the page burn can clip the page's transition image, whose box starts
 * that far down, in its own coordinates. Also sets the ground to the page's first chapter now,
 * so the transition's snapshot already shows it (ChapterGround takes over after).
 */
export function BurnAnchor() {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const page = ref.current?.parentElement
    if (!page) return
    const root = document.documentElement
    const top = page.getBoundingClientRect().top + window.scrollY
    root.style.setProperty('--vt-oy', `${Math.round(top)}px`)
    const first = page.querySelector<HTMLElement>('[data-chapter]')
    const bg = first && getComputedStyle(first).getPropertyValue('--bg').trim()
    if (bg) root.style.setProperty('--ground', bg)
  }, [])

  return <span ref={ref} hidden />
}
