/**
 * The page burn: a page change that burns through the old page from the point that was
 * clicked, the way a match takes paper.
 *
 * One noise field decides where the fire is. Its value at a point is the distance from the
 * click, warped by low-frequency value noise, so the front is a lumpy, organic wave rather than
 * a circle. As the front value T rises, every point whose field is below T has burned through.
 *
 * - The new page's transition images (root and page) are clipped to the burned region. Each
 *   frame the field is sampled on a coarse grid and traced into a smooth outline (marching
 *   squares with interpolated edges), written to `--burn-clip` and `--burn-clip-page`; the
 *   outgoing header is clipped to the rest (`--burn-clip-inv`), so it burns away with its page.
 * - A WebGL canvas in the `.burn` element, whose live transition image lies over both pages,
 *   paints the fire from the same field per pixel: a white-hot to amber ember line on the
 *   front, a little scorch and a few sparks ahead of it, and black char behind it that cools
 *   away so the new page rises out of the dark.
 *
 * The JS and GLSL noise are the same integer hash, so the outline and the ember line agree.
 * CSS lives under "Route transitions" in globals.css; TransitionLink arms it on a click.
 */

const DURATION = 1050
const DPR_MAX = 1.5

/* ---------- The field (mirrored in the shader below) ---------- */

function hash(x: number, y: number, s: number) {
  let h = (Math.imul(x, 0x8da6b343) ^ Math.imul(y, 0xd8163841) ^ Math.imul(s, 0xcb1ab31f)) >>> 0
  h ^= h >>> 13
  h = Math.imul(h, 0x5bd1e995) >>> 0
  h ^= h >>> 15
  return (h & 0xffffff) / 16777216
}

function vnoise(x: number, y: number, s: number) {
  const fx = Math.floor(x)
  const fy = Math.floor(y)
  const tx = x - fx
  const ty = y - fy
  const ux = tx * tx * (3 - 2 * tx)
  const uy = ty * ty * (3 - 2 * ty)
  const ix = fx + 4096
  const iy = fy + 4096
  const a = hash(ix, iy, s)
  const b = hash(ix + 1, iy, s)
  const c = hash(ix, iy + 1, s)
  const d = hash(ix + 1, iy + 1, s)
  return (a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy) * 2 - 1
}

type Burn = { ox: number; oy: number; amp: number; seed: number }

function field(b: Burn, x: number, y: number) {
  const n = 0.65 * vnoise(x / 230, y / 230, b.seed) + 0.35 * vnoise(x / 80, y / 80, b.seed + 7)
  return Math.hypot(x - b.ox, y - b.oy) + b.amp * n
}

/* ---------- The outline ---------- */

const r1 = (n: number) => Math.round(n * 10) / 10

/**
 * The burned region at front T as two clip paths: in viewport space for the root image, and
 * shifted up by `dy` for the page image, whose box starts lower. Runs of fully burned cells
 * become one rectangle; cells the front crosses become the polygon of their burned part, with
 * edge points interpolated from the field, so the outline is smooth. All shapes wind the same
 * way, so the default fill rule unions them.
 */
function trace(b: Burn, T: number, W: number, H: number, cell: number, dy: number) {
  const cols = Math.ceil(W / cell) + 1
  const rows = Math.ceil(H / cell) + 1
  const v = new Float32Array(cols * rows)
  const margin = 2 * cell
  for (let j = 0; j < rows; j++) {
    const y = j * cell
    for (let i = 0; i < cols; i++) {
      const x = i * cell
      const d = Math.hypot(x - b.ox, y - b.oy)
      // Far from the front the sign is certain and the noise is not needed.
      v[j * cols + i] =
        d - b.amp > T + margin
          ? T - d + b.amp
          : d + b.amp < T - margin
            ? T - d - b.amp
            : T - field(b, x, y)
    }
  }

  const a: string[] = []
  const p: string[] = []
  const rect = (x0: number, y0: number, x1: number, y1: number) => {
    a.push(`M${x0} ${y0}H${x1}V${y1}H${x0}Z`)
    p.push(`M${x0} ${y0 - dy}H${x1}V${y1 - dy}H${x0}Z`)
  }
  for (let j = 0; j < rows - 1; j++) {
    const y0 = j * cell
    const y1 = y0 + cell
    let run = -1
    for (let i = 0; i < cols - 1; i++) {
      const tl = v[j * cols + i]
      const tr = v[j * cols + i + 1]
      const br = v[(j + 1) * cols + i + 1]
      const bl = v[(j + 1) * cols + i]
      if (tl > 0 && tr > 0 && br > 0 && bl > 0) {
        if (run < 0) run = i
        continue
      }
      if (run >= 0) {
        rect(run * cell, y0, i * cell, y1)
        run = -1
      }
      if (tl <= 0 && tr <= 0 && br <= 0 && bl <= 0) continue
      const x0 = i * cell
      const x1 = x0 + cell
      // Corners clockwise from top left.
      const xs = [x0, x1, x1, x0]
      const ys = [y0, y0, y1, y1]
      const vs = [tl, tr, br, bl]
      let sa = ''
      let sp = ''
      for (let k = 0; k < 4; k++) {
        const n = (k + 1) & 3
        if (vs[k] > 0) {
          sa += `${sa ? 'L' : 'M'}${xs[k]} ${ys[k]}`
          sp += `${sp ? 'L' : 'M'}${xs[k]} ${ys[k] - dy}`
        }
        if (vs[k] > 0 !== vs[n] > 0) {
          const t = vs[k] / (vs[k] - vs[n])
          const ex = r1(xs[k] + (xs[n] - xs[k]) * t)
          const ey = r1(ys[k] + (ys[n] - ys[k]) * t)
          sa += `${sa ? 'L' : 'M'}${ex} ${ey}`
          sp += `${sp ? 'L' : 'M'}${ex} ${r1(ey - dy)}`
        }
      }
      a.push(`${sa}Z`)
      p.push(`${sp}Z`)
    }
    if (run >= 0) rect(run * cell, y0, (cols - 1) * cell, y1)
  }
  if (!a.length) return ['inset(50%)', 'inset(50%)', 'none']
  const body = a.join('')
  // A frame wound the other way round cancels every piece: what has not burned yet.
  const inv = `path("M-1 -1V${H + 1}H${W + 1}V-1Z${body}")`
  return [`path("${body}")`, `path("${p.join('')}")`, inv]
}

/* ---------- The fire ---------- */

const VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAG = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 uRes;
uniform float uDpr;
uniform vec2 uO;
uniform float uT;
uniform float uAmp;
uniform float uBand;
uniform float uTime;
uniform uint uSeed;
uniform uint uFrame;
out vec4 o;

float hash(uint x, uint y, uint s) {
  uint h = (x * 0x8da6b343u) ^ (y * 0xd8163841u) ^ (s * 0xcb1ab31fu);
  h ^= h >> 13u;
  h *= 0x5bd1e995u;
  h ^= h >> 15u;
  return float(h & 0xffffffu) / 16777216.0;
}
float vnoise(vec2 x, uint s) {
  vec2 i = floor(x);
  vec2 f = x - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  uint ix = uint(int(i.x) + 4096);
  uint iy = uint(int(i.y) + 4096);
  float a = hash(ix, iy, s);
  float b = hash(ix + 1u, iy, s);
  float c = hash(ix, iy + 1u, s);
  float d = hash(ix + 1u, iy + 1u, s);
  return (a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y) * 2.0 - 1.0;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  float n = 0.65 * vnoise(p / 230.0, uSeed) + 0.35 * vnoise(p / 80.0, uSeed + 7u);
  float e = uT - (length(p - uO) + uAmp * n); // > 0 behind the front: burned through

  uvec2 px = uvec2(gl_FragCoord.xy);
  float grain = hash(px.x, px.y, uFrame);

  // Char: black behind the front, cooling away across the band.
  float charA = e > 0.0 ? pow(clamp(1.0 - e / uBand, 0.0, 1.0), 1.35) : 0.0;
  charA *= 0.86 + 0.14 * grain;

  // The ember line: hottest on the front, flickering, a few pixels either side.
  float flick = 0.5 + 0.5 * vnoise(p / 6.0 + vec2(uTime * 9.0, -uTime * 5.0), uSeed + 3u);
  float heat = exp(-pow(e / 6.5, 2.0)) * (0.5 + 0.5 * flick);
  // The glow just inside breathes on a coarser noise, so the band reads soft, not tiled.
  float breathe = 0.5 + 0.5 * vnoise(p / 26.0 + vec2(uTime * 2.5, uTime * 1.5), uSeed + 5u);
  heat += exp(-pow((e - 10.0) / 14.0, 2.0)) * 0.28 * breathe;

  // Ahead of the front: a faint scorch, and sparse sparks.
  float scorch = e < 0.0 ? exp(e / 22.0) * 0.32 : 0.0;
  float spark = 0.0;
  if (e < 0.0 && e > -46.0) {
    spark = step(0.993, hash(uint(p.x / 2.0), uint(p.y / 2.0), uSeed + uFrame / 3u)) * (1.0 + e / 46.0);
  }

  float k = clamp(heat, 0.0, 1.0);
  vec3 deep = vec3(0.66, 0.29, 0.03);
  vec3 amber = vec3(1.0, 0.604, 0.235);
  vec3 hot = vec3(1.0, 0.945, 0.875);
  vec3 ember = mix(deep, amber, smoothstep(0.0, 0.55, k));
  ember = mix(ember, hot, smoothstep(0.7, 1.0, k));
  float ea = clamp(k * 1.15 + spark, 0.0, 1.0);
  ember = mix(ember, hot, clamp(spark, 0.0, 1.0));

  float baseA = max(charA, scorch);
  vec3 base = charA >= scorch ? vec3(0.0) : vec3(0.16, 0.06, 0.01);
  o = vec4(ember * ea + base * baseA * (1.0 - ea), ea + baseA * (1.0 - ea));
}`

type Fire = {
  draw: (T: number, frame: number, time: number) => void
  dispose: () => void
}

function createFire(host: HTMLElement, W: number, H: number, b: Burn, band: number): Fire | null {
  const canvas = document.createElement('canvas')
  const dpr = Math.min(window.devicePixelRatio || 1, DPR_MAX)
  canvas.width = Math.round(W * dpr)
  canvas.height = Math.round(H * dpr)
  canvas.setAttribute('aria-hidden', 'true')
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false })
  if (!gl) return null

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  const u = (name: string) => gl.getUniformLocation(prog, name)
  gl.uniform2f(u('uRes'), canvas.width, canvas.height)
  gl.uniform1f(u('uDpr'), canvas.width / W)
  gl.uniform2f(u('uO'), b.ox, b.oy)
  gl.uniform1f(u('uAmp'), b.amp)
  gl.uniform1f(u('uBand'), band)
  gl.uniform1ui(u('uSeed'), b.seed)
  const uT = u('uT')
  const uTime = u('uTime')
  const uFrame = u('uFrame')
  gl.viewport(0, 0, canvas.width, canvas.height)
  gl.clearColor(0, 0, 0, 0)
  host.append(canvas)

  return {
    draw(T, frame, time) {
      if (gl.isContextLost()) return
      gl.uniform1f(uT, T)
      gl.uniform1f(uTime, time)
      gl.uniform1ui(uFrame, frame)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
    },
  }
}

/* ---------- The driver ---------- */

let cancelActive: (() => void) | null = null

const transitionAnimations = () =>
  document
    .getAnimations()
    .filter((a) =>
      (a.effect as KeyframeEffect | null)?.pseudoElement?.startsWith('::view-transition'),
    )

/** Whether a view transition is still on screen; its images need the clips until it is gone. */
function transitionActive(root: HTMLElement) {
  try {
    return root.matches(':active-view-transition')
  } catch {
    return transitionAnimations().length > 0
  }
}

function isRouteTransition(root: HTMLElement) {
  try {
    return root.matches(':active-view-transition-type(route)')
  } catch {
    return false
  }
}

/**
 * Arm the burn for the page change a click is about to start at (x, y), in viewport pixels.
 * It waits for the view transition to begin, then drives it; if no route transition begins
 * within a few seconds it stands down. Reduced motion never arms it.
 */
export function armBurn(x: number, y: number) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  cancelActive?.()

  const root = document.documentElement
  let raf = 0
  let settleRaf = 0
  let done = false
  let fire: Fire | null = null
  const finish = () => {
    if (done) return
    done = true
    cancelAnimationFrame(raf)
    cancelAnimationFrame(settleRaf)
    fire?.dispose()
    root.style.removeProperty('--burn-clip')
    root.style.removeProperty('--burn-clip-page')
    root.style.removeProperty('--burn-clip-inv')
    if (cancelActive === finish) cancelActive = null
  }
  cancelActive = finish

  const giveUp = performance.now() + 4000
  const wait = () => {
    if (done) return
    const running = transitionAnimations()
    if (running.length && isRouteTransition(root)) return run(running)
    if (performance.now() > giveUp) return finish()
    raf = requestAnimationFrame(wait)
  }

  const run = (running: Animation[]) => {
    // Clear the clips only once the transition has gone. The animations seen on its first
    // frame are not all of them: clearing early drops the new page back to its hidden fallback
    // for a frame, and the old page flashes.
    const settle = () => {
      if (done) return
      if (transitionActive(root)) settleRaf = requestAnimationFrame(settle)
      else finish()
    }
    Promise.all(running.map((a) => a.finished.catch(() => undefined))).then(settle)

    const W = window.innerWidth
    const H = window.innerHeight
    const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y))
    const b: Burn = {
      ox: x,
      oy: y,
      amp: Math.min(140, Math.max(48, R * 0.14)),
      seed: (Math.random() * 1e6) | 0,
    }
    const band = Math.min(190, Math.max(90, R * 0.2))
    const T0 = -b.amp * 0.55
    const T1 = R + b.amp + band + 8
    // Grid for the outline: about 3ms a frame at 1440 wide, edges smoothed by interpolation.
    const cell = W < 700 ? 14 : 12
    const dy = parseFloat(root.style.getPropertyValue('--vt-oy')) || 0
    const host = document.querySelector<HTMLElement>('.burn')
    fire = host ? createFire(host, W, H, b, band) : null

    const start = performance.now()
    let frame = 0
    const tick = () => {
      if (done) return
      const p = Math.min(1, (performance.now() - start) / DURATION)
      if (p >= 1) {
        root.style.setProperty('--burn-clip', 'none')
        root.style.setProperty('--burn-clip-page', 'none')
        root.style.setProperty('--burn-clip-inv', 'inset(50%)')
        fire?.dispose()
        fire = null
        return
      }
      const T = T0 + (T1 - T0) * (0.5 - 0.5 * Math.cos(Math.PI * p))
      const [clip, clipPage, clipInv] = trace(b, T, W, H, cell, dy)
      root.style.setProperty('--burn-clip', clip)
      root.style.setProperty('--burn-clip-page', clipPage)
      root.style.setProperty('--burn-clip-inv', clipInv)
      fire?.draw(T, frame++, (performance.now() - start) / 1000)
      raf = requestAnimationFrame(tick)
    }
    tick()
  }

  raf = requestAnimationFrame(wait)
}
