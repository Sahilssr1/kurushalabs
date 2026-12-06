import { Link } from 'react-router-dom'
import ArrowRight from '../ui/ArrowRight'
import { split } from '../../content/site'
import './Split.css'

/* Two halves (or one): a serif word over a bold one, each with a line and a link. */
export default function Split({ items = split }) {
  return (
    <section className="section duo contours" aria-label={items.map((s) => `${s.top} ${s.bottom}`).join(", ")}>
      <div className={`container duo__grid${items.length === 1 ? ' duo__grid--one' : ''}`}>
        {items.map((s) => (
          <Link key={s.to} to={s.to} className="duo__half">
            <h2 className="display duo__title">
              <span className="serif">{s.top}</span>
              <span>{s.bottom}</span>
            </h2>
            <p className="duo__text">{s.text}</p>
            <span className="duo__go" aria-hidden="true">
              <ArrowRight />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
