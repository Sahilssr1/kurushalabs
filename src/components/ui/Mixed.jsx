import { Fragment } from 'react'
import { SplitText } from './Reveal'

/**
 * Renders headline copy made of plain strings and `{ script: '...' }` entries
 * (the signature accent face), with spaces between. Words rise with the scroll and script
 * is written on as the headline scrolls into view.
 */
export default function Mixed({ parts }) {
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      {typeof part === 'string' ? (
        <SplitText text={part} delay={i * 0.1} />
      ) : (
        <SplitText text={part.script} className="script" delay={i * 0.1} />
      )}
    </Fragment>
  ))
}
