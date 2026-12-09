import SectionNav from '../components/SectionNav'
import useDocumentTitle from '../hooks/useDocumentTitle'
import PlantBasedScene from '../components/PlantBasedScene'
import { NextProject } from '../components/CaseStudyParts'
import feedback from '../assets/plant-based/feedback.png'
import detailedRecording from '../assets/plant-based/recording-detailed.mp4'
import detailedPoster from '../assets/plant-based/recording-detailed-poster.jpg'
import rtjPoster from '../assets/rtj/travel-blend-poster.webp'
import base from '../styles/caseStudy.module.css'
import styles from './PlantBased.module.css'

/*
 * The challenge, written up short: the same head as the other case studies —
 * title, standfirst, the facts, the app running in its phone — then a paragraph
 * on what happened and one of the winners' messages afterwards. There is no reading
 * rail, because there are no sections yet for it to step through.
 */
export default function PlantBased() {
  useDocumentTitle('Saving 490 kg of emissions by launching a 7-day plant-based challenge — Kelley Yu')

  return (
    <article className={base.page}>
      <header className={`${base.col} ${base.hero}`}>
        <p className={base.kicker}>Personal project · Mobile app · 2026</p>
        <h1 className={base.title}>Saving 490 kg of emissions by launching a 7‑day plant-based challenge</h1>
        <p className={base.subtitle}>
          A shipped mobile app using gamification techniques for my cohort to try plant-based eating.
        </p>
        <dl className={base.meta}>
          <div>
            <dt>Role</dt>
            <dd>Project lead, prototype lead</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>July – August 2026</dd>
          </div>
          <div>
            <dt>Contributions</dt>
            <dd>
              Content strategy, illustration, information architecture, AI prototyping, participant
              recruitment
            </dd>
          </div>
          <div>
            <dt>Impact</dt>
            <dd>
              490 kg of CO2 equivalent emissions saved! 🎉
              <br />≈ 1,225 fewer miles driven
              <br />≈ 19,588 showers saved
            </dd>
          </div>
        </dl>
      </header>

      <div className={`${base.wide} ${styles.heroArt}`}>
        <PlantBasedScene
          className={styles.scene}
          recording={detailedRecording}
          poster={detailedPoster}
        />
      </div>

      <p className={`${base.col} ${base.copy} ${styles.summary}`}>
        I led a 7-day plant-based eating challenge for my design cohort, using streaks, progress
        tracking, social comparison, and a leaderboard to help participants stay motivated. I built the
        app in Claude Code in one week, partnered with a design engineer and an illustrator, and
        recruited 21 participants.
      </p>
      <p className={`${base.col} ${base.copy} ${styles.summaryNext}`}>
        Using participants’ reported eating habits before and during the
        challenge, we estimated that their dietary changes avoided 490 kg of CO₂e emissions. 🌱
      </p>

      {/* the 3rd place winner, in the cohort's Slack once it was over */}
      <img
        className={styles.feedback}
        src={feedback}
        alt="A participant's Slack message: “you guys ate down w this app it’s soo cute and easy to use 💚”, with reactions from other participants"
        width={970}
        height={192}
        loading="lazy"
      />

      <NextProject
        className={base.col}
        to="/work/road-trip-jam"
        title="Making road trips collaborative with Google Maps"
        image={rtjPoster}
      />
      {/* no sections to list on this one, only the way back home */}
      <SectionNav sections={[]} />
    </article>
  )
}
