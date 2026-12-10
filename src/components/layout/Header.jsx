import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import Logo, { LogoMark } from '../ui/Logo'
import Picture from '../media/Picture'
import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'
import { navigation, contact, cta, menu, socials } from '../../content/site'
import { projects } from '../../content/company'
import { shots } from '../../content/media'
import { useLenis } from './lenisContext'
import { EASE } from '../../lib/motion'
import './Header.css'

/* Page links show the active state; links to a section of a page (#hash) never do. */
function NavItem({ to, ...rest }) {
  return to.includes('#') ? <Link to={to} {...rest} /> : <NavLink to={to} end {...rest} />
}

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
  // Every page opens on a violet slab (the home cover or a PageHeader).
  const atTop = !scrolled && !open

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <motion.header
        className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''} ${atTop ? 'is-top' : ''}`}
        animate={{ y: hidden && !open ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="header__inner">
          <Link to="/" className="header__brand" aria-label="Kurusa Labs — home">
            <Logo decorative />
          </Link>

          <nav className="header__nav" aria-label="Primary">
            <ul>
              {navigation.map((item) => (
                <li key={item.to}>
                  <NavItem to={item.to} className="header__link">
                    <span data-text={item.label}>{item.label}</span>
                  </NavItem>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <ThemeToggle />
            <Button to="/contact" variant="brand" className="btn--small header__cta">
              Let’s talk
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
              <span className="header__burger" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="menu section--brand grain"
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
                        <NavItem to={item.to} className="menu__link">
                          <span className="menu__index">0{i + 1}</span>
                          {item.label}
                        </NavItem>
                      </motion.div>
                    </li>
                  ),
                )}
              </ol>
            </nav>
            <motion.div
              className="menu__products container"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: 0.45 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <p className="menu__head">{menu.products}</p>
              <ul>
                {projects.map((p) => (
                  <li key={p.slug}>
                    <a className="menu__product section--ink section--keep" href={p.url} target="_blank" rel="noopener noreferrer">
                      <span className="menu__thumb">
                        <Picture image={shots[p.slug]} sizes="160px" alt="" />
                      </span>
                      <span className="menu__pname">{p.title}</span>
                      <span className="menu__pkind">
                        {p.kind}
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="menu__foot container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.55 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <div className="menu__contact">
                <Button to="/contact">{cta.action}</Button>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                {contact.location && <span>{contact.location}</span>}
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
              </div>
              <span className="menu__mark" aria-hidden="true">
                <LogoMark mono />
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
