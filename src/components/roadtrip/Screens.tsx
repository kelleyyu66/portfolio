import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { prefersReducedMotion } from '../../hooks/useInView'
import styles from './Screens.module.css'

/*
 * A screen recording that only fetches and plays while it is on screen: the
 * recordings are the heaviest things on the page. With reduced motion it waits
 * for the reader to press play.
 */
export function ScreenVideo({
  src,
  poster,
  label,
  className = '',
}: {
  src: string
  poster: string
  label: string
  className?: string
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
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => void (el.controls = true))
        else el.pause()
      },
      { rootMargin: '120px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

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
