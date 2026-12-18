import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { prefersReducedMotion } from '../../hooks/useInView'
import styles from './Screens.module.css'

/*
 * A screen recording that only fetches and plays while it is on screen: the
 * recordings are the heaviest things on the page. With reduced motion it waits
 * for the reader to press play.
 *
 * With playOnHover it holds still on its poster instead, and plays only while
 * the pointer is over the box around it (a tap toggles it on a touch screen),
 * rewinding when the pointer leaves.
 */
export function ScreenVideo({
  src,
  poster,
  label,
  className = '',
  playOnHover = false,
}: {
  src: string
  poster: string
  label: string
  className?: string
  playOnHover?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.preload = 'metadata'
      el.controls = true
      return
    }
    if (playOnHover) {
      const box = el.parentElement ?? el
      const play = () => void el.play().catch(() => {})
      const stop = () => {
        el.pause()
        el.currentTime = 0
      }
      const onEnter = (event: PointerEvent) => {
        if (event.pointerType === 'mouse') play()
      }
      const onLeave = (event: PointerEvent) => {
        if (event.pointerType === 'mouse') stop()
      }
      const onTap = (event: PointerEvent) => {
        if (event.pointerType === 'mouse') return
        if (el.paused) play()
        else stop()
      }
      box.addEventListener('pointerenter', onEnter)
      box.addEventListener('pointerleave', onLeave)
      box.addEventListener('pointerup', onTap)
      return () => {
        box.removeEventListener('pointerenter', onEnter)
        box.removeEventListener('pointerleave', onLeave)
        box.removeEventListener('pointerup', onTap)
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => void (el.controls = true))
        else el.pause()
      },
      { rootMargin: '120px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [playOnHover])

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      width={520}
      height={1130}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  )
}

/*
 * Figma 887:3658: the iPhone the hero screens sit in, drawn in CSS. It holds
 * a still (src) or, given children, whatever screen is passed in.
 */

export function Phone({ src, alt, children }: { src?: string; alt?: string; children?: ReactNode }) {
  return (
    <div className={styles.phone}>
      {children ?? <img className={styles.screen} src={src} alt={alt} width={520} height={1130} />}
      <span className={styles.island} aria-hidden="true" />
    </div>
  )
}

/* a recording playing in the phone, for the hero */
export function PhoneVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  return (
    <Phone>
      <ScreenVideo className={styles.screen} src={src} poster={poster} label={label} />
    </Phone>
  )
}

/* Figma 912:4948: a recording, in the hero's phone, on the panel the final designs share */
export function VideoPanel({ src, poster, label }: { src: string; poster: string; label: string }) {
  return (
    <div className={styles.panel}>
      <Phone>
        <ScreenVideo className={styles.screen} src={src} poster={poster} label={label} />
      </Phone>
    </div>
  )
}
