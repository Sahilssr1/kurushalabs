import Picture from '../media/Picture'
import Checker from '../ui/Checker'
import Scribble from '../ui/Scribble'
import { SplitText, Reveal } from '../ui/Reveal'
import { company, mission } from '../../content/site'
import { shots } from '../../content/media'
import './Mission.css'

/*
 * Three panels side by side: an orange panel with the word set vertically in
 * worn cream caps, a black copy column, and a product screen in black and
 * white with the company label over it.
 */
export default function Mission() {
  return (
    <section className="mission" aria-labelledby="mission-title">
      <div className="mission__word section--orange grain">
        <SplitText as="h2" id="mission-title" text={mission.word} className="display grunge" />
      </div>
      <div className="mission__copy section--ink">
        {mission.paragraphs.map((p, i) => (
          <Reveal as="p" key={i} delay={i * 0.08}>
            {p}
          </Reveal>
        ))}
        <span className="mission__swoosh">
          <Scribble variant="swoosh" />
        </span>
        <Checker />
      </div>
      <div className="mission__media mono section--orange">
        <Picture image={shots[mission.image]} sizes="(min-width: 900px) 40vw, 100vw" alt="" />
        <p className="mission__label">
          {company.name} {company.founded}
        </p>
      </div>
    </section>
  )
}
