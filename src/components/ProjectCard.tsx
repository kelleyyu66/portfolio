import { useEffect, useRef } from 'react'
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
}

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
export default function ProjectCard({ project, tone = 'water' }: Props) {
  /* the frame clips, so a zoom here simply crops the artwork into it */
  const crop: CSSProperties | undefined = project.cardCrop && {
    transform: `scale(${project.cardCrop.zoom})`,
    transformOrigin: project.cardCrop.focus ?? '50% 50%',
  }

  return (
    <article className={styles.card} data-tone={tone}>
      <div className={styles.frame} style={{ aspectRatio: project.imageAspect }}>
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
            <img className={styles.image} src={project.image} alt="" loading="lazy" style={crop} />
            <span className={styles.scrim} aria-hidden="true" />
          </>
        ) : (
          <div className={styles.image} />
        )}
        {/* the company signs the corner of its own picture */}
        <p className={styles.company}>
          {project.logo && (
            <span className={styles.logo}>
              <img src={project.logo} alt="" width={40} height={40} loading="lazy" />
            </span>
          )}
          {project.companyName ?? project.company}
        </p>
      </div>

      <div className={styles.text}>
        <h3 className={styles.title}>
          {/* the link stretches over the whole card */}
          <Link to={`/work/${project.slug}`} className={styles.link}>
            {project.cardTitle}
          </Link>
        </h3>
        <p className={styles.description}>{project.description}</p>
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
