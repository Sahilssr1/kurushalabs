import { Link } from 'react-router-dom'
import ArrowRight from '../ui/ArrowRight'
import { split } from '../../content/site'
import './Split.css'

/* Two halves: a serif word over a bold one, each with a line and a link. */
export default function Split() {
  return (
    <section className="section split contours" aria-label="Products and services">
      <div className="container split__grid">
        {split.map((s) => (
          <Link key={s.to} to={s.to} className="split__half">
            <h2 className="display split__title">
              <span className="serif">{s.top}</span>
              <span>{s.bottom}</span>
            </h2>
            <p className="split__text">{s.text}</p>
            <span className="split__go" aria-hidden="true">
              <ArrowRight />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
