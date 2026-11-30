'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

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

  // Obsidian-navy volumetric cyan glow
  vec3 obsidian = vec3(0.027, 0.035, 0.055);
  vec3 deepNavy = vec3(0.045, 0.11, 0.21);
  vec3 cyanGlow = vec3(0.08, 0.55, 0.78);
  vec3 electric = vec3(0.13, 0.82, 0.93);

  vec3 col = mix(obsidian, deepNavy, smoothstep(0.1, 0.85, uv.y));
  vec2 centerA = vec2(0.28 * sin(t * 0.8) - 0.15, 0.45 + 0.1 * cos(t * 0.6));
  float g1 = exp(-dot(p - centerA, p - centerA) * 2.4);
  col = mix(col, cyanGlow, g1 * 0.55);

  float horizon = 0.36 + 0.07 * fbm(vec2(p.x * 1.2 + t * 0.4, 2.1));
  float ridge = smoothstep(horizon + 0.04, horizon - 0.04, uv.y);
  vec3 ridgeCol = mix(obsidian, deepNavy * 1.25, smoothstep(0.0, 0.4, uv.y));
  col = mix(col, ridgeCol, ridge);

  float rim = exp(-pow((uv.y - horizon) * 14.0, 2.0)) * 0.4;
  col = mix(col, electric, rim * 0.42);

  float grain = (hash(gl_FragCoord.xy + fract(t) * 100.0) - 0.5) * 0.03;
  gl_FragColor = vec4(clamp(col + grain, 0.0, 1.0), 1.0);
}
`

/**
 * Volumetric Obsidian & Cyan WebGL atmospheric shader stage with CSS fallback,
 * reduced-motion stillness, off-screen/hidden-tab pause, and accessible pause toggle.
 */
export function PainterlyField({
  className = '',
  children,
}: {
  className?: string
  children?: ReactNode
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [webglReady, setWebglReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    if (!canvas || !host || prefersReducedMotion()) return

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
  }, [paused])

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        background:
          'radial-gradient(65% 75% at 24% 38%, rgba(34, 211, 238, 0.24) 0%, transparent 65%), radial-gradient(70% 80% at 80% 80%, rgba(14, 165, 233, 0.2) 0%, transparent 70%), linear-gradient(180deg, #090e18 0%, #0d1c2e 55%, #07090d 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="relative z-10">{children}</div>
      {webglReady ? (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume shader field' : 'Pause shader field'}
          className="bg-d-bg/80 text-d-fg border-d-line hover:border-d-accent absolute right-3 bottom-3 z-20 inline-flex size-8 items-center justify-center rounded-full border backdrop-blur-xs transition-colors"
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
