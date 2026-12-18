import { useEffect } from 'react'
import type { ReactNode } from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle'
import HeroTravelBlend from '../components/HeroTravelBlend'
import IceCreamStack from '../components/IceCreamStack'
import IdeaMatrix from '../components/IdeaMatrix'
import Lightbox from '../components/Lightbox'
import SectionNav from '../components/SectionNav'
import { NextProject } from '../components/CaseStudyParts'
import playbookHeroPoster from '../assets/playbook/hero-animation-poster.webp'
import type { NavSection } from '../components/SectionNav'
import navCompare from '../assets/rtj/nav-compare.webp'
import problemCar from '../assets/rtj/problem-car-2.webp'
import posterA from '../assets/rtj/poster-a.webp'
import posterB from '../assets/rtj/poster-b.webp'
import iconCollaborative from '../assets/rtj/icon-collaborative.webp'
import iconTrust from '../assets/rtj/icon-trust.webp'
import iconSpontaneous from '../assets/rtj/icon-spontaneous.webp'
import iconMagic from '../assets/rtj/icon-magic.webp'
import iceCreamModel from '../assets/rtj/ice-cream-model.webp'
import dd1Ver1 from '../assets/rtj/dd1-ver1.webp'
import dd1Ver2 from '../assets/rtj/dd1-ver2.webp'
import googleTeam from '../assets/rtj/google-team.webp'
import base from '../styles/caseStudy.module.css'
import styles from './RoadTripJamV1.module.css'

/* the four beats the bottom rail steps through, in page order */
const SECTIONS: NavSection[] = [
  { id: 'background', label: 'Background' },
  { id: 'research', label: 'Research' },
  { id: 'final-designs', label: 'Final designs' },
  { id: 'reflections', label: 'Reflections' },
]


/*
 * Figma 787:2018. The two quiz attempts that came before the Travel Blend, as a
 * card between the first and second rows of the final designs — the onboarding
 * is what the first row opens with, so the iterations belong next to it rather
 * than in a design-process section of their own.
 */
/* hidden for now; flip to true to bring the two quiz versions back */
const SHOW_ONBOARDING_ITERATIONS = false

const ONBOARDING_ITERATIONS = (
  <section className={styles.iterationsCard}>
    <h3 className={styles.eyebrow}>Iterations for onboarding</h3>
    <div className={styles.iterationsBlocks}>
      <div className={styles.iterationsBlock}>
        <h4 className={styles.subheading}>Ver 1 – Personality Quiz</h4>
        <p className={styles.copy}>
          In order to help friend groups make better decisions on the road, I originally thought of a fun
          personality quiz as a way to enter the jam. However, a participant found the 10-screen quiz too long
          and the answers too limiting.
        </p>
        <img
          className={styles.iterationsShot}
          src={dd1Ver1}
          alt="Three quiz screens: what makes you pull over, how long you can sit in the car, and the crew passport they add up to"
          width={854}
          height={594}
          loading="lazy"
        />
      </div>
      <div className={styles.iterationsBlock}>
        <h4 className={styles.subheading}>Ver 2 – Slider Quiz</h4>
        <p className={styles.copy}>
          I used Cursor to quickly mock up the same quiz but using sliders instead. These added nuance, but
          still required too much effort to complete. I decided to replace the quiz altogether with an opt-in
          flow in which Gemini uses existing travel history to personalize recommendations for the group.
        </p>
        <img
          className={styles.iterationsShot}
          src={dd1Ver2}
          alt="Three slider screens: travel style, basic needs, and the Road Trip Passport they produce"
          width={838}
          height={580}
          loading="lazy"
        />
      </div>
    </div>
  </section>
)

// The first version of the Google Maps study (Figma 380:43), unlisted at
// /work/road-trip-jam-v1 since the redesign (Figma 875:2849) took its place.
// One-off page: the shared CaseStudy template still serves the
// other three projects.
export default function RoadTripJamV1() {
  useDocumentTitle('Making road trips collaborative with Google Maps — Kelley Yu')

  // the earlier version of the study, kept at its own URL but linked from
  // nowhere: ask search engines to leave it out too
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  return (
    <article className={styles.page}>
      <header id="background" className={`${base.col} ${base.hero} ${styles.anchor}`}>
        <p className={base.kicker}>Google Maps · UW MHCI+D capstone · 2026</p>
        <h1 className={base.title}>Making road trips collaborative with Google Maps</h1>
        <p className={base.subtitle}>
          Working with Google Maps to integrate Gemini into the platform for a collaborative road trip experience.
        </p>
        <dl className={base.meta}>
          <div>
            <dt>Role</dt>
            <dd>Product designer</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>Feb–Aug 2026</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>Kelley Yu, Winnie Cheng, Rakshit Keswani, Josephine Waliman</dd>
          </div>
          <div>
            <dt>My Contributions</dt>
            <dd>Feature prioritization, concept testing, prototyping, motion design</dd>
          </div>
        </dl>
      </header>

      <div className={`${styles.col} ${base.heroMedia}`}>
        <HeroTravelBlend />
      </div>

      <div className={styles.sections}>
        <section className={`${styles.col} ${styles.intro}`}>
          <p className={styles.lede}>
            In a world competing for our attention, road trips invite us to slow down and be present. In partnership with Google Maps, our team explored how Gemini could help Gen Z friends find "<strong>magic</strong>" on road trips—an unexplored area for the company. 
            <br />
            <br />
            We focused on <strong>young adults aged 18-24</strong>, as their evolving brand preferences were an opportunity to help Google Maps to build early loyalty.
          </p>
        </section>

        <section className={`${styles.col} ${styles.block}`}>
          <SectionHead eyebrow="The opportunity" heading="Taking Google Maps beyond A → B" />
          <p className={styles.copy}>
            Google Maps helps millions of people navigate from point A to point B, but it doesn’t account for
            what makes road trips special: a flexible itinerary, spontaneous discoveries, and human connection.
          </p>
          <figure className={styles.navCompare}>
            <img
              src={navCompare}
              alt="Everyday navigation: a straight dotted route from A to B. Road trip navigation: a wandering route that loops through stops A to E."
              width={731}
              height={297}
            />
          </figure>

        </section>

        <section className={`${styles.col} ${styles.block}`}>
          <SectionHead eyebrow="The problem" heading="Road trips are collaborative and fluid, but the tools are not, making decision-making on the road slow and challenging." />
          <p className={styles.copy}>
            Road trippers are juggling apps across multiple phones, coordinating different preferences, and
            constantly negotiating what to do next while trying not to miss an exit.
          </p>
          <figure className={styles.figure}>
            <img className={styles.figureImage} src={problemCar} alt="Four friends in a car, each on their own phone: the driver trying to focus on the road, one adding Cafe #1 as a stop on the driver’s phone, one reading aloud reviews for Cafe #1, and one still looking up Cafes #2 to #5" width={680} height={409} />
            <figcaption>Image generated by Gemini — I swear I’m a safe driver!</figcaption>
          </figure>
        </section>

        <section id="research" className={`${styles.wide} ${styles.funFinding} ${styles.anchor}`}>
          <div className={styles.funFindingText}>
            <SectionHead eyebrow="Fun finding" heading="Recruiting Gen Z required thinking like Gen Z" level="h3" />
            <p className={styles.small}>
              I proposed putting up posters around UW’s campus to recruit our target audience. When responses
              were slow, I experimented with a more Gen-Z design that generated{' '}
              <strong>2x as many survey responses.</strong>
            </p>
          </div>
          <div className={styles.posters}>
            <figure className={styles.poster}>
              <figcaption>Poster A</figcaption>
              <img data-zoom src={posterA} alt="The first recruitment poster: a scenic road trip photo" width={200} height={283} />
            </figure>
            <figure className={styles.poster}>
              <figcaption>Poster B</figcaption>
              <img data-zoom src={posterB} alt="The Gen-Z recruitment poster: a meme-styled layout" width={200} height={283} />
            </figure>
          </div>
        </section>

        <section className={`${styles.col} ${styles.block} ${styles.tight}`}>
          <p className={styles.eyebrow}>Key insights from interviews</p>

          
          <ul className={styles.insights}>
            <li className={styles.insight}>
              <img src={iconCollaborative} alt="" width={26} height={24} />
              <p>
                Road trips are <strong>collaborative</strong>, but navigation tools treat the car like a{' '}
                <strong>single person</strong>.
              </p>
            </li>
            <li className={styles.insight}>
              <img src={iconSpontaneous} alt="" width={26} height={24} />
              <p>
                The best road trip moments are <strong>spontaneous</strong>, but spontaneity takes{' '}
                <strong>coordination</strong>.
              </p>
            </li>
            <li className={styles.insight}>
              <img src={iconTrust} alt="" width={24} height={24} />
              <p>
                Travelers trust <strong>friends and locals</strong> more than AI to recommend{' '}
                <strong>worth-it stops</strong>.
              </p>
            </li>
            <li className={styles.insight}>
              <img src={iconMagic} alt="" width={24} height={24} />
              <p>
                The magic of road trips lives in <strong>shared bonds</strong> and <strong>memories</strong>.
              </p>
            </li>
          </ul>
        </section>

 
          <PullQuote className={styles.col} attribution="—Interview Participant 3">
             “I trust recommendations from another person, 100 times over AI.”
           </PullQuote>

        <section className={styles.framework}>
          <div className={`${styles.col} ${styles.block}`}>
            <SectionHead eyebrow="From research to design" heading="Turning messy insights into a design framework" />
            <p className={styles.copy}>
              With nine research insights spanning the road-trip journey, I saw a need for a shared framework
              to guide our design decisions. I proposed organizing our findings around “MAGIC,” which then
              evolved into our <strong>Ice Cream Model of Road Trip Magic</strong>, inspired by a
              participant’s analogy:
            </p>
          </div>

          <PullQuote className={styles.col} attribution="—Interview Participant 8">
            “Those magical moments are great, but it’s like... the sprinkles, whereas
            the connections are the ice cream.”
          </PullQuote>

          <div className={styles.model}>
            <div className={styles.modelCard}>
            <p className={styles.cardTitle}>The Ice Cream Model of Road Trip Magic</p>
            <div className={styles.modelBody}>
              <img
                className={styles.modelImage}
                src={iceCreamModel}
                alt="An ice cream cone: sprinkles on a scoop in a waffle cone"
                width={242}
                height={460}
              />
              <span className={`${styles.modelRule} ${styles.modelRule1}`} />
              <span className={`${styles.modelRule} ${styles.modelRule2}`} />
              <span className={`${styles.modelRule} ${styles.modelRule3}`} />
              <dl className={styles.modelKey}>
                <div className={styles.modelItem1}>
                  <dt>
                    <span className={styles.sprinklesKey}>Sprinkles:</span> Spontaneous Discovery
                  </dt>
                  <dd>Unexpected detours and memorable moments</dd>
                </div>
                <div className={styles.modelItem2}>
                  <dt>
                    <span className={styles.scoopKey}>Ice Cream:</span> Human Connection
                  </dt>
                  <dd>Conversation, bonding, shared experiences</dd>
                </div>
                <div className={styles.modelItem3}>
                  <dt>
                    <span className={styles.coneKey}>Cone:</span> Support and Alignment
                  </dt>
                  <dd>Inclusive decision making, seamless coordination, driver support</dd>
                </div>
              </dl>
            </div>
          </div>
            <p className={styles.modelCaption}>
              The ice cream model became our design compass, ensuring that spontaneous discovery never came at
              the expense of group alignment or safety.
            </p>
          </div>
        </section>

        <section id="final-designs" className={`${styles.finals} ${styles.anchor}`}>
          {/* the head is on the stack's own measure, not the page's reading column,
              so the heading and the panels below it share a left edge */}
          <div className={styles.finalsHead}>
            <SectionHead eyebrow="Final designs" heading="Road Trip Jam: Planning and Discovering Together" />
          </div>
          <IceCreamStack interlude={SHOW_ONBOARDING_ITERATIONS ? ONBOARDING_ITERATIONS : undefined} />
        </section>

        <section id="reflections" className={`${styles.col} ${styles.block} ${styles.anchor}`}>
          <SectionHead eyebrow="Reception" heading="A fresh perspective for Google Maps" />
          <p className={styles.copy}>
            Road Trip Jam was met with very positive feedback from our Google Maps partners. They recognized its
            potential to reimagine an established product and saw opportunities for the experience to resonate
            beyond our Gen Z audience.
          </p>
          <figure className={styles.figure}>
            <img className={styles.figureImage} src={googleTeam} alt="The project team on a video call with the Google Maps partners" width={680} height={256} />
            <figcaption>The wonderful Google team + a newly-born Noogler!</figcaption>
          </figure>
        </section>

        <PullQuote className={styles.col} attribution="—Sr. Staff Design Manager @ Google">
          “It’s a fresh perspective on a very, frankly, old product.”
        </PullQuote>

        <section className={styles.learningsSection}>
          <div className={`${styles.col} ${styles.block} ${styles.tight}`}>
            <p className={styles.eyebrow}>Learnings</p>
            <div className={styles.learnings}>
              <div>
                <h2 className={styles.heading}>Design for the messy real world</h2>
                <p className={styles.copy}>
                  Going on our own road trips helped us uncover friction points and constraints we would’ve
                  missed otherwise—from the different needs of drivers and passengers to spotty cell service
                  and motion sickness from prolonged screen use.
                </p>
              </div>
              <div>
                <h2 className={styles.heading}>Show the right information at the right moment</h2>
                <p className={styles.copy}>
                  More information isn’t always better. We learned to simplify our shared itinerary and reveal
                  map details progressively as users zoomed in, keeping the interface useful without
                  overwhelming travelers on a relaxing road trip.
                </p>
              </div>
              <div>
                <h2 className={styles.heading}>Know when to let good ideas go</h2>
                <p className={styles.copy}>
                  Struggling to narrow down on our many ideas, we used 2x2s to help us focus. We evaluated each
                  idea on a scale of user effort vs. usefulness + magic.
                </p>
              </div>
            </div>
          </div>
          <div className={styles.matrix}>
            <IdeaMatrix />
          </div>
        </section>


        <NextProject
          className={styles.col}
          to="/work/playbook"
          title="Designing an AI tool to help investors get deals done faster"
          image={playbookHeroPoster}
        />
      </div>

      <SectionNav sections={SECTIONS} />
      <Lightbox />
    </article>
  )
}

function SectionHead({
  eyebrow,
  heading,
  level = 'h2',
  dark = false,
}: {
  eyebrow: string
  heading: string
  level?: 'h2' | 'h3'
  dark?: boolean
}) {
  const Heading = level
  return (
    <div className={styles.sectionHead}>
      <p className={`${styles.eyebrow} ${dark ? styles.eyebrowDark : ''}`}>{eyebrow}</p>
      <Heading className={level === 'h2' ? styles.heading : styles.subheading}>{heading}</Heading>
    </div>
  )
}

function PullQuote({
  children,
  attribution,
  width,
  className = '',
}: {
  children: ReactNode
  attribution: string
  width?: number
  className?: string
}) {
  return (
    <figure className={`${styles.quote} ${className}`}>
      <blockquote style={width ? { maxWidth: `calc(${width} * var(--s))` } : undefined}>{children}</blockquote>
      <figcaption>{attribution}</figcaption>
    </figure>
  )
}
