/**
 * Types for the vendored Singularity module (./singularity.js).
 * Singularity by AppKade, shader adapted from "Singularity" by XorDev; CC BY-NC-SA 3.0.
 */

export interface SingularityOptions {
  /** Radius of the bright ring, in CSS pixels. */
  size?: number
  /** Horizontal centre, as a fraction of the canvas width. */
  x?: number
  /** Vertical centre, as a fraction of the canvas height (from the top). */
  y?: number
  /** Rotation of the whole effect, in degrees. */
  rotation?: number
  /** Swirl speed; 0 freezes the motion. */
  speed?: number
  /** Strength of the swirling waves, 0 to 2. */
  turbulence?: number
  /** Overall exposure, 0.1 to 3. */
  brightness?: number
  /** Colour of the bright side of the disc. */
  primary?: string
  /** Colour of the dimmer side of the disc. */
  secondary?: string
  /** Soft fade towards the edges: 0 is none, 1 blends into the page. */
  fade?: number
  /** Render scale relative to device pixels. */
  quality?: number
  /** Show a still frame when the visitor prefers reduced motion. */
  respectReducedMotion?: boolean
}

export interface SingularityController {
  set(options: SingularityOptions): void
  readonly options: Required<SingularityOptions>
  pause(): void
  play(): void
  destroy(): void
}

export const DEFAULTS: Readonly<Required<SingularityOptions>>

export function hexToRgb(hex: string): [number, number, number]

export function normalizeOptions(options?: SingularityOptions): Required<SingularityOptions>

/** Throws if WebGL is unavailable. */
export function createSingularity(
  canvas: HTMLCanvasElement,
  options?: SingularityOptions,
): SingularityController
