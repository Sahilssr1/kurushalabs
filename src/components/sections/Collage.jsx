import { useRef } from 'react'
import { useIsMobile } from '../../hooks/useMedia'
import { motion, useScroll, useTransform } from 'framer-motion'
import Picture from '../media/Picture'
import { LogoMark } from '../ui/Logo'
import { clips, phones, project, shots } from '../../content/media'
import { collageNotes } from '../../content/site'
import './Collage.css'

/* Scattered product captures, each moving at its own speed, captioned like a photo log. */
const ITEMS = [
  { slug: 'influencer-league', image: shots['influencer-league'], speed: -12, cls: 'a' },
  { slug: 'mangadrifter', image: phones.mangadrifter, speed: 18, cls: 'b' },
  { slug: 'airesumecv', image: shots.airesumecv, speed: -6, cls: 'c' },
  { slug: 'mangadrifter', image: clips.mangadrifter.poster, speed: 10, cls: 'd' },
  { slug: 'influencer-league', image: phones['influencer-league'], speed: -16, cls: 'e' },
]

function Item({ item, progress, still }) {
  const speed = still ? 0 : item.speed
  const y = useTransform(progress, [0, 1], [`${speed}%`, `${-speed}%`])
  const p = project(item.slug)
  return (
    <motion.figure className={`collage__item collage__item--${item.cls}`} style={{ y }}>
      <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="Visit">
        <Picture image={item.image} sizes="(min-width: 900px) 30vw, 60vw" alt={`${p.title} screen`} />
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <figcaption>
        {p.title} — {p.kind}
      </figcaption>
    </motion.figure>
  )
}

export default function Collage() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // On one-column phones the drift would push captures into each other.
  const still = useIsMobile()

  return (
    <section ref={ref} className="section collage" aria-label="Our products in use">
      <div className="container collage__grid">
        {ITEMS.map((item) => (
          <Item key={item.cls} item={item} progress={scrollYProgress} still={still} />
        ))}
        {collageNotes.map((note, i) => (
          <blockquote key={note} className={`collage__note collage__note--${i}`}>
            <p className="serif">“{note}”</p>
            <footer>
              <LogoMark className="collage__sign" />
              <span>Kurusa Labs</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
