import { useEffect, useRef } from 'react'
import styles from './WaterSurface.module.css'

/*
 * The pond's surface: light moving under water, drawn by a fragment shader.
 *
 * It fills whatever it is placed in and takes the pointer from that same parent,
 * so a mouse that comes to rest on the pond leaves a ring spreading from it. The
 * water is decoration — it carries no text and nothing depends on seeing it —
 * so when there is no WebGL to draw it with, the canvas takes itself off the
 * page and the parent's own gradient shows through instead.
 */

const MAX_RIPPLES = 12
/** the event something on the water sends to ask for a ring (the frog's croak) */
const POND_RING_EVENT = 'pond-ring'
/** seconds a ring lives before its slot is handed to the next one */
const RIPPLE_LIFE = 2.6
/** two rings in the same instant are one ring, not two stacked on each other */
const RIPPLE_MIN_GAP_MS = 90
/*
 * How long the mouse has to hold still before it counts as having stopped.
 * Shorter, and the pauses inside one sweep of the hand each leave a ring; much
 * longer, and the ring arrives so late it no longer reads as the pointer's.
 */
const REST_MS = 160
/*
 * How far the mouse has to travel before its next stop rings again. A hand
 * resting on the mouse still drifts a pixel or two, and each of those would
 * otherwise drop a ring on top of the last one.
 */
const REST_MIN_TRAVEL_PX = 24
/*
 * Retina doubles every dimension, so a 1440-wide band becomes an 8.3 megapixel
 * buffer redrawn every frame for a picture that is deliberately out of focus.
 * Half a step past 1 is enough to keep the grain from looking chunky.
 */
const MAX_PIXEL_RATIO = 1.5

const VERTEX_SHADER = `#version 300 es
/* one triangle big enough to cover the clip cube: no buffers, no attributes */
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAGMENT_SHADER = `#version 300 es
/*
 * highp is not a preference here. On a mobile GPU, mediump has too few bits for
 * fract(p * 123.34) to stay random: the hash collapses into bands, and a pale
 * blue ramp is exactly where that shows.
 */
precision highp float;

uniform vec2  uResolution;
uniform float uTime;
uniform vec3  uLight;
uniform vec3  uMid;
uniform vec3  uDeep;
uniform vec4  uRipples[${MAX_RIPPLES}];  // xy = origin in uv, z = born at, w = strength
uniform int   uRippleCount;

out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

/*
 * Value noise on the integer lattice. The fade is quintic rather than the usual
 * smoothstep: the cubic leaves a kink in the first derivative, and warping the
 * domain as hard as this does turns that kink into visible grid creases.
 */
float valueNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash(cell);
  float b = hash(cell + vec2(1.0, 0.0));
  float c = hash(cell + vec2(0.0, 1.0));
  float d = hash(cell + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

/* each octave is turned as well as doubled, so nothing lines up with the axes */
const mat2 TURN = mat2(0.80, 0.60, -0.60, 0.80);

float fbm2(vec2 p) {
  float sum = 0.0, amp = 0.5;
  for (int i = 0; i < 2; i++) { sum += amp * valueNoise(p); p = TURN * p * 2.0; amp *= 0.5; }
  return sum;
}

float fbm3(vec2 p) {
  float sum = 0.0, amp = 0.5;
  for (int i = 0; i < 3; i++) { sum += amp * valueNoise(p); p = TURN * p * 2.0; amp *= 0.5; }
  return sum;
}

void main() {
  /*
   * Measured against the band's HEIGHT, not its width. A wide monitor then
   * shows more water rather than bigger blobs, so the surface looks the same
   * at 1280 as it does at 2560.
   */
  vec2 q = gl_FragCoord.xy / uResolution.y;
  q.x *= 0.55;                      // the light pools wider than it is tall
  float t = uTime;

  /*
   * The rings a click leaves: two thin white arcs spreading out, the moving
   * version of the ones drawn by hand around the koi and the frog's pad.
   * Flat marks on the surface, not a wave bending what is underneath.
   */
  float rings = 0.0;
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    if (i >= uRippleCount) break;
    vec4 ring = uRipples[i];
    if (ring.w <= 0.0) continue;
    float age = t - ring.z;
    if (age < 0.0 || age > ${RIPPLE_LIFE}) continue;

    vec2 centre = vec2(ring.x * (uResolution.x / uResolution.y) * 0.55, ring.y);
    float dist = length(q - centre);

    float radius = age * 0.24;
    float lead = (dist - radius) / 0.016;
    float trail = (dist - radius * 0.56) / 0.021;

    float fade = 1.0 - age / ${RIPPLE_LIFE};
    fade *= fade;                                  // settles quickly at the end
    float attack = smoothstep(0.0, 0.12, age);     // and arrives without a pop
    rings += ring.w * fade * attack *
             (exp(-lead * lead) + 0.45 * exp(-trail * trail));
  }

  /*
   * Swells, not clouds. The domain is tilted a little off horizontal and then
   * squashed hard across that tilt — slow variation ALONG each crest, quick
   * variation ACROSS them — so the noise comes out as long, nearly level bands
   * rather than round blobs. Round blobs plus heavy warping is what read as
   * refraction; this is the same noise shaped like water seen at a low angle.
   */
  const float TILT = -0.07;                        // the swells run almost level, rising only slightly
  mat2 lie = mat2(cos(TILT), -sin(TILT), sin(TILT), cos(TILT));
  vec2 w = lie * q;
  vec2 s = vec2(w.x * 0.55, w.y * 2.7);

  /*
   * A crest is not a ruled line: this bends each one gently along its length,
   * and is the only warping left. It is applied across the swell only, so the
   * bands stay bands instead of curdling into cells.
   */
  float bend = fbm2(vec2(w.x * 0.9, w.y * 0.45) + vec2(t * 0.020, 0.0)) - 0.5;
  float swell = fbm3(s + vec2(0.0, bend * 1.25 + t * 0.028));

  /* one broader, slower set crossing underneath, so it never reads as a loop */
  float under = fbm2(vec2(w.x * 0.35, w.y * 1.1) + vec2(-t * 0.014, t * 0.011));
  float f = mix(swell, under, 0.28);

  /*
   * Centred on where the noise actually sits. Three octaves sum to a mean
   * near 0.44, so a window from 0.34 to 0.76 put almost the whole surface in
   * the bottom third of the ramp and the swells flattened out of sight.
   */
  float lit = smoothstep(0.27, 0.60, f);
  float depth = smoothstep(0.0, 1.0, 1.0 - gl_FragCoord.y / uResolution.y);

  /*
   * Trough and crest at each end of the band, rather than a single tone
   * lightened. Measured off the page, the old pairing moved the surface by
   * only 4–12 of 255 across a swell against a 26-unit depth ramp, so the
   * swells read as part of the gradient instead of as water.
   */
  vec3 troughTop = mix(uMid, uDeep, 0.55);
  vec3 troughLow = mix(uDeep, vec3(0.52, 0.64, 0.74), 0.35);
  vec3 crestLow = mix(uMid, uLight, 0.30);

  vec3 shallow = mix(troughTop, uLight, lit);
  vec3 deep = mix(troughLow, crestLow, lit);
  vec3 water = mix(shallow, deep, depth);

  /* white, the way the ripples drawn into the artwork are */
  water = mix(water, vec3(1.0), clamp(rings, 0.0, 1.0) * 0.70);

  /* just enough grain to keep a ramp this pale from banding on 8-bit screens */
  water += (hash(gl_FragCoord.xy + floor(t * 8.0) * 13.7) - 0.5) * 0.014;

  outColor = vec4(clamp(water, 0.0, 1.0), 1.0);
}`

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/* the water is decoration; when it can't be drawn, say so once and stand down */
function standDown(canvas: HTMLCanvasElement, why: string) {
  console.warn(`WaterSurface: ${why}; falling back to the painted gradient`)
  canvas.remove()
}

/** a token like `#B0CDEB` off the element, as the 0–1 triple the shader wants */
function readColor(el: Element, name: string, fallback: [number, number, number]) {
  const raw = getComputedStyle(el).getPropertyValue(name).trim()
  const hex = /^#([0-9a-f]{6})$/i.exec(raw)
  if (!hex) return fallback
  const n = parseInt(hex[1], 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as [
    number,
    number,
    number,
  ]
}

export default function WaterSurface() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) return

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    })
    // no WebGL2, no water: stand down and let the parent's gradient show
    if (!gl) {
      standDown(canvas, 'no WebGL2 context')
      return
    }

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    const program = vertex && fragment ? gl.createProgram() : null
    if (!vertex || !fragment || !program) {
      standDown(canvas, 'shader would not compile')
      return
    }
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      standDown(canvas, `program would not link: ${gl.getProgramInfoLog(program)}`)
      return
    }
    gl.useProgram(program)

    const uResolution = gl.getUniformLocation(program, 'uResolution')
    const uTime = gl.getUniformLocation(program, 'uTime')
    const uRipples = gl.getUniformLocation(program, 'uRipples')
    const uRippleCount = gl.getUniformLocation(program, 'uRippleCount')

    gl.uniform3fv(gl.getUniformLocation(program, 'uLight'), readColor(canvas, '--water-light', [0.86, 0.91, 0.94]))
    gl.uniform3fv(gl.getUniformLocation(program, 'uMid'), readColor(canvas, '--water-top', [0.69, 0.80, 0.92]))
    gl.uniform3fv(gl.getUniformLocation(program, 'uDeep'), readColor(canvas, '--water-deep', [0.58, 0.70, 0.80]))

    /* a ring buffer: the oldest ring is the one a new one displaces */
    const ripples = new Float32Array(MAX_RIPPLES * 4)
    let rippleCount = 0
    let nextSlot = 0

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduced = motion.matches

    let width = 0
    let height = 0
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const scale = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO)
      const w = Math.max(1, Math.round(rect.width * scale))
      const h = Math.max(1, Math.round(rect.height * scale))
      if (w === width && h === height) return false
      width = w
      height = h
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
      gl.uniform2f(uResolution, w, h)
      return true
    }

    const start = performance.now()
    const draw = (now: number) => {
      gl.uniform1f(uTime, (now - start) / 1000)
      gl.uniform4fv(uRipples, ripples)
      gl.uniform1i(uRippleCount, rippleCount)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    resize()
    // paint at once: with alpha: false an undrawn canvas is opaque black
    draw(start)

    // asked for less motion: one frame, held. No loop is ever scheduled.
    if (reduced) {
      const onResize = () => {
        if (resize()) draw(start)
      }
      const observer = new ResizeObserver(onResize)
      observer.observe(canvas)
      return () => observer.disconnect()
    }

    let frame = 0
    let onScreen = false
    const running = () => onScreen && document.visibilityState === 'visible'

    const tick = (now: number) => {
      frame = 0
      resize()
      draw(now)
      if (running()) frame = requestAnimationFrame(tick)
    }

    const wake = () => {
      if (!frame && running()) frame = requestAnimationFrame(tick)
    }

    const sleep = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }

    /* the band only draws while it is on screen and the tab is in front */
    const onScreenWatcher = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen) wake()
      else sleep()
    })
    onScreenWatcher.observe(canvas)

    const onVisibility = () => (running() ? wake() : sleep())
    document.addEventListener('visibilitychange', onVisibility)

    const sized = new ResizeObserver(() => {
      forget()
      if (resize() && !frame) draw(performance.now())
    })
    sized.observe(canvas)

    /*
     * The pointer is taken from the parent rather than the canvas: the frog and
     * its lily pads sit on a layer above this one, and the frog itself accepts
     * the pointer so it can blink and speak. Listening on the parent catches
     * the move either way, and leaves the frog's own handlers untouched.
     */
    /*
     * getBoundingClientRect forces layout, so it is measured once and the
     * observers say when it has gone stale.
     */
    let box: DOMRect | null = null
    const rect = () => (box ??= canvas.getBoundingClientRect())
    const forget = () => {
      box = null
    }

    let lastAt = 0
    /** drop a ring at a point in the window, if that point is on the water */
    const ring = (clientX: number, clientY: number, timeStamp: number) => {
      if (timeStamp - lastAt < RIPPLE_MIN_GAP_MS) return false

      const r = rect()
      const x = (clientX - r.left) / r.width
      const y = (clientY - r.top) / r.height
      // above the waterline the canvas has not started yet: nothing to disturb
      if (x < 0 || x > 1 || y < 0 || y > 1) return false

      lastAt = timeStamp

      const slot = nextSlot * 4
      ripples[slot] = x
      ripples[slot + 1] = 1 - y // the shader counts up from the bottom
      ripples[slot + 2] = (performance.now() - start) / 1000
      ripples[slot + 3] = 1
      nextSlot = (nextSlot + 1) % MAX_RIPPLES
      rippleCount = Math.min(rippleCount + 1, MAX_RIPPLES)
      wake()
      return true
    }

    /*
     * A ring where the mouse comes to rest, the way a pond answers something
     * settling on it. Not one along the way: following the pointer meant the
     * water was never still, which is the opposite of what this band is for.
     * The ring waits for the hand to stop, and then there is one.
     */
    let restTimer = 0
    let restAt: { x: number; y: number } | null = null
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !event.isPrimary) return
      clearTimeout(restTimer)
      const { clientX, clientY } = event
      if (restAt && Math.hypot(clientX - restAt.x, clientY - restAt.y) < REST_MIN_TRAVEL_PX) return
      restTimer = window.setTimeout(() => {
        if (ring(clientX, clientY, performance.now())) restAt = { x: clientX, y: clientY }
      }, REST_MS)
    }
    const onLeave = () => {
      clearTimeout(restTimer)
      restAt = null
    }

    /*
     * A touch screen has no resting pointer to wait for — a finger is only
     * there when it presses — so a tap still leaves its ring.
     */
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || !event.isPrimary) return
      ring(event.clientX, event.clientY, event.timeStamp)
    }

    parent.addEventListener('pointermove', onMove)
    parent.addEventListener('pointerleave', onLeave)
    parent.addEventListener('pointerdown', onDown)

    /*
     * Rings asked for by things on the water rather than by the pointer: the
     * frog sends one from its pad with each croak. The event carries a point
     * in the window, the same as a pointer would.
     */
    const onAsked = (event: Event) => {
      const { x, y } = (event as CustomEvent<{ x: number; y: number }>).detail
      ring(x, y, performance.now())
    }
    parent.addEventListener(POND_RING_EVENT, onAsked)
    window.addEventListener('scroll', forget, { passive: true })

    const onLost = (event: Event) => {
      event.preventDefault()
      sleep()
      canvas.remove()
    }
    canvas.addEventListener('webglcontextlost', onLost)

    return () => {
      sleep()
      onScreenWatcher.disconnect()
      sized.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      clearTimeout(restTimer)
      parent.removeEventListener('pointermove', onMove)
      parent.removeEventListener('pointerleave', onLeave)
      parent.removeEventListener('pointerdown', onDown)
      parent.removeEventListener(POND_RING_EVENT, onAsked)
      window.removeEventListener('scroll', forget)
      canvas.removeEventListener('webglcontextlost', onLost)
    }
  }, [])

  return <canvas ref={ref} className={styles.water} aria-hidden="true" />
}
