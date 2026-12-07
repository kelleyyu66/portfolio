import useDocumentTitle from '../hooks/useDocumentTitle'
import PlantBasedScene from '../components/PlantBasedScene'
import { NextProject } from '../components/CaseStudyParts'
import rtjPoster from '../assets/rtj/travel-blend-poster.webp'
import base from '../styles/caseStudy.module.css'
import styles from './PlantBased.module.css'

/*
 * The challenge, written up as far as it goes: the same head as the other case
 * studies — title, standfirst, the facts, the artwork — and then a line saying
 * the rest is on its way. There is no reading rail, because there are no
 * sections yet for it to step through.
 */
export default function PlantBased() {
  useDocumentTitle('Saving 490 kg of emissions by launching a 7-day plant-based challenge — Kelley Yu')

  return (
    <article className={base.page}>
      <header className={`${base.wide} ${base.hero}`}>
        <div className={base.heroText}>
          <h1 className={base.title}>Saving 490 kg of emissions by launching a 7-day plant-based challenge</h1>
          <p className={base.subtitle}>
            A weeklong challenge for my cohort to try plant-based eating in order to combat AI’s
            environmental footprint.
          </p>
        </div>
        <hr className={base.rule} />
        <dl className={base.meta}>
          <div>
            <dt>Role</dt>
            <dd>
              Project lead
              <br />
              Prototype lead
            </dd>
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
              <br />≈ 19,588 showers of water saved
            </dd>
          </div>
        </dl>
      </header>

      <div className={`${base.wide} ${styles.heroArt}`}>
        <PlantBasedScene />
      </div>

      <p className={`${base.col} ${styles.comingSoon}`}>Coming soon!</p>

      <NextProject
        className={base.wide}
        to="/work/road-trip-jam"
        title="Making road trips collaborative with Google Maps"
        image={rtjPoster}
      />
    </article>
  )
}
