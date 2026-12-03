import { Link } from 'react-router-dom'
import { LogoMark } from '../ui/Logo'
import { company, contact, socials } from '../../content/site'
import { projects } from '../../content/company'
import { services } from '../../content/services'
import { useLenis } from './lenisContext'
import './Footer.css'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const lenis = useLenis()
  const liveSocials = socials.filter((s) => s.href)

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="container">
        <div className="footer__top">
          <div className="footer__intro">
            <h2 id="footer-title" className="footer__title">
              Products and platforms,
              <br />
              <span className="serif">engineered to last.</span>
            </h2>
            <p className="footer__desc">{company.description}</p>
          </div>

          <div className="footer__cols">
            <nav aria-label="Products">
              <h3 className="footer__heading">Products</h3>
              <ul>
                {projects.map((p) => (
                  <li key={p.slug}>
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.title}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                <li>
                  <Link to="/products">All product lines</Link>
                </li>
              </ul>
            </nav>
            <nav aria-label="Services">
              <h3 className="footer__heading">Services</h3>
              <ul>
                {services.slice(0, 6).map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services#${s.slug}`}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Company">
              <h3 className="footer__heading">Company</h3>
              <ul>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/about#approach">Approach</Link></li>
                <li><Link to="/#work">Work</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </nav>
            <div className="footer__col--contact">
              <h3 className="footer__heading">Contact</h3>
              <address className="footer__contact">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                {contact.emailAlt && <a href={`mailto:${contact.emailAlt}`}>{contact.emailAlt}</a>}
                {contact.phone && <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>}
                {contact.location && <span>{contact.location}</span>}
              </address>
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
            </div>
          </div>
        </div>

        <div className="footer__mark" aria-hidden="true">
          <LogoMark size={240} className="footer__logo" />
          <span>Kurusha</span>
        </div>

        <div className="footer__bottom">
          <p>
            © {YEAR} {company.name}. All rights reserved · {company.domains.join(' · ')}
          </p>
          <button type="button" className="footer__top-btn" onClick={toTop}>
            Back to top
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
