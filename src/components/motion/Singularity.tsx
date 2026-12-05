'use client'

import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import {
  createSingularity,
  type SingularityController,
  type SingularityOptions,
} from '@/lib/singularity'

/*
 * Animated WebGL black hole behind a section, using the vendored Singularity module
 * (src/lib/singularity.js) by AppKade, whose shader is adapted from "Singularity" by XorDev
 * (https://www.shadertoy.com/view/3csSWB). Licensed CC BY-NC-SA 3.0: non-commercial use only,
 * with credit. The canvas is transparent, so the section's own background shows through and
 * stays as the fallback when WebGL is unavailable.
 */

/** Live options from the canvas size (CSS px), e.g. centre and radius for the current scroll. */
export type SingularityPlacement = (w: number, h: number) => SingularityOptions

export type SingularityHandle = {
  /** Re-runs the placement and pushes it to the running effect. Cheap: uniforms only. */
  update: () => void
}

export function Singularity({
  className = '',
  place,
  paused = false,
  options,
  ref,
}: {
  className?: string
  place?: SingularityPlacement
  paused?: boolean
  options: SingularityOptions
  ref?: Ref<SingularityHandle>
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const effectRef = useRef<SingularityController | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const placeRef = useRef(place)
  const optionsRef = useRef(options)
  const pausedRef = useRef(paused)
  useEffect(() => {
    placeRef.current = place
    optionsRef.current = options
  }, [place, options])

  const placed = (): SingularityOptions => {
    const canvas = canvasRef.current
    const fn = placeRef.current
    if (!canvas || !fn || !canvas.clientWidth || !canvas.clientHeight) return {}
    return fn(canvas.clientWidth, canvas.clientHeight)
  }

  useImperativeHandle(ref, () => ({
    update: () => effectRef.current?.set(placed()),
  }))

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    // A fresh canvas per mount: destroy() deliberately loses the WebGL context, so a canvas
    // can never be reused (React's dev double-mount would otherwise leave a dead one).
    const canvas = document.createElement('canvas')
    canvas.setAttribute('aria-hidden', 'true')
    canvas.className = 'block h-full w-full'
    host.appendChild(canvas)
    canvasRef.current = canvas

    let effect: SingularityController
    try {
      effect = createSingularity(canvas, { ...optionsRef.current, ...placed() })
    } catch {
      // No WebGL: the section's own background is the fallback.
      canvas.remove()
      canvasRef.current = null
      return
    }
    effectRef.current = effect
    if (pausedRef.current) effect.pause()

    const ro = new ResizeObserver(() => effect.set(placed()))
    ro.observe(canvas)

    return () => {
      ro.disconnect()
      effect.destroy()
      canvas.remove()
      canvasRef.current = null
      effectRef.current = null
    }
  }, [])

  useEffect(() => {
    pausedRef.current = paused
    const effect = effectRef.current
    if (!effect) return
    if (paused) effect.pause()
    else effect.play()
  }, [paused])

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
    />
  )
}
