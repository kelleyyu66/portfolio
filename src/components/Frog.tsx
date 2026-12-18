import { useEffect, useRef, useState } from 'react'
import frogOpen from '../assets/frog/frog.png'
import frogBlink from '../assets/frog/frog-blink.png'
import pad from '../assets/frog/pad.png'
import styles from './Frog.module.css'

type Props = {
  className?: string
  /** told when the pointer arrives and leaves, so the page can answer */
  onHoverChange?: (hovering: boolean) => void
  /** what makes it hop: the pointer arriving (the old pond), a click (the footer), or nothing; it always blinks */
  hopOn?: 'hover' | 'click' | 'never'
  /** told each time it is clicked */
  onPoke?: () => void
}

const BLINK_MS = 140
/** the whole hop, crouch to settle; it matches the CSS */
const HOP_MS = 900
/** when the frog lands back on its pad, and the water answers with a ring */
const LANDING_MS = 630
/** where the ring starts: the middle of the lily pad, as a share of the art */
const PAD_CENTRE = { x: 0.5, y: 0.72 }

/** the event the pond listens for to draw a ring; WaterSurface uses the same name */
const POND_RING_EVENT = 'pond-ring'

const random = (min: number, max: number) => min + Math.random() * (max - min)

/*
 * Frog on its lily pad: blinks every few seconds (sometimes twice) and always
 * blinks on hover. On hover it also hops: crouches, springs up off the pad and
 * lands back on it, the pad dipping under the landing and a ring spreading
 * across the water from it.
 *
 * The frog and the pad are separately painted layers, so the frog can leave
 * the pad behind and the pad underneath is whole.
 */
export default function Frog({ className = '', onHoverChange, hopOn = 'hover', onPoke }: Props) {
  const [blinking, setBlinking] = useState(false)
  const [hopping, setHopping] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const blink = (times = 1) => {
    setBlinking(true)
    later(() => {
      setBlinking(false)
      if (times > 1) later(() => blink(times - 1), 120)
    }, BLINK_MS)
  }

  /* a ring on the water under the pad, drawn by the pond's surface */
  const ripple = () => {
    const el = root.current
    if (!el) return
    const box = el.getBoundingClientRect()
    el.dispatchEvent(
      new CustomEvent(POND_RING_EVENT, {
        bubbles: true,
        detail: { x: box.left + box.width * PAD_CENTRE.x, y: box.top + box.height * PAD_CENTRE.y },
      }),
    )
  }

  const hop = () => {
    if (hopping || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setHopping(true)
    later(ripple, LANDING_MS)
    later(() => setHopping(false), HOP_MS)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const scheduleIdleBlink = () => {
      later(() => {
        blink(Math.random() < 0.25 ? 2 : 1)
        scheduleIdleBlink()
      }, random(3500, 7500))
    }
    scheduleIdleBlink()

    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  return (
    <div
      ref={root}
      className={`${styles.frog} ${blinking ? styles.blinking : ''} ${className}`}
      data-hop={hopping || undefined}
      onPointerEnter={() => {
        blink()
        if (hopOn === 'hover') hop()
        onHoverChange?.(true)
      }}
      onClick={() => {
        if (hopOn === 'click') hop()
        onPoke?.()
      }}
      onPointerLeave={() => onHoverChange?.(false)}
    >
      <img className={styles.pad} src={pad} alt="" />
      <span className={styles.shadow} aria-hidden="true" />
      {/* its own layer, so the hop doesn't fight the drift the page gives the frog */}
      <div className={styles.body}>
        <img className={styles.open} src={frogOpen} alt="" />
        <img className={styles.closed} src={frogBlink} alt="" />
      </div>
    </div>
  )
}
