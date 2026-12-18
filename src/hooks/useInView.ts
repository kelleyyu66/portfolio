import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

/**
 * Whether an element is on screen. With `once`, it stays true after the first
 * time it arrives, for entrances that should only ever play the one time.
 */
export default function useInView<T extends Element>(
  ref: RefObject<T | null>,
  { once = false, threshold = 0, rootMargin = '0px' }: { once?: boolean; threshold?: number; rootMargin?: string } = {},
) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, once, threshold, rootMargin])

  return inView
}

/** True when the reader has asked for less motion. */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
