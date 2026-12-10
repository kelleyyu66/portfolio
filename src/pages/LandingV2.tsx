import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import useDocumentTitle from '../hooks/useDocumentTitle'
import Untangle from '../components/Untangle'
import PlantBasedScene from '../components/PlantBasedScene'
import { RESUME_URL } from '../components/Nav'
import logo from '../assets/Logo.png'
import HeroTravelBlend from '../components/HeroTravelBlend'
import playbookLoop from '../assets/playbook/hero-animation.mp4'
import playbookPoster from '../assets/playbook/hero-animation-poster.webp'
import recoolitPreview from '../assets/recoolit/hero.webp'
import styles from './LandingV2.module.css'

/*
 * The home page. It began as a draft (/mockup/landing-v2) and took over from
 * the pond:  a pale paper
 * ground, ink, one persimmon accent, and a single face, Cabinet Grotesk.
 *
 * Everything above the fold sits small and high on one centred axis, like the
 * opening of a magazine piece: a small "tangle" pill,
 * the figure (a scribble of nodes that sorts itself into a grid, with a heart
 * hidden in it), then the name and two lines about me. The work follows in a
 * 2×2 grid, like the main home page. It sits outside the site's Layout, so it
 * brings its own header and footer.
 */

// one link per family: Fontshare quietly drops all but the first when they share one
const FONTS = ['https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@500&display=swap']
const PAPER = '#f9f9f6'

type Work = {
  slug: string
  title: string
  company: string
  year: string
  tags: string[]
  /** the same artwork the main home page's card shows */
  preview: Preview
}

type Preview =
  | { kind: 'travel-blend' }
  | { kind: 'loop'; src: string; poster: string }
  | { kind: 'plant-based' }
  | { kind: 'image'; src: string; crop?: CSSProperties }

const WORK: Work[] = [
  {
    slug: 'road-trip-jam',
    title: 'Making road trips collaborative with Google Maps',
    company: 'Google Maps',
    year: '2026',
    tags: ['Designing with AI', 'Mobile'],
    preview: { kind: 'travel-blend' },
  },
  {
    slug: 'playbook',
    title: 'Designing an AI tool to help investors get deals done 50% faster',
    company: 'Playbook M&A',
    year: '2023–24',
    tags: ['B2B', 'Shipped'],
    preview: { kind: 'loop', src: playbookLoop, poster: playbookPoster },
  },
  {
    slug: 'recoolit',
    title: 'Taking a climate startup from survival to growth',
    company: 'Recoolit',
    year: '2023',
    tags: ['Content strategy', 'Brand'],
    // the home card's crop: pushed in, and steered toward the right
    preview: { kind: 'image', src: recoolitPreview, crop: { transform: 'scale(1.22)', transformOrigin: '73% 50%' } },
  },
  {
    slug: 'plant-based-challenge',
    title: 'Saving 490 kg of emissions with a 7‑day plant-based challenge',
    company: 'Personal project',
    year: '2026',
    tags: ['AI prototyping', 'Gamification'],
    preview: { kind: 'plant-based' },
  },
]

export default function LandingV2() {
  return <LandingPage figure={<Untangle />} />
}

/**
 * The page itself, with the piece at the top of the hero passed in: the
 * tangle on the home page, and other ideas on drafts of it (home v3's frosted
 * window) without copying the rest.
 */
export function LandingPage({ figure, wide = false }: { figure: ReactNode; wide?: boolean }) {
  useDocumentTitle('Kelley Yu — Product Designer')

  /*
   * It lives outside the site's Layout, so it does the Layout's job here: start
   * at the top, unless the link named a spot (the case studies' "work" link
   * comes back to /#featured-projects).
   */
  const { hash } = useLocation()
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (!target) {
      window.scrollTo(0, 0)
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }, [hash])

  // the page's own font and ground
  useEffect(() => {
    const links = FONTS.map((href) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      document.head.appendChild(link)
      return link
    })
    const before = document.body.style.background
    document.body.style.background = PAPER
    return () => {
      links.forEach((link) => link.remove())
      document.body.style.background = before
    }
  }, [])

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        {/* the clover, smaller than it was on the pond, with the same little tilt on hover */}
        <Link to="/" className={styles.logo} aria-label="Kelley Yu — home">
          <img src={logo} alt="" width={72} height={68} />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <a href="#featured-projects">work</a>
          <Link to="/about">about</Link>
          <a href={RESUME_URL} target="_blank" rel="noreferrer">
            resume ↗
          </a>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={`${styles.figure} ${wide ? styles.figureWide : ''}`}>{figure}</div>

          <h1 className={styles.name}>Kelley Yu</h1>
          <p className={styles.tagline}>A product designer who brings clarity to ambiguity.</p>
          <p className={styles.bio}>
            Recent graduate of{' '}
            <a
              href="https://grad.uw.edu/programs/interdisciplinary-programs/human-computer-interaction-design/"
              target="_blank"
              rel="noreferrer"
            >
              UW’s Master of HCI + Design
            </a>
            , previously at
            {/* the companies start their own line */}
            <br className={styles.bioBreak} /> <Link to="/work/playbook">Playbook M&amp;A</Link>,{' '}
            <Link to="/work/recoolit">Recoolit</Link>, and{' '}
            <a href="https://www.aboutamazon.com/about-us" target="_blank" rel="noreferrer">
              Amazon
            </a>
            .
          </p>
        </section>

        <section id="featured-projects" className={styles.work} aria-labelledby="work-heading">
          {/* named for screen readers; on screen the cards speak for themselves */}
          <h2 id="work-heading" className="visually-hidden">
            Selected work
          </h2>

          <ul className={styles.grid}>
            {WORK.map((w, i) => (
              <Surfacing key={w.slug} column={i % 2}>
                <Link to={`/work/${w.slug}`} className={styles.card}>
                  <span className={styles.thumb}>
                    <CardArtwork preview={w.preview} />
                  </span>
                  <span className={styles.cardMeta}>
                    <span>{w.company}</span>
                    <span>{w.year}</span>
                  </span>
                  <span className={styles.cardTitle}>
                    {w.title}
                    <span className={styles.cardArrow} aria-hidden="true">
                      →
                    </span>
                  </span>
                  <span className={styles.cardTags}>
                    {w.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                </Link>
              </Surfacing>
            ))}
          </ul>
        </section>

      </main>

      <footer className={styles.footer}>
        <p className={styles.footerLine}>
          Let’s create impact together.
        </p>
        <a className={styles.email} href="mailto:kelleyyu66@gmail.com">
          kelleyyu66@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <p className={styles.small}>Designed and built by Kelley Yu, 2026.</p>
      </footer>
    </div>
  )
}

/* the artwork each card shows, the same pieces the main home page uses */
function CardArtwork({ preview }: { preview: Preview }) {
  switch (preview.kind) {
    case 'travel-blend':
      // the live hero, cropped the way the home card crops it
      return (
        <span className={styles.heroCrop}>
          <HeroTravelBlend />
        </span>
      )
    case 'loop':
      return <Loop src={preview.src} poster={preview.poster} />
    case 'plant-based':
      // the phone and its recording on the green wash
      return <PlantBasedScene />
    case 'image':
      return <img src={preview.src} alt="" loading="lazy" style={preview.crop} />
  }
}

/* a recording that plays while it is on screen and holds still when it isn't */
function Loop({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" tabIndex={-1} />
}

/*
 * A card that rises into place, slowly, the first time it scrolls into view,
 * the way the cards came up out of the pond on the old home page. The right
 * column follows the left a beat later when the two sit side by side. Readers
 * who asked for less motion never get the hidden state at all (see the
 * stylesheet), so for them the cards are simply there.
 */
function Surfacing({ column, children }: { column: number; children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null)
  const [up, setUp] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let timer = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const sideBySide = window.matchMedia('(min-width: 721px)').matches
        timer = window.setTimeout(() => setUp(true), 200 + (sideBySide ? column * 140 : 0))
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [column])

  return (
    <li ref={ref} className={styles.surfacing} data-up={up || undefined}>
      {children}
    </li>
  )
}
