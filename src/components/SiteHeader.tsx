import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import logo from '../assets/Logo.png'
import { RESUME_URL } from './Nav'
import styles from './SiteHeader.module.css'

type Props = {
  /**
   * The id of the element the header turns solid at: until that reaches the
   * top it stays clear (the home page's window shows through it). Without one,
   * it turns solid as soon as the page is scrolled at all.
   */
  solidFrom?: string
  className?: string
}

/*
 * The paper-style header, shared by the home page, the case studies and About:
 * the clover and three plain links, held at the top of the window. It starts
 * see-through, so nothing under it is cut by a band of colour, and its soft
 * paper ground fades in once there is writing to scroll beneath it.
 */
export default function SiteHeader({ solidFrom, className = '' }: Props) {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const target = solidFrom ? document.getElementById(solidFrom) : null
      // the header is about 82px tall; turn solid just before the target slides under it
      setSolid(target ? target.getBoundingClientRect().top <= 120 : window.scrollY > 24)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [solidFrom])

  return (
    <header className={`${styles.top} ${className}`} data-solid={solid || undefined}>
      {/* the clover, with its little tilt on hover */}
      <Link to="/" className={styles.logo} aria-label="Kelley Yu — home">
        <img src={logo} alt="" width={72} height={68} />
      </Link>
      <nav aria-label="Main" className={styles.nav}>
        <Link to="/#featured-projects">work</Link>
        <Link to="/about">about</Link>
        <a href={RESUME_URL} target="_blank" rel="noreferrer">
          resume ↗
        </a>
      </nav>
    </header>
  )
}
