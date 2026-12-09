import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router'
import useDocumentTitle from '../hooks/useDocumentTitle'
import Frog from '../components/Frog'
import WaterSurface from '../components/WaterSurface'
import ProjectCard from '../components/ProjectCard'
import { featuredProjects } from '../data/projects'
import lilyLeft from '../assets/Lily_Left_Group.png'
import koiLeft from '../assets/Koi_Left.png'
import koiRight from '../assets/Koi_Right.png'
import koiRipple from '../assets/Koi_Ripple.png'
import lilyRight from '../assets/Lily_Right.png'
import lilyStem from '../assets/Lily_Stem.png'
import speechBubble from '../assets/speech-bubble.webp'
import home from './Home.module.css'
import styles from './HomeV2.module.css'

/*
 * MOCKUP — /mockup/home-v2 (not linked from anywhere)
 *
 * The same pond, polished: a soft, slightly wonky serif (Fraunces) for the
 * name, which sits closer to the rounded clover of the logo than Cormorant's
 * calligraphic italic; a mono for the small labels; an asymmetric hero; the
 * water answers a click with a ripple; and the work is a staggered, numbered
 * spread rather than an even grid. The pond's artwork and motion are the
 * real home page's, borrowed from its stylesheet.
 */

const FONTS =
  'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..800,0..100,0..1;1,9..144,300..800,0..100,0..1&family=DM+Mono:wght@400;500&display=swap'

const KOI_SWIM_MS = 4600

const NAME = 'kelley.'

const TRAITS = [
  { word: 'Grounded', line: 'I always start from research and what people actually do.', glyph: 'ground' },
  { word: 'Caring', line: 'Every screen has a person on the other side of it who I design for.', glyph: 'heart' },
  { word: 'Systems-minded', line: 'Zoom out to see the whole, then make each part simpler.', glyph: 'nodes' },
  { word: 'Playful', line: 'A little delight and magic never hurt no one.', glyph: 'squiggle' },
] as const

function Glyph({ kind }: { kind: (typeof TRAITS)[number]['glyph'] }) {
  const cls = `${styles.glyph} ${styles[`glyph_${kind}`]}`
  if (kind === 'ground')
    return (
      <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
        <circle cx="24" cy="18" r="7" />
        <path d="M6 38c6-3 12-3 18 0s12 3 18 0" />
      </svg>
    )
  if (kind === 'heart')
    return (
      <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
        <path d="M24 39s-14-8.4-14-19a8 8 0 0 1 14-5.3A8 8 0 0 1 38 20c0 10.6-14 19-14 19z" />
      </svg>
    )
  if (kind === 'nodes')
    return (
      <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
        <path d="M12 14L36 14M12 14L24 34M36 14L24 34" />
        <circle cx="12" cy="14" r="4" />
        <circle cx="36" cy="14" r="4" />
        <circle cx="24" cy="34" r="4" />
      </svg>
    )
  return (
    <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
      <path d="M6 28c5-10 9-10 12 0s7 10 12 0 9-10 12 0" />
    </svg>
  )
}

type Ripple = { id: number; x: number; y: number }

export default function HomeV2() {
  useDocumentTitle('Kelley Yu — Product Designer')

  // this draft's own faces, and kept out of search while it is a draft
  useEffect(() => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONTS
    document.head.appendChild(link)
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    // lets this draft restyle the shared nav while it is on screen
    document.body.dataset.homeV2 = ''
    return () => {
      link.remove()
      robots.remove()
      delete document.body.dataset.homeV2
    }
  }, [])

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /* the pond, as on the real home page */
  const [frogHovered, setFrogHovered] = useState(false)
  const [swimming, setSwimming] = useState(false)
  const swimTimer = useRef(0)
  const startSwim = () => {
    if (swimming || reduced()) return
    setSwimming(true)
    swimTimer.current = window.setTimeout(() => setSwimming(false), KOI_SWIM_MS)
  }
  useEffect(() => () => clearTimeout(swimTimer.current), [])


  const scrollToWork = () => {
    document
      .getElementById('featured-projects')
      ?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
  }

  /* a click on the water drops a ring where it landed */
  const [ripples, setRipples] = useState<Ripple[]>([])
  const rippleId = useRef(0)
  const dropRipple = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduced()) return
    const box = e.currentTarget.getBoundingClientRect()
    const y = e.clientY - box.top
    // only on the water, not the sand above the waterline
    if (y < box.height * 0.22) return
    const id = ++rippleId.current
    setRipples((r) => [...r.slice(-5), { id, x: e.clientX - box.left, y }])
    window.setTimeout(() => setRipples((r) => r.filter((p) => p.id !== id)), 1600)
  }

  const columns = [
    featuredProjects.map((p, i) => ({ p, i })).filter(({ i }) => i % 2 === 0),
    featuredProjects.map((p, i) => ({ p, i })).filter(({ i }) => i % 2 === 1),
  ]

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title} aria-label="hi! I’m kelley.">
          <span className={styles.hi} aria-hidden="true">
            hi! I’m
          </span>
          <span className={styles.name} aria-hidden="true">
            {[...NAME].map((ch, i) => (
              <span key={i} className={styles.ch} style={{ ['--i' as string]: i }}>
                {ch}
              </span>
            ))}
          </span>
        </h1>

        <div className={styles.side}>
          <p className={styles.tagline}>
            A product designer with a <span className={styles.pondWord}>pond</span> full of ideas and
            the curiosity to <span className={styles.pondWord}>dive deep</span>.
          </p>
          <p className={styles.bio}>
            A recent graduate of{' '}
            <a
              className={styles.link}
              href="https://grad.uw.edu/programs/interdisciplinary-programs/human-computer-interaction-design/"
              target="_blank"
              rel="noreferrer"
            >
              UW’s Master of HCI + Design
            </a>
            , previously at{' '}
            <Link className={styles.link} to="/work/playbook">
              Playbook M&amp;A
            </Link>
            ,{' '}
            <Link className={styles.link} to="/work/recoolit">
              Recoolit
            </Link>
            , and{' '}
            <a className={styles.link} href="https://www.aboutamazon.com/about-us" target="_blank" rel="noreferrer">
              Amazon
            </a>
            .
          </p>
          <button type="button" className={styles.dive} onClick={scrollToWork}>
            <span>dive in</span>
            <svg viewBox="0 0 12 14" aria-hidden="true">
              <path d="M6 1v11M1.5 7.5 6 12l4.5-4.5" />
            </svg>
          </button>
        </div>
      </section>

      <section className={`${home.pond} ${styles.pond}`} aria-hidden="true" onPointerDown={dropRipple}>
        <WaterSurface />
        {ripples.map((r) => (
          <span key={r.id} className={styles.ripple} style={{ left: r.x, top: r.y }}>
            <span />
            <span />
          </span>
        ))}
        <div className={home.stage}>
          <Frog className={`${home.decor} ${home.frog}`} onHoverChange={setFrogHovered} />
          <img className={`${home.decor} ${home.lilyLeft}`} src={lilyLeft} alt="" />
          <div className={`${home.decor} ${home.koi}`} data-swim={swimming || undefined} onPointerEnter={startSwim}>
            <img className={home.koiRipple} src={koiRipple} alt="" />
            <div className={home.pair}>
              <div className={home.fish}>
                <img className={home.koiLeft} src={koiLeft} alt="" />
              </div>
              <div className={home.fish}>
                <img className={home.koiRight} src={koiRight} alt="" />
              </div>
            </div>
          </div>
          <img className={`${home.decor} ${home.lilyRight}`} src={lilyRight} alt="" />
          <img className={`${home.decor} ${home.lilyStem}`} src={lilyStem} alt="" />
        </div>
        {/* the frog says hello only when it is pointed at */}
        <div className={home.speech} data-show={frogHovered || undefined}>
          <span className={`${home.bubble} ${styles.bubble}`}>
            <img className={home.bubbleArt} src={speechBubble} alt="" />
            <span className={`${home.lines} ${styles.lines}`}>Oh hi! Thanks for hopping by.</span>
          </span>
        </div>
      </section>

      <section id="featured-projects" className={styles.work} aria-labelledby="work-heading">
        <header className={styles.workHead}>
          <h2 id="work-heading" className={styles.workTitle}>
            Selected work
          </h2>
          <p className={styles.mono}>
            <span className={styles.count}>04</span> projects · 2023–2026
          </p>
        </header>

        <div className={styles.grid}>
          {columns.map((column, c) => (
            <div key={c} className={styles.column}>
              {column.map(({ p, i }) => (
                <div key={p.slug} className={styles.item}>
                  <p className={styles.itemLabel}>
                    <span className={styles.itemNum}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={styles.itemRule} aria-hidden="true" />
                    <span>{p.companyName ?? p.company}</span>
                  </p>
                  <ProjectCard project={p} tone="sand" delayStep={c} hideCompany />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.traits} aria-labelledby="traits-heading">
        <h2 id="traits-heading" className={styles.traitsTitle}>
          How I work
        </h2>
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
    </div>
  )
}
