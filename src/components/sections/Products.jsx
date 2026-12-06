import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductVisual from '../visuals/ProductVisual'
import ProductShot from '../visuals/ProductShot'
import { SplitText, Reveal } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { ScrollTrigger } from '../../lib/gsap'
import { useFinePointer } from '../../hooks/useMedia'
import { products } from '../../content/products'
import { project } from '../../content/media'
import './Products.css'

const pad = (n) => String(n).padStart(2, '0')

/*
 * The product lines as an interactive index. On desktop the list sits on the
 * left and the active line's detail fills a sticky stage on the right (every
 * panel shares that grid area, so the section never changes height). On
 * smaller screens each panel opens under its own row, accordion-style.
 */
function Line({ product, index, total, active, onActivate, hoverActivates }) {
  const panelId = `line-panel-${product.slug}`
  const live = product.project ? project(product.project) : null

  return (
    <div className={`line${active ? ' is-active' : ''}`}>
      <motion.h3
        className="line__head"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 0.9, ease: EASE, delay: index * 0.06 }}
      >
        <button
          type="button"
          className="line__btn"
          aria-expanded={active}
          aria-controls={panelId}
          onClick={onActivate}
          onPointerEnter={hoverActivates ? onActivate : undefined}
        >
          <span className="line__idx">{pad(index + 1)}</span>
          <span className="line__title">
            <span className="line__name">{product.name}</span>
            <span className="line__cat">
              {product.category}
              {product.live && (
                <span className="line__live">
                  <i aria-hidden="true" />
                  Live
                </span>
              )}
            </span>
          </span>
          <span className="line__icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="14" height="14">
              <path d="M8 2.5v11M2.5 8h11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </motion.h3>

      <div id={panelId} className="line__panel" role="region" aria-label={product.name} inert={!active}>
        <div className="line__clip">
          <div className="line__stage pv-host">
            <div className={`line__visual${live ? ' line__visual--shot' : ''}`}>
              {live ? (
                <ProductShot
                  slug={live.slug}
                  title={live.title}
                  domain={live.domain}
                  still
                  sizes="(min-width: 1000px) 46vw, 100vw"
                />
              ) : (
                <ProductVisual type={product.visual} />
              )}
              <span className="line__count" aria-hidden="true">
                {pad(index + 1)} / {pad(total)}
              </span>
            </div>
            <div className="line__info">
              {live && (
                <p className="line__proof">
                  <i aria-hidden="true" />
                  Running in production: <strong>{live.title}</strong>
                </p>
              )}
              <p className="line__desc">{product.description}</p>
              <ul className="line__caps" aria-label={`${product.name} capabilities`}>
                {product.capabilities.map((c) => (
                  <li key={c} className="tag">
                    {c}
                  </li>
                ))}
              </ul>
              <Link to={`/products#${product.slug}`} className="link-arrow line__cta">
                Explore {product.name}
                <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                  <path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const [active, setActive] = useState(0)
  const hoverActivates = useFinePointer()
  const first = useRef(true)

  // On small screens opening a row changes the page height; re-measure the
  // scroll-driven sections below once the accordion has settled.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 650)
    return () => window.clearTimeout(id)
  }, [active])

  return (
    <section id="products" className="section products" aria-labelledby="products-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <p className="label">Products we build</p>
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

        <div className="lines" style={{ '--rows': products.length }}>
          {products.map((p, i) => (
            <Line
              key={p.slug}
              product={p}
              index={i}
              total={products.length}
              active={i === active}
              onActivate={() => setActive(i)}
              hoverActivates={hoverActivates}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
