import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductVisual from '../visuals/ProductVisual'
import { SplitText, Reveal } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { useTilt } from '../../hooks/useTilt'
import { products } from '../../content/products'
import './Products.css'

const MotionLink = motion.create(Link)

function ProductCard({ product, index }) {
  const tilt = useTilt(4)
  return (
    <motion.li
      className={`product product--${index}`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.1, ease: EASE, delay: (index % 3) * 0.08 }}
    >
      <MotionLink
        to={`/products#${product.slug}`}
        className="product__link pv-host"
        style={tilt.style}
        {...tilt.handlers}
      >
        <div className="product__visual">
          <ProductVisual type={product.visual} />
          {product.live && (
            <span className="product__live">
              <i aria-hidden="true" />
              Live · {product.live}
            </span>
          )}
        </div>
        <div className="product__meta">
          <span className="product__cat">{product.category}</span>
          <span className="product__idx">P—{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="product__body">
          <h3 className="product__name">{product.name}</h3>
          <p className="product__desc">{product.description}</p>
          <ul className="product__caps" aria-label={`${product.name} capabilities`}>
            {product.capabilities.map((c) => (
              <li key={c} className="tag">{c}</li>
            ))}
          </ul>
          <span className="product__cta">
            Explore product
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
        </div>
      </MotionLink>
    </motion.li>
  )
}

export default function Products({ showHead = true }) {
  return (
    <section id="products" className="section products" aria-labelledby="products-title">
      <div className="container">
        {showHead && (
          <div className="section-head">
            <div className="section-head__title">
              <p className="label">02 — Products We Build</p>
              <h2 id="products-title" className="h2">
                <SplitText text="Products engineered" />
                <br />
                <SplitText text="to be" delay={0.1} /> <SplitText text="used daily." className="serif" delay={0.15} />
              </h2>
            </div>
            <Reveal as="p" className="lead" delay={0.2}>
              We build and own digital products across six product lines — including live platforms like
              Influencer League, MangaDrifter and AiResumeCV.
            </Reveal>
          </div>
        )}
        {!showHead && <h2 id="products-title" className="visually-hidden">Product lines</h2>}

        <ul className="products__grid">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
