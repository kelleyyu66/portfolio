import { useEffect, useRef, useState } from 'react'
import styles from './Untangle.module.css'

/*
 * The hero figure of the second landing page: one line threaded through 63
 * points. It arrives as a scribble and sorts itself into a tidy grid — the
 * complicated made simple — and the points that sit inside a heart shape are
 * the accent colour, so the order it settles into has some care hidden in it.
 *
 * It arrives tangled. Clicking the figure (or the grey line above it) sorts it
 * out, and clicking again tangles it back up. The line under it only shows
 * while the figure is pointed at. Points shy away from
 * the pointer and spring back. Positions are animated outside React: one
 * requestAnimationFrame loop writes straight to the SVG.
 */

const COLS = 9
const ROWS = 7
const W = 400
const H = 320
const PAD_X = 52
const PAD_Y = 44

// 1 marks a point of the heart
const HEART = [
  '011000110',
  '111101111',
  '111111111',
  '011111110',
  '001111100',
  '000111000',
  '000010000',
]

type Node = {
  x: number
  y: number
  vx: number
  vy: number
  gx: number
  gy: number
  tx: number
  ty: number
  delay: number
  heart: boolean
}

// a small seeded random, so the first scribble is the same every visit
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function build(): Node[] {
  const nodes: Node[] = []
  const stepX = (W - PAD_X * 2) / (COLS - 1)
  const stepY = (H - PAD_Y * 2) / (ROWS - 1)
  // the line runs along each row and back again, so the order is one path
  for (let r = 0; r < ROWS; r++) {
    for (let i = 0; i < COLS; i++) {
      const c = r % 2 === 0 ? i : COLS - 1 - i
      const gx = PAD_X + c * stepX
      const gy = PAD_Y + r * stepY
      nodes.push({ x: gx, y: gy, vx: 0, vy: 0, gx, gy, tx: gx, ty: gy, delay: 0, heart: HEART[r][c] === '1' })
    }
  }
  return nodes
}

function scatter(nodes: Node[], rand: () => number) {
  nodes.forEach((n) => {
    n.tx = 30 + rand() * (W - 60)
    n.ty = 24 + rand() * (H - 48)
  })
}

export default function Untangle() {
  const svg = useRef<SVGSVGElement>(null)
  const line = useRef<SVGPolylineElement>(null)
  const dots = useRef<(SVGCircleElement | null)[]>([])
  const nodes = useRef<Node[]>(build())
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const settledAt = useRef(0)
  const [ordered, setOrdered] = useState(false)
  const orderedRef = useRef(false)
  const rand = useRef(seeded(7))

  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // start as a scribble, and stay one until the reader sorts it out
  useEffect(() => {
    const ns = nodes.current
    if (reduced) {
      setOrdered(true)
      orderedRef.current = true
      return
    }
    scatter(ns, rand.current)
    ns.forEach((n) => {
      n.x = n.tx
      n.y = n.ty
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function order() {
    const now = performance.now()
    const cx = W / 2
    const cy = H / 2
    nodes.current.forEach((n) => {
      n.tx = n.gx
      n.ty = n.gy
      // the middle finds its place first, and the order ripples outward
      n.delay = now + Math.hypot(n.gx - cx, n.gy - cy) * 2.2
    })
    settledAt.current = now
    orderedRef.current = true
    setOrdered(true)
  }

  function tangle() {
    const now = performance.now()
    scatter(nodes.current, rand.current)
    nodes.current.forEach((n, i) => {
      n.delay = now + (i % 9) * 12
    })
    orderedRef.current = false
    setOrdered(false)
  }

  const toggle = () => {
    if (reduced) return
    if (orderedRef.current) tangle()
    else order()
  }

  useEffect(() => {
    if (reduced) return
    let frame = 0
    const tick = (now: number) => {
      const ns = nodes.current
      const p = pointer.current
      let points = ''
      for (let i = 0; i < ns.length; i++) {
        const n = ns[i]
        if (now >= n.delay) {
          let ax = (n.tx - n.x) * 0.06
          let ay = (n.ty - n.y) * 0.06
          // points lean away from the pointer, and spring back when it leaves
          if (p) {
            const dx = n.x - p.x
            const dy = n.y - p.y
            const d2 = dx * dx + dy * dy
            if (d2 < 2600) {
              const f = (1 - d2 / 2600) * 2.4
              const d = Math.sqrt(d2) || 1
              ax += (dx / d) * f
              ay += (dy / d) * f
            }
          }
          n.vx = (n.vx + ax) * 0.8
          n.vy = (n.vy + ay) * 0.8
          n.x += n.vx
          n.y += n.vy
        }
        const dot = dots.current[i]
        if (dot) {
          dot.setAttribute('cx', n.x.toFixed(1))
          dot.setAttribute('cy', n.y.toFixed(1))
        }
        points += `${n.x.toFixed(1)},${n.y.toFixed(1)} `
      }
      line.current?.setAttribute('points', points)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduced])

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = svg.current?.getBoundingClientRect()
    if (!box) return
    pointer.current = {
      x: ((e.clientX - box.left) / box.width) * W,
      y: ((e.clientY - box.top) / box.height) * H,
    }
  }

  const initial = nodes.current.map((n) => `${n.x},${n.y}`).join(' ')

  return (
    <figure className={styles.wrap} data-ordered={ordered || undefined}>
      <svg
        ref={svg}
        className={styles.svg}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="A tangled line of dots that sorts itself into a neat grid, with a heart picked out in orange"
        onPointerMove={onMove}
        onPointerLeave={() => (pointer.current = null)}
        onClick={toggle}
      >
        <polyline ref={line} className={styles.line} points={initial} />
        {nodes.current.map((n, i) => (
          <circle
            key={i}
            ref={(el) => {
              dots.current[i] = el
            }}
            className={n.heart ? styles.heart : styles.dot}
            cx={n.x}
            cy={n.y}
            r={n.heart ? 5.5 : 3.5}
          />
        ))}
      </svg>
      {/* a quiet grey line under the figure, shown while it is pointed at; still a
          button underneath, for keyboards and screen readers */}
      {!reduced && (
        <button type="button" className={styles.hint} onClick={toggle}>
          {ordered ? 'click to tangle' : 'click to untangle'}
        </button>
      )}
    </figure>
  )
}
