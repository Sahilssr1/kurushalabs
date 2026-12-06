import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'
import { navigation, contact, socials } from '../../content/site'
import { useLenis } from './lenisContext'
import { EASE } from '../../lib/motion'
import './Header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  const lenis = useLenis()
  const location = useLocation()
  const toggleRef = useRef(null)
  const menuRef = useRef(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > 400 && y > prev + 2)
  })

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(location.pathname + location.hash)
  if (lastPath !== location.pathname + location.hash) {
    setLastPath(location.pathname + location.hash)
    if (open) setOpen(false)
  }

  // Lock scroll, trap focus and close on Escape while the menu is open.
  useEffect(() => {
    if (!open) return undefined
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const toggle = toggleRef.current

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key !== 'Tab' || !menuRef.current) return
      const items = [toggle, ...menuRef.current.querySelectorAll('a[href]')].filter(Boolean)
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lenis?.start()
      toggle?.focus({ preventScroll: true })
    }
  }, [open, lenis])

  const liveSocials = socials.filter((s) => s.href)
  // At the top of the home page the hero's large mark stands in for the logo.
  const atHomeTop = location.pathname === '/' && !scrolled && !open

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <motion.header
        className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''} ${atHomeTop ? 'is-home-top' : ''}`}
        animate={{ y: hidden && !open ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="header__inner container">
          <Link to="/" className="header__brand" aria-label="Kurusa Labs — home">
            <Logo decorative />
          </Link>

          <nav className="header__nav" aria-label="Primary">
            <ul>
              {navigation.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={!item.to.includes('#')} className="header__link">
                    <span data-text={item.label}>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <ThemeToggle />
            <Button to="/contact" variant="violet" className="btn--small header__cta">
              Start a Project
            </Button>
            <button
              ref={toggleRef}
              type="button"
              className="header__toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="header__toggle-text">{open ? 'Close' : 'Menu'}</span>
              <span className="header__toggle-icon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.55, ease: EASE, delay: 0.1 } }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav className="menu__nav container" aria-label="Mobile">
              <ol>
                {[{ label: 'Home', to: '/' }, ...navigation, { label: 'Contact', to: '/contact' }].map(
                  (item, i) => (
                    <li key={item.to}>
                      <motion.div
                        initial={{ y: '110%' }}
                        animate={{ y: '0%' }}
                        exit={{ y: '-110%', transition: { duration: 0.35, ease: EASE } }}
                        transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}
                      >
                        <Link to={item.to} className="menu__link">
                          <span className="menu__index">0{i + 1}</span>
                          {item.label}
                        </Link>
                      </motion.div>
                    </li>
                  ),
                )}
              </ol>
            </nav>
            <motion.div
              className="menu__foot container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              {liveSocials.length > 0 && (
                <ul className="menu__socials">
                  {liveSocials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noreferrer">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
