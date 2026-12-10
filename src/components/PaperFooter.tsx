import styles from './PaperFooter.module.css'

/*
 * The home page's footer: one line, the email, and a small credit, centred
 * under a hairline. Shared by the home page and the case studies, which are
 * in the same paper style.
 */
export default function PaperFooter() {
  return (
    <div className={styles.edge}>
      <footer className={styles.footer}>
        <p className={styles.line}>Let’s design a better future together.</p>
        <a className={styles.email} href="mailto:kelleyyu66@gmail.com">
          kelleyyu66@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <p className={styles.small}>Designed and built by Kelley Yu, 2026.</p>
      </footer>
    </div>
  )
}
