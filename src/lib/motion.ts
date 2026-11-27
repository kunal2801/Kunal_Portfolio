/**
 * Motion tokens for GSAP, mirroring the CSS custom properties in styles/tokens.css.
 * GSAP takes seconds; CSS takes milliseconds.
 */
export const dur = {
  instant: 0.12,
  micro: 0.22,
  base: 0.45,
  reveal: 0.7,
  route: 0.9,
  intro: 1.6,
} as const

/** GSAP equivalents of --ease-out, --ease-micro, --ease-inout. */
export const ease = {
  out: 'power4.out',
  micro: 'power2.out',
  inout: 'power3.inOut',
  none: 'none',
} as const

export const stagger = {
  line: 0.06,
  row: 0.08,
  tag: 0.025,
} as const

export const shift = {
  sm: 3,
  md: 16,
} as const

/** Lenis settings (docs/design-direction.md §2.4). */
export const lenisOptions = {
  lerp: 0.1,
  wheelMultiplier: 1,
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
