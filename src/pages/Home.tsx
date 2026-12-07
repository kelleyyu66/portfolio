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

/* How long after landing the frog says hello, in ms. */
const GREETING_DELAY_MS = 2000

/* What the frog says a moment after you land, pointing you on down the page. */
const GREETING = (
  <span>
    Oh hi, thanks for hopping by!
    <br />
    <span className={styles.nudge}>
      Scroll to see more projects
      <svg className={styles.arrow} viewBox="0 0 12 14" aria-hidden="true">
        <path d="M6 1v11M1.5 7.5 6 12l4.5-4.5" />
      </svg>
    </span>
  </span>
)

export default function Home() {
  useDocumentTitle('Kelley Yu — Product Designer')
  const [frogHovered, setFrogHovered] = useState(false)
  /*
   * The koi's lap, started by the pointer arriving over them. It runs to the
   * end even if the pointer leaves, and can't restart until both fish are home.
   */
  const [swimming, setSwimming] = useState(false)
  const swimTimer = useRef(0)
  const startSwim = () => {
    if (swimming || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setSwimming(true)
    swimTimer.current = window.setTimeout(() => setSwimming(false), KOI_SWIM_MS)
  }
  useEffect(() => () => clearTimeout(swimTimer.current), [])

  // the frog speaks up on its own a moment after landing, and stays talking
  const [greeted, setGreeted] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setGreeted(true), GREETING_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  /* the bubble's nudge: glide down to the work, or jump if motion is unwelcome */
  const scrollToWork = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document
      .getElementById('featured-projects')
      ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  // the two-column grid stacks projects down the columns: even left, odd right
  const columns = [
    featuredProjects.filter((_, i) => i % 2 === 0),
    featuredProjects.filter((_, i) => i % 2 === 1),
  ]

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <h1 className={styles.title}>hi! I’m kelley. </h1>
          <p className={styles.tagline}>
            {/* the space survives when the break is dropped on a narrow screen */}
            A product designer with a pond full of ideas and the curiosity to dive deep.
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
        </div>
      </section>

      {/*
       * The pond is a band of water and nothing else now: the surface, the
       * things floating on it, and the frog's hello. Nothing here is content,
       * so the whole band is kept out of the accessibility tree.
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

        {/*
         * The frog's hello, on its own layer over the same 1440 frame as the
         * decorations: it is drawn only while the pointer is on the frog. That
         * makes it decoration rather than content — there is no way to reach it
         * without a pointer — so it is kept out of the accessibility tree and
         * says nothing the page doesn't say elsewhere.
         */}
        <div className={styles.speech} data-show={greeted || frogHovered || undefined}>
          {/*
           * The whole bubble is the tap target for "scroll to see more", not
           * just the words, so it's easy to hit. It stays out of the tab order:
           * the nav's "work" link already goes to the same place by keyboard.
           */}
          <button type="button" className={styles.bubble} tabIndex={-1} onClick={scrollToWork}>
            <img className={styles.bubbleArt} src={speechBubble} alt="" />
            <span className={styles.lines}>{GREETING}</span>
          </button>
        </div>
      </section>

      {/*
       * The work, on sand. It used to float on the water, in white; the water
       * is too pale to carry white type now, so the cards came ashore.
       */}
      {/*
       * No visible heading any more, so the section carries the name itself —
       * and keeps the id, because the nav's "work" link points at it.
       */}
      <section id="featured-projects" className={styles.projects} aria-label="Featured projects">
        <div className={styles.grid}>
          {columns.map((column, i) => (
            <div key={i} className={styles.column}>
              {/* delayStep is the column, not the card's place in the list, so
                  a row surfaces left first and then right */}
              {column.map((project) => (
                <ProjectCard key={project.slug} project={project} tone="sand" delayStep={i} />
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
