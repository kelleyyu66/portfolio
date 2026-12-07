import { useState } from 'react'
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
import styles from './HomeSplit.module.css'

/*
 * MOCKUP — /mockup/split-hero
 *
 * The home page with the hero split in two: the name and tagline on the left,
 * the pond on the right as a pool with soft, diffused edges rather than a band
 * across the page. Same art, motion, frog, ripples and type as Home.
 */

const GREETING = (
  <>
    oh, hi!
    <br />
    thanks for hopping by.
  </>
)

export default function HomeSplit() {
  useDocumentTitle('Kelley Yu — Product Designer')
  const [frogHovered, setFrogHovered] = useState(false)

  const columns = [
    featuredProjects.filter((_, i) => i % 2 === 0),
    featuredProjects.filter((_, i) => i % 2 === 1),
  ]

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Hi! I’m Kelley. </h1>
          <p className={styles.tagline}>
            A product designer with a pond full of ideas{' '}
            <br className={styles.taglineBreak} />
            and the curiosity to dive deep.
          </p>
        </div>

        {/* decoration only, as on Home */}
        <div className={styles.pond} aria-hidden="true">
          <WaterSurface />
          <div className={styles.stage}>
            <Frog className={`${styles.decor} ${styles.frog}`} onHoverChange={setFrogHovered} />
            <img className={`${styles.decor} ${styles.lilyLeft}`} src={lilyLeft} alt="" />
            <div className={`${styles.decor} ${styles.koi}`}>
              <img src={koiRipple} alt="" />
              <img className={styles.koiLeft} src={koiLeft} alt="" />
              <img className={styles.koiRight} src={koiRight} alt="" />
            </div>
            <img className={`${styles.decor} ${styles.lilyRight}`} src={lilyRight} alt="" />
            <img className={`${styles.decor} ${styles.lilyStem}`} src={lilyStem} alt="" />
          </div>

          <div className={styles.speech} data-show={frogHovered || undefined}>
            <div className={styles.bubble}>
              <img className={styles.bubbleArt} src={speechBubble} alt="" />
              <p className={styles.lines}>{GREETING}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-projects" className={styles.projects} aria-label="Featured projects">
        <div className={styles.grid}>
          {columns.map((column, i) => (
            <div key={i} className={styles.column}>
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
