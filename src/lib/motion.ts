/**
 * Motion tokens shared across Framer Motion, GSAP, and Lenis.
 */
export const dur = {
  instant: 0.12,
  micro: 0.18,
  roll: 0.42,
  base: 0.45,
  reveal: 0.72,
  route: 0.75,
} as const

export const fmEase = {
  out: [0.22, 1, 0.36, 1] as const,
  roll: [0.11, 0.06, 0.18, 1] as const,
  micro: [0.2, 0.8, 0.2, 1] as const,
  inout: [0.65, 0, 0.35, 1] as const,
}

export const ease = {
  out: 'power4.out',
  micro: 'power2.out',
  inout: 'power3.inOut',
  none: 'none',
} as const

export const lenisOptions = {
  lerp: 0.1,
  wheelMultiplier: 1.05,
  smoothWheel: true,
  syncTouch: false,
  autoRaf: false,
} as const

export const finePointerQuery = '(hover: hover) and (pointer: fine)'
export const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(reducedMotionQuery).matches
}

export function hasFinePointer() {
  return typeof window !== 'undefined' && window.matchMedia(finePointerQuery).matches
}
