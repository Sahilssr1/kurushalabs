import { Link } from 'react-router-dom'
import { LogoMark } from '../ui/Logo'
import ArrowRight from '../ui/ArrowRight'
import { company, contact, cta, navigation, socials } from '../../content/site'
import { useLenis } from './lenisContext'
import './Footer.css'

const YEAR = new Date().getFullYear()

/*
 * The closing call to action and the footer in one violet block: the
 * headline top-left, "Let's talk" bottom-left, the K mark at full size
 * bottom-right and a thin bar of links underneath.
 */
export default function Footer() {
  const lenis = useLenis()
  const liveSocials = socials.filter((s) => s.href)

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="footer__stage container">
        <h2 id="footer-title" className="footer__title">
          {cta.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>

        <nav className="footer__nav" aria-label="Footer">
          <ul>
            {navigation.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
          <address>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            {contact.location && <span>{contact.location}</span>}
          </address>
        </nav>

        <Link to="/contact" className="big-link footer__talk">
          {cta.action}
          <ArrowRight />
        </Link>

        <div className="footer__mark" aria-hidden="true">
          <LogoMark mono />
        </div>
      </div>

      <div className="footer__bar container">
        <p>
          {company.name} © {YEAR}
        </p>
        <p className="footer__domains">{company.domains.join(' · ')}</p>
        {liveSocials.length > 0 && (
          <ul className="footer__socials" aria-label="Social media">
            {liveSocials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="footer__top" onClick={toTop}>
          Back to top
        </button>
      </div>
    </footer>
  )
}
