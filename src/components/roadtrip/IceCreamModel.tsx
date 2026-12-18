import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import useInView, { prefersReducedMotion } from '../../hooks/useInView'
import useScrollProgress from '../../hooks/useScrollProgress'
import cone from '../../assets/rtj/v2/model-cone.webp'
import scoop from '../../assets/rtj/v2/model-scoop.webp'
import sprinkles from '../../assets/rtj/v2/model-sprinkles.webp'
import styles from './IceCreamModel.module.css'

/*
 * Figma 875:3395. The Ice Cream Model of Road Trip Magic, built up the way the
 * final designs were in the first version of this study: the card pins while
 * you scroll with the cone and its definition already in place, then the
 * scoop lands on it, then the sprinkles, each moving with the scroll. It lets go once the whole cone is assembled.
 *
 * Coordinates are the 701×460 drawing in the file: each piece's box, where its
 * leader line runs, and where its definition sits.
 */
type Layer = {
  key: 'cone' | 'scoop' | 'sprinkles'
  src: string
  box: { x: number; y: number; w: number; h: number }
  line: { x1: number; x2: number; y: number }
  label: { y: number; name: string; title: string; body: string }
}

// listed in the order they arrive
const layers: Layer[] = [
  {
    key: 'cone',
    src: cone,
    box: { x: 30, y: 180.5, w: 185, h: 276.5 },
    line: { x1: 214.5, x2: 350.5, y: 305 },
    label: {
      y: 294,
      name: 'Cone:',
      title: 'Support and Alignment',
      body: 'Inclusive decision making, seamless coordination, driver support',
    },
  },
  {
    key: 'scoop',
    src: scoop,
    box: { x: 9.7, y: 58, w: 222.5, h: 195.5 },
    line: { x1: 259.9, x2: 350.9, y: 209 },
    label: {
      y: 192,
      name: 'Ice Cream:',
      title: 'Human Connection',
      body: 'Conversation, bonding, shared experiences',
    },
  },
  {
    key: 'sprinkles',
    src: sprinkles,
    box: { x: 17, y: 52, w: 207, h: 98 },
    line: { x1: 230.9, x2: 350.9, y: 103 },
    label: {
      y: 90,
      name: 'Sprinkles:',
      title: 'Spontaneous Discovery',
      body: 'Unexpected detours and memorable moments',
    },
  },
]

// the stretch of the pinned scroll (0 to 1) over which each layer comes in.
// The cone is there from the start, so the card never opens on an empty
// page; the scoop and the sprinkles each get a stretch of their own, with a
// pause between. Pinned, the pieces follow the scroll itself rather than
// playing on a timer, so however fast you scroll you watch each one land.
const WINDOWS: [number, number][] = [
  [-1, 0],
  [0.12, 0.4],
  [0.52, 0.8],
]

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const easeOut = (n: number) => 1 - Math.pow(1 - n, 3)

// the track is the scroll the card stays pinned for; progress runs over it
const measure = (rect: DOMRect, vh: number) => -rect.top / Math.max(1, rect.height - vh)

function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export default function IceCreamModel() {
  const track = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  // pinning needs the room to hold the whole card in the window
  const pinned = useMedia('(min-width: 720px) and (min-height: 640px)') && !prefersReducedMotion()
  const [scrolled, setScrolled] = useState(0)
  const seen = useInView(card, { once: true, threshold: 0.4 })

  useScrollProgress(track, measure, (p) => {
    const el = card.current
    WINDOWS.forEach(([from, to], i) => {
      const t = clamp01((p - from) / (to - from))
      // the piece lands over the first two thirds, then the line draws out
      // and the definition slides in behind it
      el?.style.setProperty(`--pp${i}`, easeOut(clamp01(t / 0.65)).toFixed(4))
      el?.style.setProperty(`--rp${i}`, clamp01((t - 0.45) / 0.3).toFixed(4))
      el?.style.setProperty(`--lp${i}`, easeOut(clamp01((t - 0.55) / 0.45)).toFixed(4))
    })
    setScrolled(WINDOWS.filter(([, to]) => p >= to).length)
  })

  // pinned, the scroll sets the pace; otherwise all three arrive in turn on sight
  const stage = prefersReducedMotion() ? 3 : pinned ? Math.max(1, scrolled) : seen ? 3 : 1

  return (
    <div ref={track} className={styles.track} data-pinned={pinned}>
      <div className={styles.pin}>
        <figure ref={card} className={styles.card} data-stage={stage}>
          <figcaption className={styles.title}>The Ice Cream Model of Road Trip Magic</figcaption>

          <div className={styles.stage}>
            <div className={styles.drawing}>
              {layers.map((layer, i) => (
                <div
                  key={layer.key}
                  className={`${styles.layer} ${styles[layer.key]}`}
                  data-on={stage > i}
                  style={
                    {
                      '--seq': i,
                      '--pp': `var(--pp${i}, ${i === 0 ? 1 : 0})`,
                      '--rp': `var(--rp${i}, ${i === 0 ? 1 : 0})`,
                      '--lp': `var(--lp${i}, ${i === 0 ? 1 : 0})`,
                    } as CSSProperties
                  }
                >
                  <img
                    className={styles.piece}
                    src={layer.src}
                    alt=""
                    style={
                      {
                        '--x': layer.box.x,
                        '--y': layer.box.y,
                        '--w': layer.box.w,
                        '--h': layer.box.h,
                      } as CSSProperties
                    }
                  />
                  <span
                    className={styles.rule}
                    style={
                      {
                        '--x': layer.line.x1,
                        '--y': layer.line.y,
                        '--w': layer.line.x2 - layer.line.x1,
                      } as CSSProperties
                    }
                  />
                  <div className={styles.label} style={{ '--y': layer.label.y } as CSSProperties}>
                    <p className={styles.labelTitle}>
                      <span className={styles.labelName}>{layer.label.name}</span> {layer.label.title}
                    </p>
                    <p className={styles.labelBody}>{layer.label.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className={styles.caption}>
            This became our design compass, ensuring that spontaneous discovery never came at the expense of group
            alignment or safety.
          </p>
        </figure>
      </div>
    </div>
  )
}
