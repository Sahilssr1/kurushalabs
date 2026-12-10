import { motion } from 'framer-motion'
import { SplitText } from '../ui/Reveal'
import { LogoMark } from '../ui/Logo'
import { EASE } from '../../lib/motion'
import './PageHeader.css'

/**
 * Hero for inner pages: a violet slab with soft light and grain, the K mark
 * standing in black at the bottom-right edge, an eyebrow, the title in
 * display caps with its second part in script, the lead and any extra
 * content (a jump nav) underneath. `tall` fills most of the first screen on
 * wider viewports (landing-style pages); leave it off where a form follows.
 */
export default function PageHeader({ label, title, accent, lead, tall = false, children }) {
  return (
    <header className={`page-header section--brand grain${tall ? ' page-header--tall' : ''}`}>
      <div className="page-header__mark" aria-hidden="true">
        <LogoMark mono />
      </div>
      <div className="container page-header__inner">
        <motion.p
          className="eyebrow page-header__label"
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
              {' '}
              <SplitText text={accent} className="script" animateOnMount delay={0.5} />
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
