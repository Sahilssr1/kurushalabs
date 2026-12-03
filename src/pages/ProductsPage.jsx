import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import ProductVisual from '../components/visuals/ProductVisual'
import { Reveal } from '../components/ui/Reveal'
import CallToAction from '../components/sections/CallToAction'
import Projects from '../components/sections/Projects'
import ScreenGallery from '../components/sections/ScreenGallery'
import { products } from '../content/products'
import { projects } from '../content/company'
import './pages.css'

export default function ProductsPage() {
  return (
    <>
      <Seo
        title="Products"
        description="Kurusha Labs builds and operates its own products — Influencer League, MangaDrifter and AiResumeCV — across SaaS, AI, web, mobile, automation and custom software."
      />
      <PageHeader
        label="Products"
        title="Products we design,"
        accent="build and operate."
        lead="Kurusha Labs builds products across six product lines. Each is engineered as a long-lived platform — designed for real users, run on scalable infrastructure and improved continuously."
      >
        <nav className="jump" aria-label="Products and product lines">
          {projects.map((p) => (
            <Link key={p.slug} to={`/products#${p.slug}`} className="tag jump__link jump__link--live">
              {p.title}
            </Link>
          ))}
          {products.map((p) => (
            <Link key={p.slug} to={`/products#${p.slug}`} className="tag jump__link">
              {p.name}
            </Link>
          ))}
        </nav>
      </PageHeader>

      <Projects label="Live products" id="live" />

      <ScreenGallery />

      <section className="section products-lines" aria-labelledby="lines-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__title">
              <p className="label">Product lines</p>
              <h2 id="lines-title" className="h2">
                What we build <span className="serif">next.</span>
              </h2>
            </div>
            <p className="lead">The six product lines we design and engineer — for our own portfolio and for clients.</p>
          </div>
        </div>
        <div className="container detail-list">
          {products.map((p, i) => (
            <article id={p.slug} key={p.slug} className="detail pv-host" aria-labelledby={`${p.slug}-title`}>
              <Reveal className="detail__visual">
                <ProductVisual type={p.visual} />
              </Reveal>
              <div className="detail__info">
                <Reveal className="detail__meta">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span>{p.category}</span>
                </Reveal>
                <Reveal as="h2" id={`${p.slug}-title`} className="detail__title" delay={0.05}>
                  {p.name}
                </Reveal>
                <Reveal as="p" className="detail__text" delay={0.1}>
                  {p.description}
                </Reveal>
                <Reveal delay={0.15}>
                  <h3 className="detail__sub">Key capabilities</h3>
                  <ul className="detail__caps">
                    {p.capabilities.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.2}>
                  <Link to={`/contact?topic=${encodeURIComponent(p.name)}`} className="link-arrow">
                    Discuss this product line
                    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                      <path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </Link>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CallToAction label="Let’s talk" />
    </>
  )
}
