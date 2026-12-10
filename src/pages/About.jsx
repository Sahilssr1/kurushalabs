import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import ProductShot from '../components/visuals/ProductShot'
import Mixed from '../components/ui/Mixed'
import Tilt from '../components/ui/Tilt'
import { Reveal } from '../components/ui/Reveal'
import Facts from '../components/sections/Facts'
import WhyUs from '../components/sections/WhyUs'
import Process from '../components/sections/Process'
import TechStack from '../components/sections/TechStack'
import { aboutPage as copy, projects } from '../content/company'
import './pages.css'

export default function About() {
  const [lead] = projects
  return (
    <>
      <Seo
        title="About us"
        description="Kurusa Labs is a digital product studio in Patna, India that builds and runs its own products and designs, builds and markets digital products for businesses."
      />
      <PageHeader tall label={copy.label} title={copy.title} accent={copy.accent} lead={copy.lead} />

      <section id="story" className="section story" aria-labelledby="story-title">
        <div className="container story__grid">
          <div className="story__text">
            <Reveal as="p" className="eyebrow" y={12}>
              {copy.storyLabel}
            </Reveal>
            <h2 id="story-title" className="h2">
              <Mixed parts={copy.storyTitle} />
            </h2>
            {copy.story.map((para, i) => (
              <Reveal as="p" key={i} className={i ? 'story__para' : 'lead'} delay={0.05 * i}>
                {para}
              </Reveal>
            ))}
          </div>
          <Reveal className="story__media" delay={0.1}>
            <Tilt className="story__frame section--ink section--keep">
              <ProductShot slug={lead.slug} title={lead.title} domain={lead.domain} still sizes="(min-width: 1000px) 45vw, 100vw" />
            </Tilt>
            <ul className="story__live" aria-label="Our live products">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link to={`/work#${p.slug}`}>
                    <span aria-hidden="true" />
                    {p.title}
                    <em>{p.kind}</em>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Facts />
      <WhyUs />
      <Process />
      <TechStack />
    </>
  )
}
