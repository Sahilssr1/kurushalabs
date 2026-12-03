import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import AutoVideo from '../media/AutoVideo'
import { SplitText, Reveal } from '../ui/Reveal'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMedia'
import { reel } from '../../content/media'
import './Showreel.css'

const START_SCALE = 0.62
const RADIUS = 24

function chapterAt(t) {
  let i = 0
  reel.chapters.forEach((c, idx) => {
    if (t >= c.start) i = idx
  })
  return i
}

/** Chapter buttons under (or over) the reel, with a live progress line. */
function Chapters({ videoRef, active, setActive, playing }) {
  const bars = useRef([])

  useEffect(() => {
    if (!playing) return undefined
    let raf
    const tick = () => {
      const v = videoRef.current
      if (v) {
        const t = v.currentTime
        const i = chapterAt(t)
        setActive(i)
        const c = reel.chapters[i]
        const end = reel.chapters[i + 1]?.start ?? reel.duration
        bars.current.forEach((bar, idx) => {
          if (bar) bar.style.transform = `scaleX(${idx === i ? Math.min(1, (t - c.start) / (end - c.start)) : 0})`
        })
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, videoRef, setActive])

  const seek = (c) => {
    const v = videoRef.current
    if (!v) return
    v.currentTime = c.seek
    v.play().catch(() => {})
  }

  return (
    <ol className="reel__chapters" aria-label="Products in the reel">
      {reel.chapters.map((c, i) => (
        <li key={c.slug}>
          <button
            type="button"
            className={`reel__chapter ${active === i ? 'is-active' : ''}`}
            aria-current={active === i ? 'true' : undefined}
            onClick={() => seek(c)}
          >
            <span className="reel__chapter-idx">{String(i + 1).padStart(2, '0')}</span>
            <span className="reel__chapter-title">{c.title}</span>
            <span className="reel__chapter-domain">{c.domain}</span>
            <span className="reel__chapter-track" aria-hidden="true">
              <span ref={(el) => (bars.current[i] = el)} className="reel__chapter-bar" />
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}

export default function Showreel() {
  const stage = useRef(null)
  const videoRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const wide = useMediaQuery('(min-width: 900px)')
  const cinematic = wide && !reduced
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)

  // The card grows from a framed preview to a large player while the stage is pinned.
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 0.5], [START_SCALE, 1])
  // Divide by scale so the on-screen corner radius stays constant.
  const radius = useTransform(scale, (s) => RADIUS / s)

  const player = (
    <AutoVideo
      clip={reel}
      videoRef={videoRef}
      label="Showreel of Influencer League, MangaDrifter and AiResumeCV"
      sizes="(min-width: 1440px) 1352px, 100vw"
      onState={setPlaying}
    />
  )

  return (
    <section id="showreel" className="section reel" aria-labelledby="showreel-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <p className="label">In production</p>
            <h2 id="showreel-title" className="h2">
              <SplitText text="Products," /> <SplitText text="in motion." className="serif" delay={0.1} />
            </h2>
          </div>
          <Reveal as="p" className="lead" delay={0.2}>
            Captured from our live products — Influencer League, MangaDrifter and AiResumeCV. Designed,
            engineered and operated in-house.
          </Reveal>
        </div>
      </div>

      {cinematic ? (
        <div ref={stage} className="reel__stage">
          <div className="reel__sticky">
            <div className="container reel__area">
              <div className="reel__box">
                <motion.div className="reel__card" style={{ scale, borderRadius: radius }}>
                  {player}
                </motion.div>
              </div>
            </div>
            <div className="container reel__dock">
              <Chapters videoRef={videoRef} active={active} setActive={setActive} playing={playing} />
            </div>
          </div>
        </div>
      ) : (
        <div className="container reel__static">
          <Reveal className="reel__frame">{player}</Reveal>
          <Chapters videoRef={videoRef} active={active} setActive={setActive} playing={playing} />
        </div>
      )}
    </section>
  )
}
