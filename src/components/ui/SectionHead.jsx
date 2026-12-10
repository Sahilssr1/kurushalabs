import { Reveal } from './Reveal'
import Mixed from './Mixed'

/**
 * The standard section opening: an eyebrow, a display heading (strings and
 * `{ script }` parts) and a lead. `center` stacks them in the middle.
 */
export default function SectionHead({ id, label, title, lead, center = false, children }) {
  return (
    <div className={`section-head${center ? ' section-head--center' : ''}`}>
      <div className="section-head__title">
        {label && (
          <Reveal as="p" className="eyebrow" y={12}>
            {label}
          </Reveal>
        )}
        <h2 id={id} className="h2">
          <Mixed parts={title} />
        </h2>
      </div>
      {(lead || children) && (
        <Reveal className="section-head__aside" delay={0.15}>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </Reveal>
      )}
    </div>
  )
}
