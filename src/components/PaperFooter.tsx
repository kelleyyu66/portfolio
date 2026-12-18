import { useState } from 'react'
import Frog from './Frog'
import WaterSurface from './WaterSurface'
import lily from '../assets/Lily_Left_Group.png'
import lilyStem from '../assets/Lily_Stem.png'
import styles from './PaperFooter.module.css'

/*
 * The footer of the home page and the case studies: the old home page's pond,
 * brought back as the bottom of every page, with the closing line, the email
 * and the credit floating on it in the middle.
 *
 * The water fades up out of the paper; the frog and the plants sit in front of
 * that fade, whole and opaque. The frog blinks, and when pointed at says
 * goodbye in a single-line speech bubble while the pointer is on it. The koi
 * stay out for now.
 */
export default function PaperFooter() {
  const [frogHovered, setFrogHovered] = useState(false)

  return (
    <footer className={styles.pond}>
      {/* the paper, washed over the top of the water, so the pond fades in below its wavy edge */}
      <span className={styles.wash} aria-hidden="true" />

      {/* the water: the pond's whole box, and the pointer that ripples it */}
      <WaterSurface />

      {/* decoration only: nothing here is content */}
      <div className={styles.stage} aria-hidden="true">
        <Frog className={`${styles.decor} ${styles.frog}`} onHoverChange={setFrogHovered} hops={false} />
        <div className={styles.bubble} data-show={frogHovered || undefined}>
          thanks for hopping by!
          <svg className={styles.tail} viewBox="0 0 22 16">
            <path d="M2 0.5 C 4 7, 2.5 12, 1 15.5 C 7 13, 12 9, 16 0.5" />
          </svg>
        </div>
        <img className={`${styles.decor} ${styles.lily}`} src={lily} alt="" />
        <img className={`${styles.decor} ${styles.lilyStem}`} src={lilyStem} alt="" />
      </div>

      <div className={styles.words}>
        <p className={styles.line}>
          Let’s design a <span className={styles.colorful}>more colorful</span> future together.
        </p>
        <a className={styles.email} href="mailto:kelleyyu66@gmail.com">
          kelleyyu66@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <p className={styles.small}>Designed and built by Kelley Yu, 2026.</p>
      </div>
    </footer>
  )
}
