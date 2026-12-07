import { Fragment } from 'react'

/**
 * Renders headline copy made of plain strings and `{ script: '...' }` entries
 * (the signature accent face), with spaces between.
 */
export default function Mixed({ parts }) {
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      {typeof part === 'string' ? part : <span className="script">{part.script}</span>}
    </Fragment>
  ))
}
