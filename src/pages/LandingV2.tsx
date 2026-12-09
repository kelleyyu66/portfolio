import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router'
import useDocumentTitle from '../hooks/useDocumentTitle'
import Untangle from '../components/Untangle'
import { RESUME_URL } from '../components/Nav'
import rtjPreview from '../assets/rtj/card-travel-blend.webp'
import playbookPreview from '../assets/playbook/hero-animation-poster.webp'
import recoolitPreview from '../assets/recoolit/hero.webp'
import plantPreview from '../assets/plant-based/recording-detailed-poster.jpg'
import styles from './LandingV2.module.css'

/*
 * MOCKUP — /mockup/landing-v2 (not linked from anywhere)
 *
 * A second take on the landing page with the pond put away: warm paper, ink,
 * one persimmon accent, and three faces — Bricolage Grotesque for the voice,
 * Instrument Serif italic for the warm words, DM Mono for the labels.
 *
 * The idea the page is built on: complicated things, made simple. The hero's
 * figure is a tangle of nodes that sorts itself into a tidy grid (with a heart
 * hidden in it), and the work is an index you read down rather than a wall of
 * cards. It sits outside the site's Layout, so it brings its own header and
 * footer.
 */

const FONTS =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap'

type Work = {
  slug: string
  title: string
  company: string
  year: string
  tags: string[]
  preview: string
}

const WORK: Work[] = [
  {
    slug: 'road-trip-jam',
    title: 'Making road trips collaborative with Google Maps',
    company: 'Google Maps',
    year: '2026',
    tags: ['Designing with AI', 'Mobile'],
    preview: rtjPreview,
  },
  {
    slug: 'playbook',
    title: 'Designing an AI tool to help investors get deals done faster',
    company: 'Playbook M&A',
    year: '2023–24',
    tags: ['B2B', 'Shipped'],
    preview: playbookPreview,
  },
  {
    slug: 'recoolit',
    title: 'Taking a climate startup from survival to growth',
    company: 'Recoolit',
    year: '2023',
    tags: ['Content strategy', 'Brand'],
    preview: recoolitPreview,
  },
  {
    slug: 'plant-based-challenge',
    title: 'Saving 490 kg of emissions with a 7‑day plant-based challenge',
    company: 'Personal project',
    year: '2026',
    tags: ['AI prototyping', 'Gamification'],
    preview: plantPreview,
  },
]

const TRAITS = [
  {
    word: 'Grounded',
    line: 'I start from what people actually do, not what we assume they do.',
    glyph: 'ground',
  },
  {
    word: 'Caring',
    line: 'Every screen has a person on the other side of it. I design for them.',
    glyph: 'heart',
  },
  {
    word: 'Systems-minded',
    line: 'Zoom out to see the whole, then make each part simpler.',
    glyph: 'nodes',
  },
  {
    word: 'Fun',
    line: 'A little delight, left where people least expect it.',
    glyph: 'squiggle',
  },
] as const

function Glyph({ kind }: { kind: (typeof TRAITS)[number]['glyph'] }) {
  if (kind === 'ground')
    return (
      <svg viewBox="0 0 48 48" className={`${styles.glyph} ${styles.glyphGround}`} aria-hidden="true">
        <circle cx="24" cy="18" r="7" />
        <path d="M6 38h36" />
      </svg>
    )
  if (kind === 'heart')
    return (
      <svg viewBox="0 0 48 48" className={`${styles.glyph} ${styles.glyphHeart}`} aria-hidden="true">
        <path d="M24 39s-14-8.4-14-19a8 8 0 0 1 14-5.3A8 8 0 0 1 38 20c0 10.6-14 19-14 19z" />
      </svg>
    )
  if (kind === 'nodes')
    return (
      <svg viewBox="0 0 48 48" className={`${styles.glyph} ${styles.glyphNodes}`} aria-hidden="true">
        <path d="M12 14L36 14M12 14L24 34M36 14L24 34" />
        <circle cx="12" cy="14" r="4" />
        <circle cx="36" cy="14" r="4" />
        <circle cx="24" cy="34" r="4" />
      </svg>
    )
  return (
    <svg viewBox="0 0 48 48" className={`${styles.glyph} ${styles.glyphSquiggle}`} aria-hidden="true">
      <path d="M6 28c5-10 9-10 12 0s7 10 12 0 9-10 12 0" />
    </svg>
  )
}

export default function LandingV2() {
  useDocumentTitle('Kelley Yu — Product Designer')

  // the page's own fonts and ground, and kept out of search while it is a draft
  useEffect(() => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONTS
    document.head.appendChild(link)
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    const before = document.body.style.background
    document.body.style.background = '#f4f1ea'
    return () => {
      link.remove()
      robots.remove()
      document.body.style.background = before
    }
  }, [])

  /* the floating preview that follows the pointer down the index, sitting
     above and to the right of it so the title being read stays clear */
  const [active, setActive] = useState<number | null>(null)
  const preview = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0, tilt: 0 })

  useEffect(() => {
    if (active === null) return
    let frame = 0
    const tick = () => {
      const c = current.current
      const t = target.current
      const dx = t.x - c.x
      c.x += dx * 0.18
      c.y += (t.y - c.y) * 0.18
      // it leans into the direction it is being pulled, and straightens as it catches up
      c.tilt += (Math.max(-8, Math.min(8, dx * 0.12)) - c.tilt) * 0.2
      if (preview.current) {
        preview.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(28px, calc(-100% - 12px)) rotate(${c.tilt}deg)`
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active])

  const onIndexMove = (e: ReactPointerEvent) => {
    target.current = { x: e.clientX, y: e.clientY }
  }

  const enterRow = (i: number, e: ReactPointerEvent) => {
    if (active === null) {
      // start where the pointer is, rather than flying in from the corner
      current.current = { x: e.clientX, y: e.clientY, tilt: 0 }
      target.current = { x: e.clientX, y: e.clientY }
    }
    setActive(i)
  }

  const scrollToWork = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('work')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <Link to="/mockup/landing-v2" className={styles.mark}>
          kelley yu<span className={styles.markDot} aria-hidden="true" />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <a href="#work">work</a>
          <Link to="/about">about</Link>
          <a href={RESUME_URL} target="_blank" rel="noreferrer">
            resume ↗
          </a>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.kicker}>
              <span className={styles.kickerDot} aria-hidden="true" />
              Product designer · UW MHCI+D
            </p>
            <h1 className={styles.headline}>
              <span className={styles.hello}>Hi, I’m Kelley.</span>
              I make the <em>complicated</em> feel <span className={styles.simple}>simple.</span>
            </h1>
            <p className={styles.bio}>
              A product designer and systems thinker. Recent graduate of{' '}
              <a
                href="https://grad.uw.edu/programs/interdisciplinary-programs/human-computer-interaction-design/"
                target="_blank"
                rel="noreferrer"
              >
                UW’s Master of HCI + Design
              </a>
              , previously at <Link to="/work/playbook">Playbook M&amp;A</Link>,{' '}
              <Link to="/work/recoolit">Recoolit</Link>, and{' '}
              <a href="https://www.aboutamazon.com/about-us" target="_blank" rel="noreferrer">
                Amazon
              </a>
              .
            </p>
            <div className={styles.actions}>
              <button type="button" className={styles.primary} onClick={scrollToWork}>
                See the work
                <span aria-hidden="true">↓</span>
              </button>
              <Link to="/about" className={styles.secondary}>
                More about me
              </Link>
            </div>
          </div>

          <div className={styles.figure}>
            <Untangle />
          </div>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-heading">
          <div className={styles.sectionHead}>
            <h2 id="work-heading" className={styles.label}>
              Selected work <span className={styles.count}>(04)</span>
            </h2>
            <p className={styles.label}>2023 — 2026</p>
          </div>

          <ol className={styles.index} onPointerMove={onIndexMove} onPointerLeave={() => setActive(null)}>
            {WORK.map((w, i) => (
              <li key={w.slug} onPointerEnter={(e) => enterRow(i, e)}>
                <Link to={`/work/${w.slug}`} className={styles.row} data-active={active === i || undefined}>
                  <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.rowMain}>
                    <span className={styles.rowTitle}>{w.title}</span>
                    <span className={styles.rowTags}>
                      {w.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </span>
                  </span>
                  <span className={styles.rowMeta}>
                    <span>{w.company}</span>
                    <span>{w.year}</span>
                  </span>
                  <span className={styles.rowArrow} aria-hidden="true">
                    →
                  </span>
                  {/* on touch screens, where nothing hovers, the picture sits in the row */}
                  <img className={styles.rowThumb} src={w.preview} alt="" loading="lazy" />
                </Link>
              </li>
            ))}
          </ol>

          <div
            ref={preview}
            className={styles.preview}
            data-show={active !== null || undefined}
            aria-hidden="true"
          >
            {WORK.map((w, i) => (
              <img key={w.slug} src={w.preview} alt="" data-on={active === i || undefined} />
            ))}
          </div>
        </section>

        <section className={styles.traits} aria-labelledby="traits-heading">
          <div className={styles.sectionHead}>
            <h2 id="traits-heading" className={styles.label}>
              How I work
            </h2>
          </div>
          <ul className={styles.traitGrid}>
            {TRAITS.map((t) => (
              <li key={t.word} className={styles.trait} tabIndex={0}>
                <Glyph kind={t.glyph} />
                <p className={styles.traitWord}>{t.word}</p>
                <p className={styles.traitLine}>{t.line}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerLine}>
          Let’s make something <em>simple</em> together.
        </p>
        <a className={styles.email} href="mailto:kelleyyu66@gmail.com">
          kelleyyu66@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <p className={styles.small}>Designed and built by Kelley Yu, 2026.</p>
      </footer>
    </div>
  )
}
