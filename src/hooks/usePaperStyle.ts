import { useEffect } from 'react'

/**
 * Puts the page in the paper style (see `body.paper` in global.css) while
 * `on` is true, and takes it back out after, so the pages still in the pond
 * style are untouched.
 */
export default function usePaperStyle(on = true) {
  useEffect(() => {
    if (!on) return
    document.body.classList.add('paper')
    return () => document.body.classList.remove('paper')
  }, [on])
}
