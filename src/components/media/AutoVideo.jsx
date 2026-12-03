import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import Picture from './Picture'
import { useIsMobile, usePageVisible, usePrefersReducedMotion } from '../../hooks/useMedia'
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
export default function AutoVideo({ clip, label, sizes = '100vw', videoRef: outerRef, onState }) {
  const wrap = useRef(null)
  const innerRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const small = useIsMobile()
  const near = useInView(wrap, { once: true, margin: '400px 0px' })
  const visible = useInView(wrap, { amount: 0.2 })
  const pageVisible = usePageVisible()
  // null = follow the autoplay policy; true/false = the viewer pressed play/pause.
  const [intent, setIntent] = useState(null)
  const [playing, setPlaying] = useState(false)

  const autoplay = !reduced && !saveData()
  // Once the source is attached it stays attached, so pausing never drops the video.
  const [attached, setAttached] = useState(false)
  if (!attached && (intent === true || (autoplay && near))) setAttached(true)
  const shouldPlay = attached && (intent ?? autoplay) && visible && pageVisible

  useEffect(() => {
    const v = innerRef.current
    if (!v) return
    if (shouldPlay && v.paused) v.play().catch(() => {})
    else if (!shouldPlay && !v.paused) v.pause()
  }, [shouldPlay])

  const setRef = useCallback(
    (el) => {
      innerRef.current = el
      if (outerRef) outerRef.current = el
    },
    [outerRef],
  )
  const report = (state) => {
    setPlaying(state)
    onState?.(state)
  }

  return (
    <div
      ref={wrap}
      className={`av ${playing ? 'av--playing' : ''}`}
      data-cursor={playing ? 'Pause' : 'Play'}
      onClick={() => setIntent(!playing)}
    >
      <Picture image={clip.poster} sizes={sizes} className="av__poster" />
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
          onPlaying={() => report(true)}
          onPause={() => report(false)}
          // Playback started elsewhere (e.g. a showreel chapter) counts as a play request.
          onPlay={() => setIntent(true)}
        />
      )}
      {/* The click bubbles to the wrapper, which toggles. */}
      <button type="button" className="av__toggle" aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}>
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
