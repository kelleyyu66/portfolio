import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react'
import Frog from './Frog'
import WaterSurface from './WaterSurface'
import lily from '../assets/Lily_Left_Group.png'
import lilyStem from '../assets/Lily_Stem.png'
import koiLeft from '../assets/Koi_Left.png'
import koiRight from '../assets/Koi_Right.png'
import koiRipple from '../assets/Koi_Ripple.png'
import styles from './PaperFooter.module.css'
import { KOI, KOI_CANVAS, SWIM_MS, planSeats, swimKeyframes } from './koiSwim'

/* the second fish sets off a beat after the first */
const SECOND_FISH_DELAY = 220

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


/*
 * A gentle nudge for whatever the pointer touches on the water, as if poked:
 * it drifts a little way and floats back. Played on `transform`, so it adds to
 * the idle float (which runs on translate and rotate) instead of replacing it.
 */
const NUDGES = {
  // the frog: eased a few pixels to the left, then drifting home
  frog: [
    { transform: 'translateX(0)' },
    { transform: 'translateX(-4px) rotate(-0.6deg)', offset: 0.4 },
    { transform: 'translateX(0)' },
  ],
  // the pad: sliding side to side on the water, flat, and settling
  pad: [
    { transform: 'translateX(0)' },
    { transform: 'translateX(3px)', offset: 0.3 },
    { transform: 'translateX(-1.5px)', offset: 0.65 },
    { transform: 'translateX(0)' },
  ],
  // the tall leaf: one slow lean in the breeze and back
  leaf: [
    { transform: 'rotate(0deg)' },
    { transform: 'rotate(-2.2deg)', offset: 0.35 },
    { transform: 'rotate(1deg)', offset: 0.7 },
    { transform: 'rotate(0deg)' },
  ],
} satisfies Record<string, Keyframe[]>

const nudge = (el: Element | null, kind: keyof typeof NUDGES) => {
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  // a nudge still under way isn't restarted: a second poke mid-sway would jerk it back
  if (el.getAnimations().some((a) => a.id === 'nudge' && a.playState === 'running')) return
  const animation = el.animate(NUDGES[kind], { duration: kind === 'leaf' ? 3200 : 2400,
    easing: 'cubic-bezier(0.45, 0, 0.55, 1)', })
  animation.id = 'nudge'
}

type Pellet = { id: number; x: number; y: number; dx: number; dy: number; delay: number }

/*
 * The footer of the home page and the case studies: the old home page's pond,
 * brought back as the bottom of every page, with the closing line, the email
 * and the credit floating on it in the middle.
 *
 * The water fades up out of the paper; the frog and the plants sit in front of
 * that fade, whole and opaque. The frog blinks, hops when clicked, and when
 * pointed at says
 * something punny in a single-line speech bubble, a new line each visit and each click. The koi,
 * by the lotus leaf, swim over when clicked, with a few pellets of food
 * dropped where the click landed, fading once they have eaten. Pointing at the
 * frog, the pad or the leaf nudges it, and it floats back.
 */
export default function PaperFooter() {
  const [frogHovered, setFrogHovered] = useState(false)
  /* the next saying is picked as the pointer arrives, so the words never change while the bubble fades out */
  const [saying, setSaying] = useState(0)
  const visits = useRef(0)
  const nextSaying = () => {
    setSaying(visits.current % SAYINGS.length)
    visits.current += 1
  }
  const onFrogHover = (hovering: boolean) => {
    if (hovering) {
      nextSaying()
      nudge(stage.current?.querySelector(`.${styles.frog}`) ?? null, 'frog')
    }
    setFrogHovered(hovering)
  }

  const stage = useRef<HTMLDivElement>(null)

  /*
   * Feeding the koi: a click drops a small scatter of pellets where it landed,
   * and each fish swims its own curving path to them, nibbles, and swims home.
   * The swim runs to the end and can't restart until both are back; the
   * pellets are gone by the time they turn for home.
   */
  const fishRefs = useRef<(HTMLDivElement | null)[]>([])
  const [swimming, setSwimming] = useState(false)
  const [pellets, setPellets] = useState<Pellet[]>([])
  const swimTimer = useRef(0)
  const feed = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (swimming || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - box.left) / box.width) * 100
    const y = ((event.clientY - box.top) / box.height) * 100
    const now = Date.now()
    setPellets(
      Array.from({ length: 5 }, (_, i) => ({
        id: now + i,
        x,
        y,
        // a loose handful, each landing a little apart and a beat after the last
        dx: Math.round((Math.random() - 0.5) * 16),
        dy: Math.round((Math.random() - 0.5) * 10),
        delay: i * 60,
      })),
    )
    const scale = box.width / KOI_CANVAS.width
    const food: [number, number] = [(x / 100) * KOI_CANVAS.width, (y / 100) * KOI_CANVAS.height]
    const seats = planSeats(food)
    KOI.forEach((koi, i) => {
      fishRefs.current[i]?.animate(swimKeyframes(koi, seats[i], seats[1 - i].stop, scale), {
        duration: SWIM_MS,
        delay: i * SECOND_FISH_DELAY,
        fill: 'backwards',
      })
    })
    setSwimming(true)
    swimTimer.current = window.setTimeout(() => {
      setSwimming(false)
      setPellets([])
    }, SWIM_MS + SECOND_FISH_DELAY)
  }
  useEffect(
    () => () => {
      clearTimeout(swimTimer.current)
      fishRefs.current.forEach((el) => el?.getAnimations().forEach((a) => a.cancel()))
    },
    [],
  )

  return (
    <footer className={styles.pond}>
      {/* the paper, washed over the top of the water, so the pond fades in below its wavy edge */}
      <span className={styles.wash} aria-hidden="true" />

      {/* the water: the pond's whole box, and the pointer that ripples it */}
      <WaterSurface />

      {/* decoration only: nothing here is content */}
      <div ref={stage} className={styles.stage} aria-hidden="true">
        <Frog className={`${styles.decor} ${styles.frog}`} onHoverChange={onFrogHover} hopOn="click" onPoke={nextSaying} />
        <div className={styles.bubble} data-show={frogHovered || undefined}>
          {SAYINGS[saying]}
          <svg className={styles.tail} viewBox="0 0 22 16">
            <path d="M2 0.5 C 4 7, 2.5 12, 1 15.5 C 7 13, 12 9, 16 0.5" />
          </svg>
        </div>
        <img
          className={`${styles.decor} ${styles.lily}`}
          src={lily}
          alt=""
          onPointerEnter={(e) => nudge(e.currentTarget, 'pad')}
        />
        <div className={`${styles.decor} ${styles.koi}`} data-swim={swimming || undefined} onClick={feed}>
          <img className={styles.koiRipple} src={koiRipple} alt="" />
          {/* each fish turns about its own body as it swims */}
          {[koiLeft, koiRight].map((src, i) => (
            <div
              key={src}
              ref={(el) => {
                fishRefs.current[i] = el
              }}
              className={styles.fish}
              style={{
                transformOrigin: `${(KOI[i].home[0] / KOI_CANVAS.width) * 100}% ${(KOI[i].home[1] / KOI_CANVAS.height) * 100}%`,
              }}
            >
              <img className={i === 0 ? styles.koiLeft : styles.koiRight} src={src} alt="" />
            </div>
          ))}
          {pellets.map((p) => (
            <span
              key={p.id}
              className={styles.pellet}
              style={
                {
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  '--dx': `${p.dx}px`,
                  '--dy': `${p.dy}px`,
                  animationDelay: `${p.delay}ms`,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <img
          className={`${styles.decor} ${styles.lilyStem}`}
          src={lilyStem}
          alt=""
          onPointerEnter={(e) => nudge(e.currentTarget, 'leaf')}
        />
      </div>

      <div className={styles.words}>
        {/* the line glows orange round the pointer, only within the letters */}
        <p
          className={styles.line}
          onPointerEnter={(e) => e.currentTarget.setAttribute('data-glow', '')}
          onPointerLeave={(e) => e.currentTarget.removeAttribute('data-glow')}
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect()
            e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`)
            e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`)
          }}
        >
          Let’s build a more colorful future together.
        </p>
        <div className={styles.contact}>
          <a className={styles.email} href="mailto:kelleyyu.x@gmail.com">
            <span className={styles.address}>kelleyyu.x@gmail.com</span> <span className={styles.arrow} aria-hidden="true">↗</span>
          </a>
          {/* LinkedIn as a small line drawing, in the same ink and weight as the words */}
          <a
            className={styles.linkedin}
            href="https://linkedin.com/in/kelley-yu"
            target="_blank"
            rel="noreferrer"
            aria-label="Kelley Yu on LinkedIn"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <rect x="1.5" y="1.5" width="17" height="17" rx="4.5" />
              <path d="M6.2 8.6v5.4" />
              <circle cx="6.2" cy="6" r="0.5" />
              <path d="M9.4 14V8.6M9.4 11c0-1.5 1-2.5 2.3-2.5s2.1.9 2.1 2.4V14" />
            </svg>
          </a>
        </div>
        <p className={styles.small}>Designed and built by Kelley Yu, 2026.</p>
      </div>
    </footer>
  )
}
