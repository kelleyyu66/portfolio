import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import Nav from './Nav'
import SiteHeader from './SiteHeader'
import Footer from './Footer'
import PaperFooter from './PaperFooter'
import usePaperStyle from '../hooks/usePaperStyle'
import styles from './Layout.module.css'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const main = useRef<HTMLElement>(null)
  /*
   * The last place announced. Holding the location rather than a "first time
   * through" flag makes this proof against an effect that runs twice on the
   * same route — which is exactly what StrictMode does on mount, and it would
   * otherwise take the cursor off the page the moment it loaded.
   */
  const announced = useRef<string | null>(null)
  const [announcement, setAnnouncement] = useState('')

  // the case studies and About are in the home page's paper style, footer and all
  const paper = pathname.startsWith('/work/') || pathname === '/about'
  usePaperStyle(paper)

  // a route change starts at the top, unless the link named an anchor
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (!target) {
      window.scrollTo(0, 0)
    } else {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }

    // the page loaded here: it is the one the reader asked for, and nothing
    // has moved for them to be told about
    const here = pathname + hash
    if (announced.current === null) {
      announced.current = here
      return
    }
    if (announced.current === here) return
    announced.current = here

    /*
     * Moving between routes swaps the page out underneath a screen reader
     * without the announcement a full page load would have made, so the reader
     * is left on the link they just followed with no word that anything
     * happened. Name the new page, and put the cursor at the head of it so that
     * reading and tabbing both carry on from the new content rather than from
     * wherever the old page left them.
     *
     * The page sets its own title before this runs — effects finish in the
     * children first — so document.title is already the new page's name.
     */
    setAnnouncement(document.title)

    const landing = target ?? main.current
    if (!landing) return
    // a heading or a section isn't focusable on its own account
    if (!landing.hasAttribute('tabindex')) landing.setAttribute('tabindex', '-1')
    landing.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <div className={styles.page}>
      {/*
       * First in the tab order: the nav and its work menu are five links deep,
       * and without this they stand between a keyboard or screen-reader user
       * and the page itself on every single route.
       */}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {/* the paper pages share the home page's header; the older pond pages keep theirs */}
      {paper ? <SiteHeader /> : <Nav />}
      <main id="main" className={styles.main} ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      {paper ? <PaperFooter /> : <Footer />}
      {/* where the new page's name is read out after a route change */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}
