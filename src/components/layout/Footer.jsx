import { Link } from 'react-router-dom'
import Logo, { LogoMark } from '../ui/Logo'
import Button from '../ui/Button'
import { SplitText } from '../ui/Reveal'
import { company, contact, cta, navigation, socials } from '../../content/site'
import { services } from '../../content/services'
import { useLenis } from './lenisContext'
import './Footer.css'

const YEAR = new Date().getFullYear()

/*
 * Every page closes the same way: a violet call-to-action slab with one giant
 * worn word, a script line written across it and the K mark at both sides,
 * then a black footer with the services, pages and contact details.
 */
export default function Footer() {
  const lenis = useLenis()
  const liveSocials = socials.filter((s) => s.href)

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <section className="footer__cta section--brand grain" aria-labelledby="footer-title">
        <div className="footer__marks" aria-hidden="true">
          <LogoMark mono />
          <LogoMark mono />
        </div>
        <div className="container footer__cta-inner">
          <p className="eyebrow">{cta.eyebrow}</p>
          <h2 id="footer-title" className="footer__title">
            <SplitText text={cta.giant} className="footer__giant grunge" />
            <SplitText text={cta.script} className="script footer__script" delay={0.35} />
          </h2>
          <p className="lead footer__lead">{cta.lead}</p>
          <div className="footer__actions">
            <Button to="/contact">{cta.action}</Button>
            <Button href={`mailto:${contact.email}`} variant="ghost" arrow={false}>
              {contact.email}
            </Button>
          </div>
        </div>
      </section>

      <div className="footer__main section--ink section--keep">
        <div className="container footer__grid">
          <div className="footer__brand">
            <Link to="/" aria-label={`${company.name} — home`}>
              <Logo decorative />
            </Link>
            <p>{company.description}</p>
          </div>

          <nav className="footer__col" aria-label="Services">
            <p className="footer__head">Services</p>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services#${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Company">
            <p className="footer__head">Company</p>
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

          <address className="footer__col footer__contact">
            <p className="footer__head">Contact</p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            {contact.location && <span>{contact.location}</span>}
            <span>Replies: {contact.responseTime}</span>
            {liveSocials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </address>
        </div>

        <div className="container footer__bar">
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
