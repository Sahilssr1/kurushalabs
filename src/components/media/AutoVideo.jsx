import { useEffect, useRef, useState } from 'react'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMedia'
import './AutoVideo.css'

const saveData = () => typeof navigator !== 'undefined' && navigator.connection?.saveData === true

/**
 * A muted, looping product clip that behaves well on a marketing page:
 * - the file is only requested when the clip comes near the viewport,
 * - it plays while visible and pauses when scrolled away or the tab is hidden,
 * - a smaller encode is used on phones,
 * - reduced-motion and Save-Data users see the poster and can press play,
 * - a visible pause/play control satisfies WCAG 2.2.2.
 */
export default function AutoVideo({
  clip,
  label,
  className = '',
  sizes = '100vw',
  videoRef: outerRef,
  eagerPoster = false,
  onState,
}) {
  const wrap = useRef(null)
  const innerRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const small = useMediaQuery('(max-width: 767px)')
  const [attached, setAttached] = useState(false)
  const [playing, setPlaying] = useState(false)
  const userPaused = useRef(false)
  const visible = useRef(false)
  const wantPlay = useRef(false)
  const autoplay = !reduced && !saveData()

  const setRef = (el) => {
    innerRef.current = el
    if (outerRef) outerRef.current = el
  }

  // Attach the source shortly before the clip scrolls into view.
  useEffect(() => {
    const el = wrap.current
    if (!el || attached) return undefined
    if (!autoplay) return undefined
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setAttached(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [attached, autoplay])

  // Play while visible; pause when scrolled away or the tab is hidden.
  useEffect(() => {
    const el = wrap.current
    if (!el) return undefined
    const sync = () => {
      const v = innerRef.current
      if (!v) return
      const shouldPlay = visible.current && !document.hidden && !userPaused.current && (autoplay || wantPlay.current)
      if (shouldPlay && v.paused) v.play().catch(() => {})
      else if (!shouldPlay && !v.paused) v.pause()
    }
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting
        sync()
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    document.addEventListener('visibilitychange', sync)
    const v = innerRef.current
    v?.addEventListener('loadeddata', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      v?.removeEventListener('loadeddata', sync)
    }
  }, [attached, autoplay])

  useEffect(() => {
    onState?.(playing)
  }, [playing, onState])

  const toggle = () => {
    const v = innerRef.current
    if (playing && v) {
      userPaused.current = true
      v.pause()
      return
    }
    userPaused.current = false
    wantPlay.current = true
    if (!attached) {
      setAttached(true)
      return
    }
    v?.play().catch(() => {})
  }

  // A play request made before the source was attached runs once it loads.
  useEffect(() => {
    if (attached && wantPlay.current && !userPaused.current) innerRef.current?.play().catch(() => {})
  }, [attached])

  const poster = clip.poster
  return (
    <div
      ref={wrap}
      className={`av ${playing ? 'av--playing' : ''} ${className}`}
      data-cursor={playing ? 'Pause' : 'Play'}
      onClick={toggle}
    >
      <picture className="av__poster">
        <source type="image/avif" srcSet={poster.avif} sizes={sizes} />
        <img
          src={poster.src}
          srcSet={poster.webp}
          sizes={sizes}
          width={poster.w}
          height={poster.h}
          alt=""
          loading={eagerPoster ? 'eager' : 'lazy'}
          decoding="async"
        />
      </picture>
      {attached && (
        <video
          ref={setRef}
          className="av__video"
          src={small ? clip.sm : clip.lg}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label={label}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onPlay={() => {
            userPaused.current = false
          }}
        />
      )}
      <button
        type="button"
        className="av__toggle"
        onClick={(e) => {
          e.stopPropagation()
          toggle()
        }}
        aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}
      >
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          {playing ? (
            <path d="M4.5 3h2.2v10H4.5zM9.3 3h2.2v10H9.3z" fill="currentColor" />
          ) : (
            <path d="M5 2.8v10.4L13.2 8z" fill="currentColor" />
          )}
        </svg>
      </button>
    </div>
  )
}
