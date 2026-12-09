import { useEffect } from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle'
import Lightbox from '../components/Lightbox'
import SectionNav from '../components/SectionNav'
import type { NavSection } from '../components/SectionNav'
import { LoopVideo, NextProject, PullQuote, SectionHead } from '../components/CaseStudyParts'
import journeyMap from '../assets/playbook/journey-map.webp'
import matrix from '../assets/playbook/prioritization-matrix.webp'
import heroHome from '../assets/playbook/hero-home.webp'
import heroCompetitors from '../assets/playbook/hero-competitors.webp'
import modelAnnotated from '../assets/playbook/model-annotated.webp'
import stepFlow from '../assets/playbook/step-flow.mp4'
import stepFlowPoster from '../assets/playbook/step-flow-poster.webp'
import modelFinal from '../assets/playbook/model-final.mp4'
import modelFinalPoster from '../assets/playbook/model-final-poster.webp'
import privateWorkspace from '../assets/playbook/private-workspace.mp4'
import privateWorkspacePoster from '../assets/playbook/private-workspace-poster.webp'
import competitiveLandscape from '../assets/playbook/competitive-landscape.webp'
import logoBeforeAfter from '../assets/playbook/logo-before-after.webp'
import finalScreens from '../assets/playbook/final-screens.webp'
import recoolitHero from '../assets/recoolit/hero.webp'
import base from '../styles/caseStudy.module.css'
import styles from './Playbook.module.css'

/*
 * Playbook, migrated from the old portfolio. It follows the Road Trip Jam page:
 * the same measures, the same band of water under the design work, the same
 * rail along the bottom. The hero artwork is still a blank placeholder.
 *
 * The beats run background → research → process → finals → reflections. The
 * explorations are the story here, so they come before the finished screens.
 */
/* hidden for now; flip to true to bring "Design exploration #3" back */
const SHOW_EXPLORATION_3 = false

const SECTIONS: NavSection[] = [
  { id: 'background', label: 'Background' },
  { id: 'research', label: 'Research' },
  { id: 'design-process', label: 'Design process' },
  { id: 'final-designs', label: 'Final designs' },
  { id: 'reflections', label: 'Reflections' },
]

export default function Playbook() {
  useDocumentTitle('Designing an AI tool to help investors get deals done faster — Kelley Yu')

  useEffect(() => {
    /* this case study reads on plain white rather than the sand everything
       else is drawn on; the token carries the footer and the rail with it */
    document.body.dataset.ground = 'white'
    return () => {
      delete document.body.dataset.ground
    }
  }, [])

  return (
    <article className={base.page}>
      <header id="background" className={`${base.col} ${base.hero} ${base.anchor}`}>
        <p className={base.kicker}>Playbook M&amp;A · B2B SaaS · 2023–2024</p>
        <h1 className={base.title}>Designing an AI tool to help investors get deals done 50% faster</h1>
        <p className={base.subtitle}>
          Closing deals is hard. M&amp;A professionals spend 80+ hours a week on manual tasks.
          Playbook is an early-stage B2B startup using AI to streamline company evaluation and deal
          execution for investors.
        </p>
        <dl className={base.meta}>
          <div>
            <dt>Role</dt>
            <dd>Founding product designer (contract)</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>Aug 2023–Mar 2024</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>Founder, PM, engineer, designer</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>Strategy, research, UX/UI</dd>
          </div>
        </dl>
      </header>

      {/* the before-and-after, together on one quiet panel at the imagery width */}
      <div className={`${base.wide} ${base.heroMedia} ${styles.heroPanel}`}>
        <p className={`${styles.pair} ${styles.heroPair} ${styles.heroLabels}`}>
          <span>Before</span>
          <span>After</span>
        </p>
        <img className={styles.heroShot} data-zoom src={heroHome} alt="The company profile before, on a dark sidebar with dense running text, and after, laid out in cards with a capital-raised chart and recent news" width={2400} height={629} />
        <img className={styles.heroShot} data-zoom src={heroCompetitors} alt="The competitor research before, a page of bar charts and long text, and after, a competitive landscape table with filters and similarity scores" width={2400} height={629} loading="lazy" />
      </div>

      <div className={base.sections}>
        <section className={`${base.col} ${base.intro}`}>
          <div className={styles.whatIDid}>
            <p className={base.eyebrow}>What I did</p>
            <ul className={styles.contributions}>
              <li>Led user research that identified workflow and adoption barriers</li>
              <li>
                Redesigned the web app's information architecture and interface
              </li>
              <li>
              Shaped product direction to set Playbook apart from competitors
              </li>
              <li>
                Designed and partnered with engineer to ship Playbook AI chat bot
              </li>
            </ul>
          </div>
        </section>

        <section className={`${base.wide} ${styles.spaced}`}>
          <div className={`${styles.textCol} ${base.block}`}>
            <SectionHead
              eyebrow="The problem"
              heading="Early interest, but not enough value to pay for."
            />
            <p className={base.copy}>
              Playbook had early user interest, but the platform didn’t add enough value for users
              to want to pay for it. Interviews showed it needed something more to set it apart from
              competitors, and that the website itself read as{' '}
              <strong>clunky and hard to scan</strong>.
            </p>
          </div>
        </section>

        {/* the journey map and the matrix side by side, as wide as the before-and-after screens */}
        <figure className={`${base.figure} ${base.xwide} ${styles.mapPair}`}>
          <div className={styles.mapPairImages}>
            <img className={base.figureImage} data-zoom src={journeyMap} alt="A customer journey map across pre-deal, deal is live and valuation, with rows for user actions, goals, tools, pain points and opportunities" width={1600} height={1134} loading="lazy" />
            <img className={base.figureImage} data-zoom src={matrix} alt="A two-by-two of opportunities plotted by effort against value, sorted into do now, do next, do later and don’t do" width={1600} height={1129} loading="lazy" />
          </div>
          <figcaption>
            I mapped the deal process end to end so the team could zoom out and identify the main
            points of friction. I then used a prioritization matrix to advise the founder on which
            openings to take first.
          </figcaption>
        </figure>

        <section id="research" className={`${base.col} ${base.block} ${base.tight} ${base.anchor}`}>
          <p className={base.eyebrow}>What the research said</p>
          <ul className={base.insights}>
            <li className={base.insight}>
              <p>
                <strong>Established workflows:</strong> Participants relied on familiar tools like Excel and were reluctant to switch. 
              </p>
            </li>
            <li className={base.insight}>
              <p>
                <strong>Privacy concerns:</strong> Participants questioned how AI would handle sensitive deal documents.
              </p>
            </li>
            <li className={base.insight}>
              <p>
                <strong>Information overload:</strong> Participants described the interface as cluttered and hard to scan.
              </p>
            </li>
          </ul>
        </section>

        <PullQuote className={base.col} attribution="—Associate, venture capital firm">
          “The interface is a bit hard to scan, and doesn't add much more than Crunchbase or Pitchbook.”
        </PullQuote>

        {/* ---------- the explorations ---------- */}
        <section id="design-process" className={`${styles.exploration} ${base.anchor}`}>
          <div className={`${base.col} ${base.block}`}>
            <SectionHead
              eyebrow="Design exploration #1"
              heading="Designing a seamless modeling workflow"
            />
            <p className={base.copy}>
              Our hypothesis was that users needed something to automate their Excel models that would
              save them hours. I designed a tool within Playbook's platform to test our hypothesis.
            </p>
          </div>

          <figure className={styles.art}>
            <p className={styles.artLabel}>Ver 1—Import and export</p>
            <img className={base.figureImage} data-zoom src={modelAnnotated} alt="The transaction model, annotated: the Export to Excel button users dropped off before reaching, ownership pie charts that made changes hard to compare between investors, and an input flow that left users unsure where to start" width={2480} height={1446} loading="lazy" />
          </figure>

          <p className={`${base.col} ${base.copy}`}>
            For the second iteration, I decided to simplify the complex user flow by testing a
            step-flow approach, segmenting it into smaller, more manageable steps. I hypothesized
            that the use of progressive disclosure would help reduce cognitive load.
          </p>

          <figure className={`${styles.art} ${styles.mid} ${styles.framed}`}>
            <p className={styles.artLabel}>Ver 2—Step flow</p>
            <LoopVideo
              src={stepFlow}
              poster={stepFlowPoster}
              label="The same model broken into six steps, from reading the cap table through transaction type, entry assumptions, investment detail and exit assumptions, before the model is built"
              width={1590}
              height={900}
            />
          </figure>

          <p className={`${base.col} ${base.copy}`}>
            Progressive disclosure cut the cognitive load, but users abandoned the long process
            halfway through and still reached for Excel, the tool they were more familiar with.
          </p>

          <figure className={`${styles.art} ${styles.mid} ${styles.beat} ${styles.framed}`}>
            <p className={styles.artLabel}>Final—Excel plug-in</p>
            <LoopVideo
              src={modelFinal}
              poster={modelFinalPoster}
              label="The plug-in running inside Excel: a cap table is highlighted, exit assumptions entered, and the waterfall written back into the sheet"
              width={1280}
              height={686}
            />
          </figure>

          <p className={`${base.col} ${base.copy}`}>
            Rather than moving users off Excel, I proposed meeting them inside it, with an
            AI-powered Excel plug-in.
          </p>

          <PullQuote className={base.col} attribution="—Associate, private equity firm">
            “This is super helpful for sense checking my work and for when I need to know
            distributions quickly. I do think we need more automated
            spreadsheets—it doesn’t make sense how manual a lot of this is!”
          </PullQuote>
        </section>

        <section className={styles.exploration}>
          <div className={`${base.col} ${base.block}`}>
            <SectionHead
              eyebrow="Design exploration #2"
              heading="Integrating an AI chat bot for quick but reliable answers"
            />
            <p className={base.copy}>
              While we could have changed the underlying technology to use on-premise software or
              create AI sandboxes, they were expensive to implement, and we needed to test and move
              quickly as an early-stage startup. I borrowed a pattern users already knew as private
              — incognito, or dark mode — to signal a private workspace.
            </p>
          </div>

          <figure className={`${styles.art} ${styles.narrow}`}>
            <p className={styles.artLabel}>Private workspace mode</p>
            <LoopVideo
              src={privateWorkspace}
              poster={privateWorkspacePoster}
              label="The company profile turning from light to dark as private workspace mode is switched on"
              width={900}
              height={854}
            />
          </figure>

          <div className={base.col}>
            <p className={base.copy}>
              The private workspace saw an increase in feature users. However, users
              were still wary of an AI chat that stored data in the cloud, and competitors
              had shipped stronger document readers in the meantime, so we dropped the feature and
              moved AI elsewhere.
            </p>
          </div>
        </section>

        {/* hidden for now: the UI and logo redesign (gradient, competitive landscape,
            logo before-and-after). Flip SHOW_EXPLORATION_3 to true to bring it back. */}
        {SHOW_EXPLORATION_3 && (
          <section className={styles.exploration}>
            <div className={`${base.col} ${base.block}`}>
              <SectionHead
                eyebrow="Design exploration #3"
                heading="Making company data easier to scan"
              />
              <p className={base.copy}>
                I started with gradient backgrounds and a glassmorphism effect to suit the AI
                features. Users called it “cool, but slightly distracting”. I opted for simpler UI,
                keeping the gradient and pops of color in areas like the data visualizations, logos,
                AI features, and buttons.
              </p>
            </div>

            <figure className={styles.art}>
              <p className={`${styles.pair} ${styles.landscapePair}`}>
                <span>First iteration</span>
                <span>Final iteration</span>
              </p>
              <img className={base.figureImage} data-zoom src={competitiveLandscape} alt="The competitive landscape before and after, annotated: the gradient background and table rules removed, a grayscale palette, the gradient kept for AI, and zebra rows added" width={2480} height={994} loading="lazy" />
            </figure>

            <div className={base.col}>
              <p className={base.copy}>
                I also redesigned Playbook’s logo, using the gradient as its unique brand color to
                represent AI technology and differentiate it from competitors with an older UI.
              </p>
            </div>

            <figure className={`${styles.art} ${styles.small}`}>
              <img className={`${base.figureImage} ${styles.flat}`} data-zoom src={logoBeforeAfter} alt="The old Playbook wordmark beside the new one, annotated: two font styles with different cap heights, replaced by a vector P inside a book" width={1448} height={315} loading="lazy" />
            </figure>
          </section>
        )}

        <section id="final-designs" className={`${styles.exploration} ${base.anchor}`}>
          <div className={base.col}>
            <SectionHead
              eyebrow="Final designs"
            />
          </div>
          <figure className={styles.art}>
            <img className={base.figureImage} data-zoom src={finalScreens} alt="Six screens of the redesigned platform: search, the company overview and financials, product detail, customer case studies, the competitive landscape and the market summary" width={2200} height={1646} loading="lazy" />
            <figcaption className={styles.artNote}>
              The redesigned platform, end to end.
            </figcaption>
          </figure>
        </section>

        <section id="reflections" className={`${base.col} ${base.block} ${base.anchor}`}>
          <SectionHead eyebrow="Impact" heading="25% more engagement, and the first paying users" />
          <p className={base.copy}>
            The design work has driven a <strong>25% increase in user engagement</strong>, and the
            Excel plug-in has brought in <strong>8 paying users</strong> so far. The qualitative
            feedback has been warm too, particularly on the plug-in and the competitor mapping tool.
          </p>
        </section>

        <section className={base.learningsSection}>
          <div className={`${base.col} ${base.block} ${base.tight}`}>
            <p className={base.eyebrow}>Learnings</p>
            <div className={base.learnings}>
              <div>
                <h2 className={base.heading}>Stay flexible</h2>
                <p className={base.copy}>
                  Being able to drop an idea quickly and pivot when it doesn’t land is critical in a product's early stages.
                </p>
              </div>
              <div>
                <h2 className={base.heading}>Prioritization is key</h2>
                <p className={base.copy}>
                  I worked closely with the PM to determine which problems are
                  worth solving, and in what order.
                </p>
              </div>
              <div>
                <h2 className={base.heading}>Engage with early users</h2>
                <p className={base.copy}>
                  Finding product market fit is hard. Capturing a specific user group's interest and focusing on solving their needs first will help with gaining early adopters. The plug-in came from listening to people who
                  refused to leave their spreadsheet.
                </p>
              </div>
            </div>
          </div>
        </section>

        <p className={`${base.col} ${base.thanks}`}>Thank you for reading!</p>

        <NextProject
          className={base.col}
          to="/work/recoolit"
          title="Taking a climate startup from survival to growth"
          image={recoolitHero}
        />
      </div>

      <SectionNav sections={SECTIONS} />
      <Lightbox />
    </article>
  )
}
