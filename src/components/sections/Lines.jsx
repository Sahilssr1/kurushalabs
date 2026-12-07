import { Link } from 'react-router-dom'
import ProductVisual from '../visuals/ProductVisual'
import Scribble from '../ui/Scribble'
import { SplitText } from '../ui/Reveal'
import { products } from '../../content/products'
import './Lines.css'

/* Black slab: the heading with its first word circled, then a grid of cards, one per product line. */
export default function Lines() {
  return (
    <section className="section section--ink lines grain" aria-labelledby="lines-title">
      <div className="container">
        <h2 id="lines-title" className="display lines__title">
          <span className="lines__circled">
            <SplitText text="Product" />
            <Scribble variant="circle" />
          </span>{' '}
          <SplitText text="lines" delay={0.2} />
        </h2>
        <ul className="lines__grid">
          {products.map((p, i) => (
            <li key={p.slug}>
              <Link to={`/products#${p.slug}`} className="lines__card pv-host">
                <span className="lines__num">{String(i + 1).padStart(2, '0')}</span>
                <div className="lines__visual">
                  <ProductVisual type={p.visual} />
                </div>
                <h3 className="lines__name">{p.name}</h3>
                <p className="lines__meta">{p.live ? `Live · ${p.live}` : p.category}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
