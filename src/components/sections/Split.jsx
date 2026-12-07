import { Link } from 'react-router-dom'
import Picture from '../media/Picture'
import { PopText, SplitText } from '../ui/Reveal'
import { split } from '../../content/site'
import { shots } from '../../content/media'
import './Split.css'

/*
 * Two doors (or one): a product screen in black and white behind a giant
 * cream word with the script word written across it, a line of copy under.
 */
export default function Split({ items = split }) {
  return (
    <section className="section section--ink duo" aria-label={items.map((s) => `${s.top} ${s.bottom}`).join(', ')}>
      <div className={`container duo__grid${items.length === 1 ? ' duo__grid--one' : ''}`}>
        {items.map((s) => (
          <Link key={s.to} to={s.to} className="duo__half">
            <span className="duo__bg mono" aria-hidden="true">
              {s.image && shots[s.image] && <Picture image={shots[s.image]} sizes="(min-width: 900px) 50vw, 100vw" alt="" />}
            </span>
            <h2 className="display duo__title">
              <PopText text={s.bottom} className="duo__giant" />
              <SplitText text={s.top} className="script duo__script" delay={0.3} />
            </h2>
            <p className="duo__text">
              {s.text} <span aria-hidden="true">→</span>
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
