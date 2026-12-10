import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import SectionHead from '../components/ui/SectionHead'
import Button from '../components/ui/Button'
import Tilt from '../components/ui/Tilt'
import { Reveal } from '../components/ui/Reveal'
import Projects from '../components/sections/Projects'
import ScreenGallery from '../components/sections/ScreenGallery'
import { products, workPage as copy } from '../content/products'
import { projects } from '../content/company'
import './pages.css'

export default function WorkPage() {
  return (
    <>
      <Seo
        title="Our work"
        description="Case studies of the products Kurusa Labs built and runs — Influencer League, MangaDrifter and AiResumeCV — and the kinds of products we build for clients."
      />
      <PageHeader tall label={copy.label} title={copy.title} accent={copy.accent} lead={copy.lead}>
        <nav className="jump" aria-label="Case studies">
          {projects.map((p) => (
            <Link key={p.slug} to={`/work#${p.slug}`} className="jump__link">
              {p.title}
            </Link>
          ))}
          <Link to="/work#build" className="jump__link">
            {copy.linesLabel}
          </Link>
        </nav>
      </PageHeader>

      <Projects />

      <ScreenGallery />

      <section id="build" className="section section--paper lines-grid" aria-labelledby="build-title">
        <div className="container">
          <SectionHead id="build-title" label={copy.linesLabel} title={copy.linesTitle} lead={copy.linesLead} />
          <ul className="lines-grid__list">
            {products.map((p, i) => (
              <Reveal as="li" key={p.slug} id={p.slug} delay={(i % 3) * 0.07}>
                <Tilt className="line-card card">
                  <div className="line-card__body">
                    <p className="line-card__cat">
                      <span className="line-card__num" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {p.category}
                    </p>
                    <h3 className="h3">{p.name}</h3>
                    <p>{p.description}</p>
                    <ul className="line-card__caps" aria-label="Capabilities">
                      {p.capabilities.map((c) => (
                        <li key={c} className="tag">
                          {c}
                        </li>
                      ))}
                    </ul>
                    <div className="line-card__foot">
                      {p.project && (
                        <Link to={`/work#${p.project}`} className="line-card__live">
                          <span aria-hidden="true" />
                          Live: {p.live}
                        </Link>
                      )}
                      <Button to={`/contact?topic=${encodeURIComponent(p.name)}`} variant="ghost" className="btn--small">
                        Discuss yours
                      </Button>
                    </div>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
