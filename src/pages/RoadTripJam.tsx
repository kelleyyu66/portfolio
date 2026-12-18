import { useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import useInView from '../hooks/useInView'
import useDocumentTitle from '../hooks/useDocumentTitle'
import IdeaMatrix from '../components/IdeaMatrix'
import Lightbox from '../components/Lightbox'
import SectionNav from '../components/SectionNav'
import type { NavSection } from '../components/SectionNav'
import { NextProject } from '../components/CaseStudyParts'
import GoogleDots from '../components/roadtrip/GoogleDots'
import Polaroids from '../components/roadtrip/Polaroids'
import InspirationPile from '../components/roadtrip/InspirationPile'
import IceCreamModel from '../components/roadtrip/IceCreamModel'
import TripRoad from '../components/roadtrip/TripRoad'
import { PhoneVideo, ScreenVideo, VideoPanel } from '../components/roadtrip/Screens'
import playbookHeroPoster from '../assets/playbook/hero-animation-poster.webp'
import blendPoster from '../assets/rtj/travel-blend-poster.webp'
import gemsPoster from '../assets/rtj/hidden-gems-poster.webp'
import wrappedPoster from '../assets/rtj/wrapped-poster.webp'
import blendFlow from '../assets/rtj/travel-blend-flow.mp4'
import gemsFlow from '../assets/rtj/hidden-gems-flow.mp4'
import wrappedFlow from '../assets/rtj/wrapped-flow.mp4'
import itineraryFlow from '../assets/rtj/v2/itinerary-flow.mp4'
import itineraryPoster from '../assets/rtj/v2/itinerary-poster.webp'
import itineraryCalendar from '../assets/rtj/v2/itinerary-calendar.webp'
import itineraryDetailed from '../assets/rtj/v2/itinerary-detailed.webp'
import quizPersonality from '../assets/rtj/v2/quiz-personality.mp4'
import quizPersonalityPoster from '../assets/rtj/v2/quiz-personality-poster.webp'
import quizSlider from '../assets/rtj/v2/quiz-slider.mp4'
import quizSliderPoster from '../assets/rtj/v2/quiz-slider-poster.webp'
import posterA from '../assets/rtj/v2/poster-v1.webp'
import posterB from '../assets/rtj/v2/poster-v2.webp'
import googleTeam from '../assets/rtj/v2/google-team.webp'
import navRouteA from '../assets/rtj/v2/nav/nav-a-vector.svg'
import navPinA from '../assets/rtj/v2/nav/nav-a-pinA.svg'
import navPinB from '../assets/rtj/v2/nav/nav-a-pinB.svg'
import tripRoute1 from '../assets/rtj/v2/nav/nav-b-vector1.svg'
import tripRoute2 from '../assets/rtj/v2/nav/nav-b-vector2.svg'
import tripPin1 from '../assets/rtj/v2/nav/nav-b-pin1.svg'
import tripPin2 from '../assets/rtj/v2/nav/nav-b-pin2.svg'
import tripPin3 from '../assets/rtj/v2/nav/nav-b-pin3.svg'
import tripPin4 from '../assets/rtj/v2/nav/nav-b-pin4.svg'
import tripSparkleRing from '../assets/rtj/v2/nav/nav-b-v3.svg'
import tripSparkle from '../assets/rtj/v2/nav/nav-b-v4.svg'
import tripDetour from '../assets/rtj/v2/nav/nav-b-v5.svg'
import base from '../styles/caseStudy.module.css'
import styles from './RoadTripJam.module.css'

/* the four beats the side rail steps through, in page order */
const SECTIONS: NavSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The problem' },
  { id: 'research', label: 'Finding magic' },
  { id: 'framework', label: 'Framework' },
  { id: 'final-designs', label: 'The journey' },
  { id: 'reflections', label: 'Impact' },
  { id: 'learnings', label: 'Learnings' },
]

/*
 * Figma 875:2849 — the redesigned Google Maps study. The first version lives
 * on, unlisted, at /work/road-trip-jam-v1 (RoadTripJamV1).
 *
 * Everything sits on one 840px column (the file's), which scales with --s.
 */
export default function RoadTripJam() {
  useDocumentTitle('Google Maps Road Trip Jam — Kelley Yu')

  return (
    <article className={styles.page}>
      {/* ---------- hero ---------- */}
      <header id="overview" className={`${styles.col} ${styles.hero} ${styles.anchor}`}>
        <div className={styles.heroText}>
          <h1 className={styles.title}>Google Maps Road Trip Jam</h1>
          <p className={styles.subtitle}>
            In partnership with Google Maps, we explored how Gemini could make road trips more collaborative,
            spontaneous, and memorable.
          </p>
        </div>
        <ul className={styles.heroPhones}>
          <HeroPhone
            src={blendFlow}
            poster={blendPoster}
            alt="Joining Kelley’s Road Trip Jam to North Cascades"
            title="Plan together"
            body="Bring everyone’s ideas into one flexible itinerary"
          />
          <HeroPhone
            src={gemsFlow}
            poster={gemsPoster}
            alt="A saved list of hidden gems along the route, with a friend’s note on Maple Lake"
            title="Discover Together"
            body="Find worthwhile detours and coordinate stops without distracting the driver"
          />
          <HeroPhone
            src={wrappedFlow}
            poster={wrappedPoster}
            alt="A Road Trip Wrapped card surfacing on the map after the trip"
            title="Remember together"
            body="Relive the journey through an interactive, shareable story"
          />
        </ul>
      </header>

      <div className={styles.sections}>
        <dl className={`${styles.col} ${styles.meta}`}>
          <div>
            <dt>Role</dt>
            <dd>
              Product Designer
              <br />
              Project Lead
            </dd>
          </div>
          <div>
            <dt>Context</dt>
            <dd>
              UW MHCI+D Master’s Capstone,
              <br />
              Feb–August 2026
            </dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>
              Kelley Yu
              <br />
              Winnie Cheng
              <br />
              Rakshit Keswani
              <br />
              Josephine Waliman
            </dd>
          </div>
          <div>
            <dt>My Contributions</dt>
            <dd>
              Mobile Design
              <br />
              AI Personalization
              <br />
              Iterative Prototyping
              <br />
              Project Leadership
            </dd>
          </div>
        </dl>

        {/* ---------- problem and opportunity ---------- */}
        <section id="problem" className={`${styles.col} ${styles.block} ${styles.anchor}`}>
          <Head eyebrow="The problem" heading="Road trips are collaborative and fluid. The tools are not." />
          <p className={styles.copy}>
            From piecing together scattered plans to coordinating spontaneous stops and sorting through shared
            memories, travelers spend too much time managing the journey rather than experiencing it.
          </p>
        </section>

        <section className={`${styles.col} ${styles.block}`}>
          <Head eyebrow="The opportunity" heading="Taking Google Maps beyond A → B" />
          <NavCompare />
          <div className={styles.copyStack}>
            <p className={styles.copy}>
              Google Maps helps millions navigate to their destinations, but road trips are as much about the
              journey as they are about the destination. They’re a chance for us to slow down, explore, and connect
              with one another. Yet, coordinating a road trip often takes away from its magic.
            </p>
            <p className={styles.copy}>We partnered with Google Maps to explore how Gemini could change that.</p>
          </div>
          <aside className={styles.brief}>
            <p className={styles.eyebrow}>Design brief</p>
            <p className={styles.briefText}>
              Make AI + Maps a <span className={styles.magical}>magical</span> experience for those embarking on a
              road trip.
            </p>
          </aside>
        </section>

        {/* ---------- research ---------- */}
        <section id="research" className={`${styles.col} ${styles.heyGoogle} ${styles.anchor}`}>
          <div className={styles.centerHead}>
            <GoogleDots />
            <h2 className={styles.heading}>“Hey Google, so...what is magic?”</h2>
            <p className={styles.copy}>To find out, we hit the road.</p>
          </div>
          <Polaroids
            funFinding={
              <div className={styles.fun}>
                <p className={styles.eyebrow}>Fun finding</p>
                <p className={styles.funHeading}>Recruiting Gen Z required thinking like Gen Z</p>
                <p className={styles.funText}>
                  When responses to our campus posters were slow, I tried a more Gen-Z design. It brought in{' '}
                  <strong>2x as many survey responses.</strong>
                </p>
                <div className={styles.funPosters}>
                  <figure>
                    <img
                      src={posterA}
                      alt="The first recruitment poster: a scenic road trip photo"
                      width={893}
                      height={1264}
                      data-zoom
                    />
                    <figcaption>Before</figcaption>
                  </figure>
                  <figure>
                    <img
                      src={posterB}
                      alt="The Gen-Z recruitment poster: a meme-styled layout"
                      width={893}
                      height={1263}
                      data-zoom
                    />
                    <figcaption>After, 2x responses</figcaption>
                  </figure>
                </div>
              </div>
            }
          />
          <ul className={styles.stats}>
            <li>
              <span className={styles.statNumber}>9</span> Roadtripper interviews
            </li>
            <li>
              <span className={styles.statNumber}>2</span> Auto-ethnographic road trips
            </li>
            <li>
              <span className={styles.statNumber}>1</span> Travel creator / power user interview
            </li>
          </ul>
        </section>

        <section id="framework" className={`${styles.col} ${styles.block} ${styles.anchor}`}>
          <h2 className={styles.heading}>Turning messy insights into a design framework for magic.</h2>
          <p className={styles.copy}>
            With nine research insights spanning the road-trip journey, I saw a need for a shared framework to guide
            our design decisions. I proposed organizing our findings around “MAGIC,” which then evolved into our{' '}
            <strong>Ice Cream Model of Road Trip Magic</strong>, inspired by a participant’s analogy:
          </p>
        </section>

        <Quote attribution="—Interview Participant 8">
          “The memories are great, those specific magical moments. But it’s like... the sprinkles, whereas the
          connections are the ice cream.”
        </Quote>

        <div className={`${styles.col} ${styles.model}`}>
          <IceCreamModel />
        </div>


        {/* ---------- final designs, along the road ---------- */}
        <TripRoad
          head={
            <div id="final-designs" className={`${styles.col} ${styles.centerHead} ${styles.anchor}`}>
              <p className={styles.eyebrow}>Let’s hit the road</p>
              <h2 className={styles.heading}>Next Stop: North Cascades, WA</h2>
            </div>
          }
        >
          {/* pre-trip */}
          <section data-stop="0" className={`${styles.col} ${styles.block}`}>
            <Head eyebrow="Problem #1" heading="Pre-trip inspiration is scattered and siloed." />
            <p className={styles.copy}>
              Road trip inspiration is scattered across saved pins, Instagram Reels, group chats, and Google Docs.
              Putting together an itinerary requires constant cross-referencing, while AI-generated itineraries can
              feel generic and disconnected from the group’s interests.
            </p>
            <InspirationPile />
          </section>

          <section className={`${styles.col} ${styles.block}`}>
            <h3 className={styles.heading}>
              A shared itinerary made sense... but how much structure do travelers need?
            </h3>
            <p className={styles.copy}>
              We used AI to branch out and rapidly prototype different itinerary layouts, exploring the balance
              between detailed planning and flexibility.
            </p>
            <div className={styles.options}>
              <Option
                media={
                  <img
                    className={styles.optionShot}
                    src={itineraryCalendar}
                    alt="An itinerary laid out as a Google Calendar day, with timed blocks for each stop"
                    width={200}
                    height={434}
                    loading="lazy"
                    data-zoom
                  />
                }
                title="Google Calendar built into Maps"
                pros={['Helpful for type A planners and time-sensitive reservations']}
                cons={['Familiar UI, but may not match users’ mental model of Maps', 'Too rigid for spontaneous changes']}
              />
              <Option
                media={
                  <img
                    className={styles.optionShot}
                    src={itineraryDetailed}
                    alt="A detailed shared itinerary with a Gemini suggestion to move a beach visit earlier because of rain"
                    width={200}
                    height={431}
                    loading="lazy"
                    data-zoom
                  />
                }
                title="Detailed shared itinerary with live updates"
                pros={[
                  'Proactive AI suggestions help users anticipate disruptions',
                  'Clear visibility into driving times between stops',
                ]}
                cons={['Text-heavy, increasing cognitive load on the road', 'May not load when travelers are offline']}
              />
            </div>
          </section>

          <section className={`${styles.col} ${styles.block}`}>
            <h3 className={styles.heading}>Just enough structure, with room for spontaneity.</h3>
            <p className={styles.copy}>
              We prioritized flexibility and glanceability to help reduce reading time on the road. We decided to
              surface additional details when travelers click into individual stops, which they were naturally doing
              during testing.
            </p>
            <VideoPanel
              src={itineraryFlow}
              poster={itineraryPoster}
              label="The shared itinerary for North Cascades: a map of the route above a short, glanceable list of stops"
            />
          </section>

          <section className={`${styles.col} ${styles.block}`}>
            <Head eyebrow="Problem #2" heading="Different travel styles create friction on the road." />
            <p className={styles.copy}>
              Some travelers want to squeeze in as many stops as possible, while others prefer a slower pace. From
              dietary needs to travel pace, finding something that works for everyone often requires negotiation.
            </p>
          </section>

          <section className={`${styles.col} ${styles.block}`}>
            <h3 className={styles.heading}>How can we personalize the trip to everyone’s needs?</h3>
            <p className={styles.copy}>
              I initially designed a playful personality quiz to help Maps understand each traveler’s preferences
              while encouraging friends to invite one another to the Jam.
            </p>
            <div className={styles.options}>
              <Option
                media={
                  <ScreenVideo
                    className={styles.optionShot}
                    playOnHover
                    src={quizPersonality}
                    poster={quizPersonalityPoster}
                    label="The personality quiz: a Road Trip Passport, answered one multiple-choice question at a time"
                  />
                }
                title="V1 — Personality Quiz"
                pros={['Playful, engaging onboarding', 'Encourages organic sharing and friend invitations']}
                cons={['Participant found the 10-screen quiz too long', 'Fixed answers felt too limiting']}
              />
              <Option
                media={
                  <ScreenVideo
                    className={styles.optionShot}
                    playOnHover
                    src={quizSlider}
                    poster={quizSliderPoster}
                    label="The slider quiz: travelers drag a slider for each trait, like morning battery and detour energy"
                  />
                }
                title="V2 — Slider Quiz"
                pros={['Captures more nuanced preferences']}
                cons={['Still requires significant manual input', 'Adds friction before travelers can join the Jam']}
              />
            </div>
          </section>

          <section className={`${styles.col} ${styles.block}`}>
            <h3 className={styles.heading}>Final Design: Gemini-Powered Travel Blend</h3>
            <p className={styles.copy}>
              Instead of asking travelers to start from scratch, I designed an opt-in flow that lets Gemini draw from
              existing travel preferences, saved places, and trip history to curate recommendations for the whole
              group.
            </p>
            <VideoPanel
              src={blendFlow}
              poster={blendPoster}
              label="Joining a Road Trip Jam for North Cascades, then Gemini blending everyone’s travel preferences into one itinerary"
            />
          </section>

          {/* during the trip */}
          <section data-stop="1" className={`${styles.col} ${styles.block}`}>
            <Head eyebrow="Problem #3" heading="The best stops aren’t always the ones you planned." />
            <p className={styles.copy}>
              Spontaneous discoveries are part of road trip magic, but coordinating them can cause friction, and it’s
              hard to know what stops are worth the detour. Travelers trust recommendations from friends and locals
              much more than AI.
            </p>
            <Quote attribution="—Interview Participant 3" inline>
              “I trust recommendations from another person, 100 times over AI.”
            </Quote>
          </section>

          <section className={`${styles.col} ${styles.block}`}>
            <h3 className={styles.heading}>Hidden gems: discover through people</h3>
            <p className={styles.copy}>
              Worth-it spots marked by trusted friends and other travelers that pop up on your route. Find a hidden
              gem, and mark it on the map for the next traveler to find.
            </p>
            <VideoPanel
              src={gemsFlow}
              poster={gemsPoster}
              label="Hidden gems other travelers marked surfacing along the North Cascades route"
            />
          </section>

          <section className={`${styles.col} ${styles.block} ${styles.tight}`}>
            <h3 className={styles.heading}>But what about the driver?</h3>
            <div className={styles.driver}>
              <VoiceWave />
              <p className={styles.copy}>
                With context from the shared itinerary and Travel Blend, Ask Maps lets the driver participate in trip
                decisions through voice on CarPlay, without needing to interact with their phone.
              </p>
            </div>
          </section>

          {/* after the trip */}
          <section data-stop="2" className={`${styles.col} ${styles.block}`}>
            <Head
              eyebrow="Problem #4"
              heading="Every road trip ends in a story. With hundreds of photos in a shared album, the best moments end up getting lost."
            />
            <p className={styles.copy}>
              We took inspiration from Spotify Wrapped to create a Road Trip Wrapped - showing your route, trip stats,
              and chosen photos in an interactive, shareable recap.
            </p>
          </section>

          <section className={`${styles.col} ${styles.block}`}>
            <h3 className={styles.heading}>Road Trip Wrapped: A way to relive the trip</h3>
            <VideoPanel
              src={wrappedFlow}
              poster={wrappedPoster}
              label="A Road Trip Wrapped card surfacing on the map, opening into a story of the trip"
            />
          </section>
        </TripRoad>

        {/* ---------- the answer ---------- */}
        <section className={`${styles.col} ${styles.centerHead} ${styles.magic}`}>
          <GoogleDots />
          <p className={styles.magicAsk}>So, what is magic?</p>
          {/* one line at a time, each fading into the other; read whole by a screen reader */}
          <h2 className={`${styles.heading} ${styles.magicAnswer}`}>
            <span className="visually-hidden">Magic isn’t something AI creates. It’s something AI makes room for.</span>
            <span className={styles.magicLine} aria-hidden="true">
              Magic isn’t something AI creates.
            </span>
            <span className={styles.magicLine} aria-hidden="true">
              It’s something AI makes room for.
            </span>
          </h2>
          <p className={styles.copy}>
            With Road Trip Jam, you and your friends can spend less time coordinating, and more time discovering,
            connecting, and creating your next story together.
          </p>
        </section>

        {/* ---------- reflections ---------- */}
        <section id="reflections" className={`${styles.col} ${styles.block} ${styles.anchor}`}>
          <Head eyebrow="Impact & reception" heading="Participants and the Google team loved the fresh ideas" />
          <p className={styles.copy}>
            Road Trip Jam was met with very positive feedback from our testers and Google Maps partners. They
            recognized its potential to reimagine an established product and saw opportunities for the experience to
            resonate beyond our Gen Z audience.
          </p>
          <figure className={styles.figure}>
            <img
              className={styles.figureImage}
              src={googleTeam}
              alt="The project team on a video call with the Google Maps partners, one holding a newborn"
              width={1680}
              height={632}
              loading="lazy"
              data-zoom
            />
            <figcaption>The wonderful Google team + a newly-born Noogler!</figcaption>
          </figure>
        </section>

        <div className={`${styles.col} ${styles.quotes}`}>
          <Quote attribution="—Sr. Staff Design Manager @ Google" inline>
            “[Bringing users together] is really, to me, novel. We don’t normally think in Google Maps very much
            about… how people connect.”
          </Quote>
          <Quote attribution="—Participant 9, Concept Testing R2" inline>
            “This seems like it should exist in Google Maps already!”
          </Quote>
        </div>

        <section id="learnings" className={`${styles.col} ${styles.block} ${styles.anchor}`}>
          <p className={styles.eyebrow}>Learnings</p>
          <div className={styles.learnings}>
            <div>
              <h3 className={styles.subheading}>Design for the messy real world</h3>
              <p className={styles.copy}>
                Going on our own road trips helped us uncover friction points and constraints we would’ve missed
                otherwise—from the different needs of drivers and passengers to spotty cell service and motion
                sickness from prolonged screen use.
              </p>
            </div>
            <div>
              <h3 className={styles.subheading}>Show the right information at the right moment</h3>
              <p className={styles.copy}>
                More information isn’t always better. We learned to simplify our shared itinerary and reveal map
                details progressively as users zoomed in, keeping the interface useful without overwhelming travelers
                on a relaxing road trip.
              </p>
            </div>
            <div>
              <h3 className={styles.subheading}>Know when to let good ideas go</h3>
              <p className={styles.copy}>
                Struggling to narrow down on our many ideas, we used 2x2s to help us focus. We evaluated each idea on
                a scale of user effort vs. usefulness + magic.
              </p>
            </div>
          </div>
        </section>

        <div className={`${styles.col} ${styles.matrix}`}>
          <IdeaMatrix />
        </div>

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

function Head({ eyebrow, heading }: { eyebrow: string; heading: string }) {
  return (
    <div className={styles.head}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.heading}>{heading}</h2>
    </div>
  )
}

function Quote({
  children,
  attribution,
  inline = false,
}: {
  children: ReactNode
  attribution: string
  /** inside a section, rather than a block of the page in its own right */
  inline?: boolean
}) {
  return (
    <figure className={`${base.quote} ${styles.quote} ${inline ? '' : styles.col}`}>
      <blockquote>{children}</blockquote>
      <figcaption>{attribution}</figcaption>
    </figure>
  )
}

function HeroPhone({
  src,
  poster,
  alt,
  title,
  body,
}: {
  src: string
  poster: string
  alt: string
  title: string
  body: string
}) {
  return (
    <li className={styles.heroPhone}>
      <PhoneVideo src={src} poster={poster} label={alt} />
      <div className={styles.heroCaption}>
        <h2 className={styles.heroCaptionTitle}>{title}</h2>
        <p className={styles.copy}>{body}</p>
      </div>
    </li>
  )
}

function Option({
  media,
  title,
  pros,
  cons,
}: {
  media: ReactNode
  title: string
  pros: string[]
  cons: string[]
}) {
  return (
    <figure className={styles.option}>
      <div className={styles.optionMedia}>{media}</div>
      <figcaption className={styles.optionText}>
        <h4 className={styles.optionTitle}>{title}</h4>
        <ul className={styles.tradeoffs}>
          {pros.map((pro) => (
            <li key={pro} data-kind="pro">
              <span className="visually-hidden">Pro: </span>
              {pro}
            </li>
          ))}
          {cons.map((con) => (
            <li key={con} data-kind="con">
              <span className="visually-hidden">Con: </span>
              {con}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}


/*
 * Figma 887:3891. Everyday navigation against a road trip, each drawn on its
 * own little grid; positions are the file's, in pixels of that grid.
 */
function NavCompare() {
  return (
    <figure
      className={styles.navCompare}
      role="img"
      aria-label="Everyday navigation: a straight dotted route from A to B. Road trips: a wandering route through several stops, with an unexpected discovery and a change of plans along the way."
    >
      <div className={styles.navDiagram} style={{ '--dw': 194, '--dh': 200 } as CSSProperties}>
        <Art src={navRouteA} x={15.63 - 0.76} y={45.32 - 1.36} w={162.53 * 1.0094} h={92.2 * 1.0294} />
        <Art src={navPinA} x={1.56} y={92.2} w={28.13} h={45.32} />
        <Art src={navPinB} x={165.65} y={0} w={28.13} h={45.32} />
        <span className={styles.navLetter} style={pos(0, 142.2)}>A</span>
        <span className={styles.navLetter} style={pos(179.7, 48.5)}>B</span>
        <span className={styles.navCaption}>Everyday navigation</span>
      </div>
      <div className={styles.navDiagram} style={{ '--dw': 209, '--dh': 200 } as CSSProperties}>
        <Art src={tripRoute1} x={12.77} y={57 - 1.42} w={183.01 * 1.0038} h={92.36 * 1.0308} />
        <Art src={tripRoute2} x={63.84 - 1.02} y={36.76 - 1.03} w={127.68 * 1.0137} h={104.64 * 1.0193} />
        <Art src={tripPin1} x={0} y={108.14} w={25.54} h={41.14} />
        <Art src={tripPin2} x={51.07} y={57.07} w={25.54} h={41.14} />
        <Art src={tripPin3} x={116.33} y={65.58} w={25.54} h={41.14} />
        <Art src={tripPin4} x={183.01} y={24.44} w={25.54} h={41.14} />
        <Art src={tripSparkleRing} x={102.14} y={24.44} w={25.54} h={25.54} />
        <Art src={tripSparkle} x={106.4} y={28.7} w={17.02} h={17.02} />
        <Art src={tripDetour} x={180.17} y={120.91} w={22.7} h={22.7} />
        <span className={styles.navQuestion} style={pos(186.6, 122.5)}>?</span>
        <span className={styles.navNote} style={pos(51.6, 0)}>Unexpected discovery</span>
        <span className={styles.navNote} style={pos(144.1, 153.5)}>Change of plans</span>
        <span className={styles.navCaption}>Road trips</span>
      </div>
    </figure>
  )
}

function pos(x: number, y: number) {
  return { '--x': x, '--y': y } as CSSProperties
}

function Art({ src, x, y, w, h }: { src: string; x: number; y: number; w: number; h: number }) {
  return (
    <img
      className={styles.navArt}
      src={src}
      alt=""
      style={{ '--x': x, '--y': y, '--w': w, '--h': h } as CSSProperties}
    />
  )
}

/*
 * Ask Maps listening to the driver: a small voice wave, each bar on a loop
 * of its own length so it rises and falls like someone talking. Only moves
 * while on screen.
 */
const WAVE = [
  { a: 0.45, d: 1.82, o: -0.2 },
  { a: 0.8, d: 1.54, o: -0.7 },
  { a: 1, d: 2.03, o: -0.4 },
  { a: 0.7, d: 1.33, o: -0.1 },
  { a: 0.95, d: 1.75, o: -0.9 },
  { a: 0.6, d: 1.47, o: -0.5 },
  { a: 0.4, d: 1.89, o: -0.3 },
]

function VoiceWave() {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref)
  return (
    <span ref={ref} className={styles.wave} data-on={inView} aria-hidden="true">
      {WAVE.map((bar, i) => (
        <span
          key={i}
          style={{ '--a': bar.a, '--d': `${bar.d}s`, '--o': `${bar.o}s` } as CSSProperties}
        />
      ))}
    </span>
  )
}
