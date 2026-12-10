import { Fragment } from 'react'
import { SplitText } from './Reveal'

/**
 * Renders headline copy made of plain strings and `{ script: '...' }` entries
 * (the signature accent face), with spaces between. Words rise with the
 * scroll and script is written on as the headline scrolls into view;
 * `animateOnMount` plays it once on load instead (for headlines on screen
 * at load).
 */
export default function Mixed({ parts, animateOnMount = false, delay = 0 }) {
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      {typeof part === 'string' ? (
        <SplitText text={part} delay={delay + i * 0.1} animateOnMount={animateOnMount} />
      ) : (
        <SplitText text={part.script} className="script" delay={delay + i * 0.1} animateOnMount={animateOnMount} />
      )}
    </Fragment>
  ))
}
