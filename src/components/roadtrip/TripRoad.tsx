import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import Car from './Car'
import styles from './TripRoad.module.css'

const STOPS = ['Pre-Trip', 'During-Trip', 'Post-Trip']

/*
 * Figma 892:4055. The road from pre-trip to post-trip, held at the top of the
 * window for the whole of the final designs, with the car driving along it as
 * you read. Its children carry `data-stop="0" | "1" | "2"` on the element each
 * leg begins at: the car leaves stop 1 as the pre-trip part scrolls under the
 * bar, reaches stop 2 as the during-trip part arrives, and stop 3 with the
 * post-trip part. The bar lets go when the section ends.
 */
export default function TripRoad({ head, children }: { head?: ReactNode; children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const [moving, setMoving] = useState(false)
  // the stop the car is parked on, if any: its node hides under the car
  const [at, setAt] = useState<number | null>(0)

  useEffect(() => {
    let frame = 0
    let idle = 0
    let last = -1

    const measure = () => {
      frame = 0
      const root = section.current
      const strip = bar.current
      if (!root || !strip) return

      const stops = Array.from(root.querySelectorAll<HTMLElement>('[data-stop]'))
        .sort((a, b) => Number(a.dataset.stop) - Number(b.dataset.stop))
        .map((el) => el.getBoundingClientRect().top)
      if (stops.length < 3) return

      // the reading line: just under the bar, where the content appears from
      const line = strip.getBoundingClientRect().bottom + 24
      const [a, b, c] = stops
      let pos: number
      if (line < b) pos = Math.max(0, (line - a) / (b - a))
      else if (line < c) pos = 1 + (line - b) / (c - b)
      else pos = 2

      strip.style.setProperty('--pos', (pos / 2).toFixed(4))
      setCurrent(line >= c ? 2 : line >= b ? 1 : 0)
      const nearest = Math.round(pos)
      setAt(Math.abs(pos - nearest) < 0.09 ? nearest : null)

      // the car bobs while it is driving, and settles when the reading stops
      if (Math.abs(pos - last) > 0.0005 && last >= 0 && pos > 0 && pos < 2) {
        setMoving(true)
        window.clearTimeout(idle)
        idle = window.setTimeout(() => setMoving(false), 180)
      }
      last = pos
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const resize = new ResizeObserver(onScroll)
    resize.observe(document.body)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(idle)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      resize.disconnect()
    }
  }, [])

  return (
    <div ref={section} className={styles.journey}>
      {/* the section's title sits above the road and scrolls away; the road stays */}
      {head}
      <div ref={bar} className={styles.bar} data-moving={moving} data-started={at !== 0}>
        <nav className={styles.road} aria-label="Trip stages">
          <ol className={styles.stops}>
            {STOPS.map((stop, i) => (
              <li
                key={stop}
                className={styles.stop}
                data-state={i < current ? 'past' : i === current ? 'here' : 'ahead'}
                data-parked={at === i}
                aria-current={i === current ? 'step' : undefined}
              >
                <span className={styles.node} aria-hidden="true">
                  {i + 1}
                </span>
                <span className={styles.label}>{stop}</span>
              </li>
            ))}
          </ol>
          <span className={styles.track} aria-hidden="true">
            <span className={styles.travelled} />
          </span>
          <Car className={styles.car} />
        </nav>
      </div>
      {children}
    </div>
  )
}
