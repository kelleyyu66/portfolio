import { useEffect, useRef, useState } from 'react'
import Frog from './Frog'
import WaterSurface from './WaterSurface'
import lily from '../assets/Lily_Left_Group.png'
import lilyStem from '../assets/Lily_Stem.png'
import koiLeft from '../assets/Koi_Left.png'
import koiRight from '../assets/Koi_Right.png'
import koiRipple from '../assets/Koi_Ripple.png'
import styles from './PaperFooter.module.css'

/* what the frog says, a new one each time the pointer comes back to it */
const SAYINGS = [
  'thanks for hopping by!',
  'you’re ribbiting company',
  'toad-ally glad you made it',
  'don’t be koi, say hello!',
  'water you waiting for?',
  'frog-et me not!',
  'lily-terally the end of the page',
]

/* the koi's lap round each other, in ms; it matches the CSS */
const KOI_SWIM_MS = 4600

/*
 * The footer of the home page and the case studies: the old home page's pond,
 * brought back as the bottom of every page, with the closing line, the email
 * and the credit floating on it in the middle.
 *
 * The water fades up out of the paper; the frog and the plants sit in front of
 * that fade, whole and opaque. The frog blinks, hops when clicked, and when
 * pointed at says
 * something punny in a single-line speech bubble, a different line each visit. The koi,
 * by the lotus leaf, circle each other once when the pointer finds them.
 */
export default function PaperFooter() {
  const [frogHovered, setFrogHovered] = useState(false)
  /* the next saying is picked as the pointer arrives, so the words never change while the bubble fades out */
  const [saying, setSaying] = useState(0)
  const visits = useRef(0)
  const onFrogHover = (hovering: boolean) => {
    if (hovering) {
      setSaying(visits.current % SAYINGS.length)
      visits.current += 1
    }
    setFrogHovered(hovering)
  }

  /* the koi's lap: started by the pointer, run to the end, not restarted until both are home */
  const [swimming, setSwimming] = useState(false)
  const swimTimer = useRef(0)
  const startSwim = () => {
    if (swimming || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setSwimming(true)
    swimTimer.current = window.setTimeout(() => setSwimming(false), KOI_SWIM_MS)
  }
  useEffect(() => () => clearTimeout(swimTimer.current), [])

  return (
    <footer className={styles.pond}>
      {/* the paper, washed over the top of the water, so the pond fades in below its wavy edge */}
      <span className={styles.wash} aria-hidden="true" />

      {/* the water: the pond's whole box, and the pointer that ripples it */}
      <WaterSurface />

      {/* decoration only: nothing here is content */}
      <div className={styles.stage} aria-hidden="true">
        <Frog className={`${styles.decor} ${styles.frog}`} onHoverChange={onFrogHover} hopOn="click" />
        <div className={styles.bubble} data-show={frogHovered || undefined}>
          {SAYINGS[saying]}
          <svg className={styles.tail} viewBox="0 0 22 16">
            <path d="M2 0.5 C 4 7, 2.5 12, 1 15.5 C 7 13, 12 9, 16 0.5" />
          </svg>
        </div>
        <img className={`${styles.decor} ${styles.lily}`} src={lily} alt="" />
        <div className={`${styles.decor} ${styles.koi}`} data-swim={swimming || undefined} onPointerEnter={startSwim}>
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
