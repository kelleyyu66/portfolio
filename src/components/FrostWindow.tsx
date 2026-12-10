import { useCallback, useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import photo from '../assets/home/nature-2.webp'
import styles from './FrostWindow.module.css'

/*
 * A window on a cold morning. The view (green hills, wildflowers, big clouds)
 * sits behind frosted glass; drag across it, like a hand across a fogged pane,
 * and the glass clears where you wiped. A few seconds later the condensation
 * creeps back.
 *
 * How it is drawn: the frosted glass is plain CSS (the photo blurred, with a
 * pale wash and a little grain over it). Above it, a canvas holds the sharp
 * photo, but only shows it through a mask of the strokes you have made. Each
 * stroke is a run of soft dabs, and each dab remembers when it was made, so
 * the mask can be redrawn every frame with older dabs fading out: a wipe holds
 * for a moment, then fogs over from its oldest end first.
 */

/** how long a wiped patch stays clear before it starts to fog over */
const HOLD_MS = 2200
/** how long it takes to fog back over */
const FADE_MS = 2400
/** the brush, as a share of the window's width */
const BRUSH = 0.1
const MAX_DABS = 5000

type Dab = { x: number; y: number; t: number }

export default function FrostWindow() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const mask = useRef<HTMLCanvasElement | null>(null)
  const brush = useRef<HTMLCanvasElement | null>(null)
  const image = useRef<HTMLImageElement | null>(null)
  const dabs = useRef<Dab[]>([])
  const last = useRef<{ x: number; y: number; t: number } | null>(null)
  const size = useRef({ w: 0, h: 0, dpr: 1 })
  const frame = useRef(0)

  // one frame: rebuild the mask from the living dabs, then show the sharp photo through it
  const draw = useCallback(() => {
    frame.current = 0
    const el = canvas.current
    const m = mask.current
    const b = brush.current
    const img = image.current
    if (!el || !m || !b || !img?.complete) return
    const ctx = el.getContext('2d')
    const mctx = m.getContext('2d')
    if (!ctx || !mctx) return

    const { w, h, dpr } = size.current
    const now = performance.now()
    const life = HOLD_MS + FADE_MS
    const living = dabs.current.filter((d) => now - d.t < life)
    dabs.current = living

    mctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    mctx.clearRect(0, 0, w, h)
    const r = w * BRUSH
    for (const d of living) {
      const age = now - d.t
      mctx.globalAlpha = age < HOLD_MS ? 1 : 1 - (age - HOLD_MS) / FADE_MS
      mctx.drawImage(b, d.x - r, d.y - r, r * 2, r * 2)
    }
    mctx.globalAlpha = 1

    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, el.width, el.height)
    if (living.length) {
      // the photo laid out the way object-fit: cover lays out the frosted copy
      const scale = Math.max(el.width / img.naturalWidth, el.height / img.naturalHeight)
      const dw = img.naturalWidth * scale
      const dh = img.naturalHeight * scale
      ctx.drawImage(img, (el.width - dw) / 2, (el.height - dh) / 2, dw, dh)
      ctx.globalCompositeOperation = 'destination-in'
      ctx.drawImage(m, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
      frame.current = requestAnimationFrame(draw)
    }
  }, [])

  const wake = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(draw)
  }, [draw])

  /** add a stroke from the last point to this one, as dabs close enough to read as one swipe */
  const stroke = useCallback(
    (x: number, y: number) => {
      const now = performance.now()
      const spacing = Math.max(2, size.current.w * BRUSH * 0.22)
      const prev = last.current
      const list = dabs.current
      if (prev && now - prev.t < 160) {
        const dist = Math.hypot(x - prev.x, y - prev.y)
        const steps = Math.min(80, Math.floor(dist / spacing))
        for (let i = 1; i <= steps; i++) {
          const k = i / steps
          list.push({ x: prev.x + (x - prev.x) * k, y: prev.y + (y - prev.y) * k, t: now })
        }
      }
      list.push({ x, y, t: now })
      if (list.length > MAX_DABS) list.splice(0, list.length - MAX_DABS)
      last.current = { x, y, t: now }
      wake()
    },
    [wake],
  )

  // the canvases, the brush and the photo, kept matched to the window's size
  useEffect(() => {
    const el = canvas.current
    const box = root.current
    if (!el || !box) return

    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 128
    const sctx = sprite.getContext('2d')!
    const g = sctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    // a soft-edged dab: the wipe fades into the frost rather than stopping at a line
    g.addColorStop(0, 'rgba(0,0,0,1)')
    g.addColorStop(0.35, 'rgba(0,0,0,0.85)')
    g.addColorStop(0.7, 'rgba(0,0,0,0.35)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    sctx.fillStyle = g
    sctx.fillRect(0, 0, 128, 128)
    brush.current = sprite
    mask.current = document.createElement('canvas')

    const img = new Image()
    img.src = photo
    img.onload = wake
    image.current = img

    const fit = () => {
      const rect = box.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size.current = { w: rect.width, h: rect.height, dpr }
      for (const c of [el, mask.current!]) {
        c.width = Math.round(rect.width * dpr)
        c.height = Math.round(rect.height * dpr)
      }
      wake()
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame.current)
      frame.current = 0
    }
  }, [wake])

  // one slow swipe across the glass on arrival, so it is clear the glass can be wiped
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const start = window.setTimeout(() => {
      const t0 = performance.now()
      const run = (now: number) => {
        const k = Math.min(1, (now - t0) / 1100)
        const ease = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2
        const { w, h } = size.current
        stroke(w * (0.22 + 0.56 * ease), h * (0.56 - 0.1 * Math.sin(ease * Math.PI)))
        if (k < 1) raf = requestAnimationFrame(run)
        else last.current = null
      }
      raf = requestAnimationFrame(run)
    }, 900)
    return () => {
      window.clearTimeout(start)
      cancelAnimationFrame(raf)
    }
  }, [stroke])

  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    stroke(event.clientX - rect.left, event.clientY - rect.top)
  }

  return (
    <figure className={styles.wrap}>
      <div
        ref={root}
        className={styles.window}
        onPointerMove={onMove}
        onPointerLeave={() => (last.current = null)}
        role="img"
        aria-label="Rolling green hills under big white clouds, with red and white wildflowers in front, seen through a fogged window"
      >
        <img className={styles.frosted} src={photo} alt="" draggable={false} />
        <span className={styles.frost} aria-hidden="true" />
        <canvas ref={canvas} className={styles.clear} aria-hidden="true" />
      </div>
      <figcaption className={styles.hint}>drag across the glass to wipe it clear</figcaption>
    </figure>
  )
}
