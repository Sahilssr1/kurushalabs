import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductShot from '../visuals/ProductShot'
import PhoneFrame from '../media/PhoneFrame'
import ArrowRight from '../ui/ArrowRight'
import { EASE } from '../../lib/motion'
import { projects } from '../../content/company'
import { phones } from '../../content/media'
import './Work.css'

/*
 * Selected work: the live products as large tiles with a "NAME – TYPE"
 * caption. The second tile shows the phone build on a violet ground; the last
 * spans the full width.
 */
function Tile({ project, index }) {
  const phone = index === 1 ? phones[project.slug] : null
  return (
    <motion.li
      className={`work__item${phone ? ' work__item--phone' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease: EASE, delay: (index % 2) * 0.08 }}
    >
      <Link to={`/products#${project.slug}`} className="work__link" data-cursor="View">
        <div className="work__media">
          {phone ? (
            <PhoneFrame image={phone} alt={`${project.title} on a phone`} />
          ) : (
            <ProductShot
              slug={project.slug}
              title={project.title}
              domain={project.domain}
              sizes="(min-width: 900px) 46vw, 100vw"
            />
          )}
        </div>
        <p className="work__caption">
          <span>{project.title}</span>
          <span aria-hidden="true">–</span>
          <span>{project.kind}</span>
        </p>
      </Link>
    </motion.li>
  )
}

export default function Work() {
  return (
    <section id="work" className="section work" aria-label="Selected work">
      <div className="container">
        <ul className="work__grid">
          {projects.map((p, i) => (
            <Tile key={p.slug} project={p} index={i} />
          ))}
        </ul>
        <Link to="/products" className="big-link">
          View all work
          <sup>({projects.length})</sup>
          <ArrowRight />
        </Link>
      </div>
    </section>
  )
}
