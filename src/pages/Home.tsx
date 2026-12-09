import { useEffect, useRef, useState } from 'react'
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
import styles from './Home.module.css'

/* The koi's lap round each other, in ms; it matches the CSS. */
const KOI_SWIM_MS = 4600

const TRAITS = [
  { word: 'Grounded', line: 'I start from what people actually do, not what we assume they do.', glyph: 'ground' },
  { word: 'Caring', line: 'Every screen has a person on the other side of it. I design for them.', glyph: 'heart' },
  { word: 'Systems-minded', line: 'Zoom out to see the whole, then make each part simpler.', glyph: 'nodes' },
  { word: 'Playful', line: 'A little delight, left where people least expect it.', glyph: 'squiggle' },
] as const

/* a small line drawing for each trait; each one does its own thing on hover */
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

export default function Home() {
  useDocumentTitle('Kelley Yu — Product Designer')

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // the frog says hello while it is pointed at
  const [frogHovered, setFrogHovered] = useState(false)
  /*
   * The koi's lap, started by the pointer arriving over them. It runs to the
   * end even if the pointer leaves, and can't restart until both fish are home.
   */
  const [swimming, setSwimming] = useState(false)
  const swimTimer = useRef(0)
  const startSwim = () => {
    if (swimming || reduced()) return
    setSwimming(true)
    swimTimer.current = window.setTimeout(() => setSwimming(false), KOI_SWIM_MS)
  }
  useEffect(() => () => clearTimeout(swimTimer.current), [])

  /* "dive in": glide down to the work, or jump if motion is unwelcome */
  const scrollToWork = () => {
    document
      .getElementById('featured-projects')
      ?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
  }

  // the two columns stack projects down the page: even left, odd right
  const columns = [
    featuredProjects.filter((_, i) => i % 2 === 0),
    featuredProjects.filter((_, i) => i % 2 === 1),
  ]

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <h1 className={styles.title}>hi! I’m kelley.</h1>
          <p className={styles.tagline}>
            A product designer with a <span className={styles.pondWord}>pond</span> full of ideas and the
            curiosity to <span className={styles.pondWord}>dive deep</span>.
          </p>
          <p className={styles.bio}>
            A recent graduate from{' '}
            <a
              className={styles.link}
              href="https://grad.uw.edu/programs/interdisciplinary-programs/human-computer-interaction-design/"
              target="_blank"
              rel="noreferrer"
            >
              UW’s Master of Human Computer Interaction + Design
            </a>
            .{' '}
            <br className={styles.bioBreak} />
            Previously at{' '}
            <Link className={styles.link} to="/work/playbook">
              Playbook M&amp;A
            </Link>
            ,{' '}
            <Link className={styles.link} to="/work/recoolit">
              Recoolit
            </Link>
            , and{' '}
            <a
              className={styles.link}
              href="https://www.aboutamazon.com/about-us"
              target="_blank"
              rel="noreferrer"
            >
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

      {/*
       * The pond is a band of water and nothing else: the surface, the things
       * floating on it, and the frog's hello. Nothing here is content, so the
       * whole band is kept out of the accessibility tree.
       */}
      <section className={styles.pond} aria-hidden="true">
        <WaterSurface />
        <div className={styles.stage}>
          <Frog className={`${styles.decor} ${styles.frog}`} onHoverChange={setFrogHovered} />
          <img className={`${styles.decor} ${styles.lilyLeft}`} src={lilyLeft} alt="" />
          {/* the koi notice the pointer and circle each other once */}
          <div
            className={`${styles.decor} ${styles.koi}`}
            data-swim={swimming || undefined}
            onPointerEnter={startSwim}
          >
            <img className={styles.koiRipple} src={koiRipple} alt="" />
            {/* both fish ride one orbit, so they circle each other in step */}
            <div className={styles.pair}>
              <div className={styles.fish}>
                <img className={styles.koiLeft} src={koiLeft} alt="" />
              </div>
              <div className={styles.fish}>
                <img className={styles.koiRight} src={koiRight} alt="" />
              </div>
            </div>
          </div>
          <img className={`${styles.decor} ${styles.lilyRight}`} src={lilyRight} alt="" />
          <img className={`${styles.decor} ${styles.lilyStem}`} src={lilyStem} alt="" />
        </div>

        {/* the frog's hello, drawn only while the pointer is on the frog */}
        <div className={styles.speech} data-show={frogHovered || undefined}>
          <span className={styles.bubble}>
            <img className={styles.bubbleArt} src={speechBubble} alt="" />
            <span className={styles.lines}>Oh hi! Thanks for hopping by.</span>
          </span>
        </div>
      </section>

      {/*
       * The work, with the right column stepped down so the spread reads as a
       * path. It keeps the id: the nav's "work" link points here.
       */}
      <section id="featured-projects" className={styles.projects} aria-label="Featured projects">
        <div className={styles.grid}>
          {columns.map((column, c) => (
            <div key={c} className={styles.column}>
              {/* delayStep is the column, so a row surfaces left first and then right */}
              {column.map((p) => (
                <ProjectCard key={p.slug} project={p} tone="sand" delayStep={c} />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.traits} aria-labelledby="traits-heading">
        <h2 id="traits-heading" className={styles.sectionTitle}>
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
    </>
  )
}
