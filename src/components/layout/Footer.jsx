import { Link } from 'react-router-dom'
import { LogoMark } from '../ui/Logo'
import Checker from '../ui/Checker'
import Button from '../ui/Button'
import { PopText, SplitText } from '../ui/Reveal'
import { company, contact, cta, hero, navigation, socials } from '../../content/site'
import { useLenis } from './lenisContext'
import './Footer.css'

const YEAR = new Date().getFullYear()

/*
 * The closing slide on every page: an orange slab with one giant worn word,
 * a script line written across it and the K mark standing in black at both
 * sides. Pages, contact, the enquiry button and the legal row sit below.
 */
export default function Footer() {
  const lenis = useLenis()
  const liveSocials = socials.filter((s) => s.href)

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer section--orange grain" aria-labelledby="footer-title">
      <div className="footer__corners container" aria-hidden="true">
        <span>{hero.corners[0]}</span>
        <span className="footer__year">Est. {company.founded}</span>
        <span>{hero.corners[1]}</span>
      </div>

      <div className="footer__stage">
        <h2 id="footer-title" className="footer__title">
          <PopText text={cta.giant} className="footer__giant grunge" />
          <SplitText text={cta.script} className="script footer__script" delay={0.35} />
        </h2>
        <div className="footer__marks" aria-hidden="true">
          <LogoMark mono />
          <LogoMark mono />
        </div>
      </div>

      <div className="footer__body container">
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

        <div className="footer__action">
          <Button to="/contact">{cta.action}</Button>
          <Checker className="footer__checker" />
        </div>
      </div>

      <div className="footer__bar container">
        <p>
          © {YEAR} {company.name}
        </p>
        <p className="footer__domains">{company.domains.join(' · ')}</p>
        <button type="button" className="footer__top" onClick={toTop}>
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
