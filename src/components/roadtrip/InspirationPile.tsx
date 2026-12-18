import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import useScrollProgress from '../../hooks/useScrollProgress'
import savedList from '../../assets/rtj/v2/pile-saved-list.webp'
import avatar from '../../assets/rtj/v2/pile-avatar.webp'
import reels from '../../assets/rtj/v2/pile-reels.webp'
import doc from '../../assets/rtj/v2/pile-doc.webp'
import styles from './InspirationPile.module.css'

/*
 * Figma 912:4941. Where pre-trip inspiration lives: a saved list in Maps, a
 * group chat, a Reel and a Google Doc. They sit as one loose heap in the
 * middle until the pile is well up the window, then flick out to where the
 * file lays them in one quick fan. Scrolled back below, they heap up again.
 *
 * Coordinates are the 702×531 Figma frame: each piece's centre and unrotated
 * size, where it ends up turned, and how it sits in the heap before that.
 */
type Piece = {
  key: string
  cx: number
  cy: number
  w: number
  h: number
  rotate: number
  /** in the heap: nudged off the shared centre, and turned */
  heap: { dx: number; dy: number; rotate: number }
}

const CENTER = { x: 351, y: 262 }

const pieces: Record<string, Piece> = {
  maps: { key: 'maps', cx: 205.7, cy: 189.7, w: 243.1, h: 330.1, rotate: -4.08, heap: { dx: -34, dy: -12, rotate: -11 } },
  chat: { key: 'chat', cx: 173, cy: 417.6, w: 343.4, h: 82, rotate: 2.01, heap: { dx: -18, dy: 70, rotate: 7 } },
  reels: { key: 'reels', cx: 494.3, cy: 166, w: 298.2, h: 294.3, rotate: 7.82, heap: { dx: 26, dy: -24, rotate: 14 } },
  doc: { key: 'doc', cx: 517.3, cy: 412.8, w: 353.3, h: 208.2, rotate: -4.84, heap: { dx: 14, dy: 46, rotate: -2 } },
}

function place(p: Piece, order: number): CSSProperties {
  return {
    '--order': order,
    '--cx': p.cx,
    '--cy': p.cy,
    '--w': p.w,
    '--h': p.h,
    '--r1': `${p.rotate}deg`,
    '--r0': `${p.heap.rotate}deg`,
    // how far the piece is pulled in from its resting place to sit in the heap
    '--hx': CENTER.x + p.heap.dx - p.cx,
    '--hy': CENTER.y + p.heap.dy - p.cy,
  } as CSSProperties
}

// where the pile's top sits, as a fraction of the window's height
const measure = (rect: DOMRect, vh: number) => rect.top / vh

// fans out once its top is past 40% of the window; heaps up again only once
// it has dropped back near the bottom, so it never flickers between the two
const FAN_AT = 0.4
const HEAP_AT = 0.85

export default function InspirationPile() {
  const ref = useRef<HTMLDivElement>(null)
  const [fanned, setFanned] = useState(false)

  useScrollProgress(ref, measure, (top) => {
    if (top <= FAN_AT) setFanned(true)
    else if (top >= HEAP_AT) setFanned(false)
  })

  return (
    <div className={styles.stage}>
      <div
        ref={ref}
        className={styles.pile}
        data-fanned={fanned}
        role="img"
        aria-label="Inspiration scattered across apps: a saved list of places in Google Maps, a group chat asking “wait... what’s the plan again?”, an Instagram Reel of a 2-day North Cascades itinerary, and a Google Doc of the trip itinerary"
      >
        <div className={`${styles.piece} ${styles.card}`} style={place(pieces.maps, 1)}>
          <img src={savedList} alt="" loading="lazy" />
        </div>

        {/* the chat, set as type rather than a screenshot, so it reads crisply at any size */}
        <div className={`${styles.piece} ${styles.chat}`} style={place(pieces.chat, 3)}>
          <img className={styles.avatar} src={avatar} alt="" loading="lazy" />
          <span className={styles.sender}>Type B Friend</span>
          <span className={styles.bubble}>wait... what’s the plan again?</span>
        </div>

        <div className={`${styles.piece} ${styles.reel}`} style={place(pieces.reels, 0)}>
          <img src={reels} alt="" loading="lazy" />
        </div>

        <div className={`${styles.piece} ${styles.card}`} style={place(pieces.doc, 2)}>
          <img src={doc} alt="" loading="lazy" />
        </div>
      </div>
    </div>
  )
}
