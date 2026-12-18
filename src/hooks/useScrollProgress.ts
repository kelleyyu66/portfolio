import { useEffect } from 'react'
import type { RefObject } from 'react'

/**
 * Calls `onProgress` with how far an element has travelled through the window,
 * from 0 to 1, once per frame while the page scrolls. `measure` gets the
 * element's box and the window height and returns the raw progress; it is
 * clamped here. Nothing is set in React state, so a scroll-driven piece can
 * write straight to a CSS variable without re-rendering the page.
 */
export default function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T | null>,
  measure: (rect: DOMRect, vh: number) => number,
  onProgress: (p: number) => void,
) {
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const raw = measure(el.getBoundingClientRect(), window.innerHeight)
      onProgress(Math.min(1, Math.max(0, raw)))
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    // lazy images above move everything down after the first measure
    const resize = new ResizeObserver(onScroll)
    resize.observe(document.body)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      resize.disconnect()
    }
    // measure and onProgress are expected to be stable (module-level or memoised)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref])
}
