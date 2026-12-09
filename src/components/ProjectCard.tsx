import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import HeroTravelBlend from './HeroTravelBlend'
import PlantBasedScene from './PlantBasedScene'
import playbookHero from '../assets/playbook/hero-animation.mp4'
import playbookHeroPoster from '../assets/playbook/hero-animation-poster.webp'
import type { Project } from '../data/projects'
import styles from './ProjectCard.module.css'

type Props = {
  project: Project
  /** which ground the card is standing on; it sets the type colour */
  tone?: 'water' | 'sand'
  /**
   * How many places down the surfacing order this card sits, so a row comes up
   * left first and then right. It is the column it is in, not its place in the
   * list: below 1023px the columns dissolve and the delay is dropped anyway.
   */
  delayStep?: number
  /** leave off the company's pill, where the page already names the company */
  hideCompany?: boolean
}

/** how far apart two cards in the same row break the surface */
const SURFACE_STAGGER_MS = 90

/*
 * A beat of stillness after the card is reached, before it starts up. Scrolling
 * is itself motion, and a card that begins rising inside that motion is read as
 * part of the scroll rather than as something of its own. The pause lets the
 * page come to rest first, so the rise is the only thing moving when it starts.
 */
const SURFACE_HOLD_MS = 260

/*
 * A recording standing in for the thumbnail. It runs while the card is on
 * screen and holds still when it isn't, the way the Road Trip Jam card's live
 * hero does — and it stays on its poster for anyone who has asked for less
 * motion. It is decoration: the card's own title does the telling.
 */
function CardLoop({
  src,
  poster,
  style,
}: {
  src: string
  poster: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      className={styles.image}
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      tabIndex={-1}
      aria-hidden="true"
      style={style}
    />
  )
}

/*
 * The work itself, signed in the corner of the artwork by the company it was
 * done for, then the name of the project, a line about it, and the few words
 * that say what kind of work it was.
 */
export default function ProjectCard({ project, tone = 'water', delayStep = 0, hideCompany = false }: Props) {
  /* the frame clips, so a zoom here simply crops the artwork into it */
  const crop: CSSProperties | undefined = project.cardCrop && {
    transform: `scale(${project.cardCrop.zoom})`,
    transformOrigin: project.cardCrop.focus ?? '50% 50%',
  }

  // the title's last word is kept apart so the hover arrow can hang off it
  const split = project.cardTitle.lastIndexOf(' ')
  const titleHead = project.cardTitle.slice(0, split + 1)
  const titleTail = project.cardTitle.slice(split + 1)

  const card = useRef<HTMLElement>(null)
  const [surfaced, setSurfaced] = useState(false)

  /*
   * The card breaks the surface once, when it comes into view, and stays up.
   * Watching each card on its own rather than the grid as a whole keeps it
   * right at every width: below 1023px the two columns dissolve into one and a
   * card's place in the list no longer says when it should be reached.
   *
   * The stagger is a timer rather than a transition-delay in the stylesheet,
   * because that delay would apply to every later transform too — the card
   * would hang for a moment before settling back when the pointer left it.
   *
   * Nothing here is gated on reduced motion: the stylesheet simply never
   * declares the hidden state for those readers, so there is nothing to undo.
   */
  useEffect(() => {
    const el = card.current
    if (!el) return

    let timer = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        /*
         * Read at the moment it matters rather than watched: below 1024px the
         * grid is one column and the cards are far enough apart that no two
         * are ever up together, so there is no row left to order.
         */
        const rows = window.matchMedia('(min-width: 1024px)').matches
        const wait = SURFACE_HOLD_MS + (rows ? delayStep * SURFACE_STAGGER_MS : 0)
        timer = window.setTimeout(() => setSurfaced(true), wait)
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [delayStep])

  return (
    <article
      ref={card}
      className={styles.card}
      data-tone={tone}
      data-surfaced={surfaced || undefined}
    >
      <div className={styles.frame} style={{ aspectRatio: project.imageAspect }}>
        {/*
         * Everything the card is a picture of, and nothing else. The hover
         * drift is a scale on this box, which leaves the artwork's own
         * transforms — a crop's zoom, the live hero's centring — to compose
         * with it rather than be overwritten by it. The company's pill is
         * deliberately outside, so the writing holds still while the picture
         * moves behind it.
         */}
        <div className={styles.media}>
          {project.cardMedia === 'travel-blend' ? (
            // it brings its own tint with it
            <div className={styles.heroCrop}>
              <HeroTravelBlend />
            </div>
          ) : project.cardMedia === 'plant-based' ? (
            <PlantBasedScene />
          ) : project.cardMedia === 'playbook' ? (
            <>
              <CardLoop src={playbookHero} poster={playbookHeroPoster} style={crop} />
              <span className={styles.scrim} aria-hidden="true" />
            </>
          ) : project.image ? (
            <>
              <img
                className={styles.image}
                src={project.image}
                alt=""
                loading="lazy"
                style={crop}
              />
              <span className={styles.scrim} aria-hidden="true" />
            </>
          ) : (
            <div className={styles.image} />
          )}
        </div>
        {/* the company signs the corner of its own picture */}
        {!hideCompany && (
        <p className={styles.company}>
          {project.logo && (
            <span className={styles.logo}>
              <img src={project.logo} alt="" width={40} height={40} loading="lazy" />
            </span>
          )}
          {project.companyName ?? project.company}
        </p>
        )}
      </div>

      <div className={styles.text}>
        <h3 className={styles.title}>
          {/* the link stretches over the whole card */}
          <Link to={`/work/${project.slug}`} className={styles.link}>
            {titleHead}
            {/*
             * The last word carries the arrow, and the arrow takes no room in
             * the line: it hangs off the word's end, so showing it on hover can
             * never wrap the title onto another row and push the tags down.
             */}
            <span className={styles.lastWord}>
              {titleTail}
            <svg className={styles.arrow} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path
                d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            </span>
          </Link>
        </h3>
        {project.description && <p className={styles.description}>{project.description}</p>}
        {project.cardTags && (
          <ul className={styles.tags}>
            {project.cardTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
