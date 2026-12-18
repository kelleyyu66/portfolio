import { useRef } from 'react'
import useInView from '../../hooks/useInView'
import styles from './GoogleDots.module.css'

/*
 * Figma 891:3939 / 947:5482. The four Google dots, hopping one after another
 * the way the assistant does while it listens. They only move while on screen.
 */
export default function GoogleDots({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref)

  return (
    <span ref={ref} className={`${styles.dots} ${className}`} data-on={inView} aria-hidden="true">
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />
    </span>
  )
}
