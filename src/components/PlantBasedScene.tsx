import { useEffect, useRef } from 'react'
import backdrop from '../assets/plant-based/backdrop.webp'
import iphoneFrame from '../assets/plant-based/iphone-frame.webp'
import defaultRecording from '../assets/plant-based/recording.mp4'
import defaultPoster from '../assets/plant-based/recording-poster.webp'
import styles from './PlantBasedScene.module.css'

/*
 * The challenge's artwork: the prototype running inside a phone, stood on the
 * green wash. It fills whatever box it is given, so the home card and the case
 * study's hero can both use it at their own size.
 *
 * The recording runs while it is on screen and holds still when it isn't, the
 * way every other loop on the site does.
 */
/*
 * The home card plays the short loop; the case study passes its own, longer
 * walkthrough of the app in through `recording` and `poster`.
 */
export default function PlantBasedScene({
  className = '',
  recording = defaultRecording,
  poster = defaultPoster,
}: {
  className?: string
  recording?: string
  poster?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // asked for less motion: the poster is a still of the same screen, so
    // nothing is lost by leaving it there
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => {})
        else el.pause()
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`${styles.scene} ${className}`}>
      <img className={styles.backdrop} src={backdrop} alt="" loading="lazy" />
      <div className={styles.phone}>
        {/*
         * The screen sits exactly where the frame's artwork is cut away —
         * x 22–394, y 19–828 of its 418 x 850, measured off its alpha channel.
         * The corner round is 50 of those pixels, which is 11.96% of the
         * phone's width, hence the container unit.
         */}
        <span className={styles.screen}>
          <video
            ref={ref}
            src={recording}
            poster={poster}
            width={540}
            height={1170}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
        </span>
        <img className={styles.frame} src={iphoneFrame} alt="" loading="lazy" />
      </div>
    </div>
  )
}
