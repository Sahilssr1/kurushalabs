import { motion } from 'framer-motion'
import { SplitText } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import './PageHeader.css'

/** Hero for inner pages: label, two-part title (second part in serif), lead. */
export default function PageHeader({ label, title, accent, lead, children }) {
  return (
    <header className="page-header grain">
      <div className="page-header__grid" aria-hidden="true" />
      <div className="container">
        <motion.p
          className="label"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
        >
          {label}
        </motion.p>
        <h1 className="page-header__title">
          <SplitText text={title} animateOnMount delay={0.35} />
          {accent && (
            <>
              <br />
              <SplitText text={accent} className="serif" animateOnMount delay={0.5} />
            </>
          )}
        </h1>
        {lead && (
          <motion.p
            className="lead page-header__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
          >
            {lead}
          </motion.p>
        )}
        {children}
      </div>
    </header>
  )
}
