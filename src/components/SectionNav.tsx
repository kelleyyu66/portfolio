import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import styles from './SectionNav.module.css'

export type NavSection = { id: string; label: string }

/*
 * The parts of a case study, listed down the left margin: where you are in the
 * piece, and a way to jump to any other part of it. The one you are reading is
 * the one set in bold, marked by the same ember the reading line used to be.
 *
 * It steps out of the way once the article is behind you, so it never floats
 * over the footer.
 */
export default function SectionNav({ sections }: { sections: NavSection[] }) {
  const [active, setActive] = useState(0)
  const [past, setPast] = useState(false)

  useEffect(() => {
    // a page with no sections still shows the way back, and has nothing to track
    if (!sections.length) return
    let frame = 0

    const measure = () => {
      frame = 0
      const tops = sections.map((section) => {
        const el = document.getElementById(section.id)
        return el ? el.getBoundingClientRect().top + window.scrollY : 0
      })

      const last = document.getElementById(sections[sections.length - 1].id)
      const article = last?.closest('article')
      const end = article
        ? article.getBoundingClientRect().bottom + window.scrollY
        : document.documentElement.scrollHeight

      // a reading line a third of the way down the window: a section becomes the
      // current one when you are looking at it, not when its first pixel appears
      const line = window.scrollY + window.innerHeight * 0.3

      let i = 0
      tops.forEach((top, n) => {
        if (line >= top) i = n
      })

      setActive(i)
      setPast(line >= end - window.innerHeight * 0.7)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    /*
     * Half the artwork on these pages loads lazily, so the sections keep moving
     * down the document well after the first measure. Watching the body's own
     * height picks that up: without it the list can sit on the wrong section
     * until the reader happens to scroll again.
     */
    const grew = new ResizeObserver(onScroll)
    grew.observe(document.body)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      grew.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sections])

  const go = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }, [])

  return (
    <nav className={styles.nav} aria-label="Case study sections" data-past={past}>
      {/* the way home, with the same arrow the home page's cards show on hover */}
      <Link to="/" className={styles.back}>
        <svg className={styles.backArrow} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path
            d="M13.5 8h-10M7.5 3.5 3 8l4.5 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        BACK
      </Link>
      {sections.length > 0 && (
      <ol className={styles.items}>
        {sections.map((section, i) => (
          <li key={section.id}>
            <button
              type="button"
              className={styles.item}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => go(section.id)}
            >
              {section.label}
            </button>
          </li>
        ))}
      </ol>
      )}
    </nav>
  )
}
