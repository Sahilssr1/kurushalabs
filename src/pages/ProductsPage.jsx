import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import ProductVisual from '../components/visuals/ProductVisual'
import { Reveal } from '../components/ui/Reveal'
import Mixed from '../components/ui/Mixed'
import Button from '../components/ui/Button'
import Projects from '../components/sections/Projects'
import ScreenGallery from '../components/sections/ScreenGallery'
import Split from '../components/sections/Split'
import { products, productsPage as copy } from '../content/products'
import { projects } from '../content/company'
import { split } from '../content/site'
import './pages.css'

export default function ProductsPage() {
  return (
    <>
      <Seo
        title="Products"
        description="Kurusa Labs builds and operates its own products — Influencer League, MangaDrifter and AiResumeCV — across SaaS, AI, web, mobile, automation and custom software."
      />
      <PageHeader tall label={copy.label} title={copy.title} accent={copy.accent} lead={copy.lead}>
        <nav className="jump" aria-label="Products and product lines">
          {projects.map((p) => (
            <Link key={p.slug} to={`/products#${p.slug}`} className="jump__link jump__link--live">
              {p.title}
            </Link>
          ))}
          {products.map((p) => (
            <Link key={p.slug} to={`/products#${p.slug}`} className="jump__link">
              {p.name}
            </Link>
          ))}
        </nav>
      </PageHeader>

      <Projects label="Live products" id="live" />

      <ScreenGallery />

      <section className="section contours" aria-labelledby="lines-title">
        <div className="container">
          <div className="section-head section-head--center">
            <div className="section-head__title">
              <p className="label">What we build next</p>
              <Reveal as="h2" id="lines-title" className="h2">
                <Mixed parts={copy.linesTitle} />
              </Reveal>
            </div>
            <Reveal as="p" className="lead" delay={0.1}>
              {copy.linesLead}
            </Reveal>
          </div>
        </div>
        <div className="container detail-list">
          {products.map((p, i) => (
            <article id={p.slug} key={p.slug} className="detail pv-host" aria-labelledby={`${p.slug}-title`}>
              <Reveal className="detail__visual notched section--ink">
                <ProductVisual type={p.visual} />
                {p.live && <span className="detail__live">Live · {p.live}</span>}
              </Reveal>
              <div className="detail__info">
                <Reveal className="detail__meta">
                  <span className="detail__idx">{String(i + 1).padStart(2, '0')}</span>
                  <span>{p.category}</span>
                </Reveal>
                <Reveal as="h3" id={`${p.slug}-title`} className="detail__title" delay={0.05}>
                  {p.name}
                </Reveal>
                <Reveal as="p" className="detail__text" delay={0.1}>
                  {p.description}
                </Reveal>
                <Reveal delay={0.15}>
                  <h4 className="detail__sub">Key capabilities</h4>
                  <ul className="detail__caps">
                    {p.capabilities.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.2}>
                  <Button to={`/contact?topic=${encodeURIComponent(p.name)}`} variant="violet" className="btn--small">
                    Discuss this product line
                  </Button>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Split items={split.filter((s) => s.to !== '/products')} />
    </>
  )
}
