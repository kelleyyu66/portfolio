import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import useInView from '../../hooks/useInView'
import deceptionPass from '../../assets/rtj/v2/polaroid-deception-pass.webp'
import diabloLake from '../../assets/rtj/v2/polaroid-diablo-lake.webp'
import postering from '../../assets/rtj/v2/polaroid-postering.webp'
import styles from './Polaroids.module.css'

/*
 * Figma 900:4289. Three instant photos from the research road trips. Each one
 * is snapped (a flash) and drops onto the page, one quickly after another
 * like a roll being shot.
 *
 * Coordinates are the 828×436 Figma frame: the centre of each print, its size,
 * the photo window inside it and where the caption is written.
 */
type Print = {
  src: string
  alt: string
  caption: string
  cx: number
  cy: number
  w: number
  h: number
  rotate: number
  photo: { x: number; y: number; w: number; h: number; focus: string }
  captionAt: { x: number; y: number; w: number }
  /** the order it is shot in, which is not the order it is stacked in */
  shot: number
  z: number
  /** the print the fun finding is tucked behind */
  tidbit?: boolean
}

const prints: Print[] = [
  {
    src: deceptionPass,
    alt: 'Five friends posing at sunset in front of the water at Deception Pass',
    caption: 'Road Trip #1 – Deception Pass, WA',
    cx: 128.6, cy: 200.2, w: 289.4, h: 295.3, rotate: -7.42,
    photo: { x: 13.5, y: 12.9, w: 261.5, h: 215, focus: '50% 50%' },
    captionAt: { x: 14.3, y: 257.7, w: 253 },
    shot: 0,
    z: 1,
  },
  {
    src: diabloLake,
    alt: 'The team with their arms around each other above the turquoise water of Diablo Lake',
    caption: 'Road Trip #2 – Diablo lake, WA',
    cx: 411.8, cy: 219.7, w: 273.3, h: 333.7, rotate: 0.76,
    photo: { x: 15, y: 14.6, w: 242.1, h: 243.5, focus: '50% 92%' },
    captionAt: { x: 21.1, y: 293.5, w: 236 },
    shot: 1,
    z: 3,
  },
  {
    src: postering,
    alt: 'Two teammates taping a recruitment poster to a pole on the UW campus',
    caption: 'Postering around UW campus',
    cx: 680.4, cy: 209.9, w: 249, h: 304.1, rotate: 6.27,
    photo: { x: 13.7, y: 13.3, w: 220.7, h: 221.9, focus: '50% 50%' },
    captionAt: { x: 17.4, y: 265.5, w: 213 },
    shot: 2,
    z: 2,
    tidbit: true,
  },
]

/*
 * The postering print carries a small sticker, "fun fact!", that says there is
 * more to it. Pointing at the print (or the sticker), focusing it, or tapping
 * it opens the fun finding beside it, on the same grey the prototypes sit on.
 */
export default function Polaroids({ funFinding }: { funFinding?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, threshold: 0.35 })
  const [open, setOpen] = useState(false)
  const closeTimer = useRef(0)
  const popupId = useId()

  // a short grace period, so the pointer can cross from the print to the note
  const show = () => {
    window.clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hide = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(false), 160)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const tidbit = funFinding ? prints.find((p) => p.tidbit) : undefined

  return (
    <div className={styles.stage}>
      <div ref={ref} className={styles.table} data-on={inView}>
        {prints.map((p) => (
          <figure
            key={p.caption}
            className={styles.print}
            style={
              {
                '--cx': p.cx,
                '--cy': p.cy,
                '--w': p.w,
                '--h': p.h,
                '--r': `${p.rotate}deg`,
                '--delay': `${p.shot * 0.3}s`,
                zIndex: p.z,
              } as CSSProperties
            }
          >
            <span className={styles.texture} aria-hidden="true" />
            <span
              className={styles.lattice}
              style={{ '--ly': p.captionAt.y - 16 } as CSSProperties}
              aria-hidden="true"
            />
            <span
              className={styles.window}
              style={
                {
                  '--px': p.photo.x,
                  '--py': p.photo.y,
                  '--pw': p.photo.w,
                  '--ph': p.photo.h,
                } as CSSProperties
              }
            >
              <img
                className={styles.photo}
                src={p.src}
                alt={p.alt}
                loading="lazy"
                style={{ objectPosition: p.photo.focus }}
              />
            </span>
            <figcaption
              className={styles.caption}
              style={
                {
                  '--tx': p.captionAt.x,
                  '--ty': p.captionAt.y,
                  '--tw': p.captionAt.w,
                } as CSSProperties
              }
            >
              {p.caption}
            </figcaption>
            <span className={styles.flash} aria-hidden="true" />
          </figure>
        ))}

        {tidbit && (
          <>
            {/* the print itself is the trigger: a button laid over it, with the sticker on its corner */}
            <button
              type="button"
              className={styles.trigger}
              style={
                {
                  '--cx': tidbit.cx,
                  '--cy': tidbit.cy,
                  '--w': tidbit.w,
                  '--h': tidbit.h,
                  '--r': `${tidbit.rotate}deg`,
                } as CSSProperties
              }
              aria-expanded={open}
              aria-controls={popupId}
              onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
              onPointerLeave={(e) => e.pointerType === 'mouse' && hide()}
              onFocus={show}
              onBlur={hide}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="visually-hidden">Fun finding from postering around campus</span>
              <span className={styles.sticker} aria-hidden="true">
                fun fact!
              </span>
            </button>

            <div
              id={popupId}
              className={styles.note}
              data-open={open}
              role="note"
              onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
              onPointerLeave={(e) => e.pointerType === 'mouse' && hide()}
            >
              {funFinding}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
