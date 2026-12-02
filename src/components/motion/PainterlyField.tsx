'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { prefersReducedMotion } from '@/lib/motion'
import { isLightThemeActive, subscribeTheme } from '@/lib/theme'

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAG = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = v_uv;
  float asp = u_res.x / max(1.0, u_res.y);
  vec2 p = vec2((uv.x - 0.5) * asp, uv.y);
  float t = u_time * 0.05;

  // Darkroom Silver & Signal Crimson safelight field
  vec3 obsidian = vec3(0.031, 0.035, 0.043);
  vec3 silverPlate = vec3(0.086, 0.094, 0.114);
  vec3 crimsonWash = vec3(0.56, 0.125, 0.085);
  vec3 signalRim = vec3(0.88, 0.22, 0.145);

  vec3 col = mix(obsidian, silverPlate, smoothstep(0.08, 0.88, uv.y));
  vec2 centerA = vec2(0.32 + 0.14 * sin(t * 0.7), 0.62 + 0.08 * cos(t * 0.5));
  float g1 = exp(-dot(p - centerA, p - centerA) * 2.1);
  col = mix(col, crimsonWash, g1 * 0.48);

  float horizon = 0.34 + 0.06 * fbm(vec2(p.x * 1.15 + t * 0.35, 2.4));
  float ridge = smoothstep(horizon + 0.045, horizon - 0.045, uv.y);
  vec3 ridgeCol = mix(obsidian, silverPlate * 1.12, smoothstep(0.0, 0.42, uv.y));
  col = mix(col, ridgeCol, ridge);

  float rim = exp(-pow((uv.y - horizon) * 15.0, 2.0)) * 0.35;
  col = mix(col, signalRim, rim * 0.36);

  float grain = (hash(gl_FragCoord.xy + fract(t) * 100.0) - 0.5) * 0.032;
  gl_FragColor = vec4(clamp(col + grain, 0.0, 1.0), 1.0);
}
`

/**
 * Darkroom Silver & Signal Crimson WebGL halftone ember atmospheric backdrop.
 * Yields automatically to bone-paper ground tokens when data-theme="light" is active,
 * disables animation under prefers-reduced-motion, and exposes an accessible pause toggle.
 */
export function PainterlyField({
  className = '',
  showToggle = false,
}: {
  className?: string
  showToggle?: boolean
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [webglReady, setWebglReady] = useState(false)
  const isLightTheme = useSyncExternalStore(subscribeTheme, isLightThemeActive, () => false)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    if (!canvas || !host || isLightTheme || prefersReducedMotion()) {
      setWebglReady(false)
      return
    }

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)
      if (!s) return null
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s)
        return null
      }
      return s
    }

    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return

    const prog = gl.createProgram()
    if (!prog) return
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const aPos = gl.getAttribLocation(prog, 'a_pos')
    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uRes = gl.getUniformLocation(prog, 'u_res')

    let raf = 0
    let inView = true
    let elapsed = 0
    let last = performance.now()

    const resize = () => {
      const dpr = Math.min(1.25, window.devicePixelRatio || 1)
      const w = Math.max(1, Math.floor(host.clientWidth * dpr))
      const h = Math.max(1, Math.floor(host.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
    }

    const draw = (now: number) => {
      raf = 0
      if (paused || !inView || document.hidden) {
        last = now
        return
      }
      elapsed += (now - last) / 1000
      last = now
      resize()
      gl.useProgram(prog)
      gl.enableVertexAttribArray(aPos)
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
      gl.uniform1f(uTime, elapsed)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      raf = requestAnimationFrame(draw)
    }

    resize()
    gl.useProgram(prog)
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    gl.uniform1f(uTime, 0)
    gl.uniform2f(uRes, canvas.width, canvas.height)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    setWebglReady(true)

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true
        if (inView && !paused && !raf) {
          last = performance.now()
          raf = requestAnimationFrame(draw)
        }
      },
      { threshold: 0.05 },
    )
    io.observe(host)

    const onResize = () => resize()
    window.addEventListener('resize', onResize)
    if (!paused) raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', onResize)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [isLightTheme, paused])

  if (isLightTheme) {
    return (
      <div
        aria-hidden="true"
        className={`volumetric-glow pointer-events-none absolute inset-0 z-0 ${className}`}
      />
    )
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      style={{
        background: 'linear-gradient(180deg, #08090b 0%, #101217 55%, #08090b 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        className={`h-full w-full transition-opacity duration-500 ${
          webglReady ? 'opacity-90' : 'opacity-0'
        }`}
      />
      {showToggle && webglReady ? (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume shader backdrop' : 'Pause shader backdrop'}
          className="bg-bg/85 text-fg border-line hover:border-accent pointer-events-auto absolute right-4 bottom-4 z-20 inline-flex size-8 items-center justify-center rounded-[var(--radius-xs)] border backdrop-blur-xs transition-colors"
        >
          {paused ? (
            <Play className="size-3.5" aria-hidden="true" />
          ) : (
            <Pause className="size-3.5" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  )
}
