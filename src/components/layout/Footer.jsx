import { Link } from 'react-router-dom'
import { LogoMark } from '../ui/Logo'
import Mixed from '../ui/Mixed'
import { company, contact, cta, navigation, socials } from '../../content/site'
import { technologies } from '../../content/company'
import { useLenis } from './lenisContext'
import './Footer.css'

const YEAR = new Date().getFullYear()

/*
 * The closing call to action: an ink card with a notch tab on top, sitting
 * on a ground that fades into violet. Headline, pages and contact, the K
 * mark, the enquiry button, a marquee of the stack and the legal row.
 */
export default function Footer() {
  const lenis = useLenis()
  const liveSocials = socials.filter((s) => s.href)

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const stack = technologies.map((t) => (
    <span key={t.name} className="footer__tech">
      {t.name}
    </span>
  ))

  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="footer__card section--ink">
        <span className="footer__tab" aria-hidden="true">
          <LogoMark />
        </span>

        <h2 id="footer-title" className="footer__title">
          <Mixed parts={cta.title} />
        </h2>

        <div className="footer__cols">
          <nav className="footer__nav" aria-label="Footer">
            <p className="footer__head">Pages</p>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <div className="footer__mark" aria-hidden="true">
            <LogoMark />
          </div>

          <address className="footer__contact">
            <p className="footer__head">Contact</p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            {contact.location && <span>{contact.location}</span>}
            {liveSocials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </address>
        </div>

        <Link to="/contact" className="footer__action">
          {cta.action}
        </Link>

        <div className="footer__marquee" aria-hidden="true">
          <div className="marquee">
            <div className="marquee__group">{stack}</div>
            <div className="marquee__group">{stack}</div>
          </div>
        </div>

        <div className="footer__bar">
          <p>
            © {YEAR} {company.name}
          </p>
          <p className="footer__domains">{company.domains.join(' · ')}</p>
          <button type="button" className="footer__top" onClick={toTop}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
