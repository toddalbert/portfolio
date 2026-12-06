import { scaleRows } from './data'
import { SHELL, SECTION, SPLIT, SectionHead, Rows } from './ui'

// Operating at scale: positioning + definition-list of the operating reality.
export default function OperatingAtScale() {
  return (
    <section id='scale' aria-labelledby='scale-h' className={SECTION}>
      <div className={`${SHELL} ${SPLIT}`}>
        <SectionHead
          id='scale-h'
          label='Operating at scale'
          title='Bigger and more reliable, while it stays in flight.'>
          The hard problem isn’t a greenfield build. It’s taking a platform that already carries millions of people and
          a paying customer base and making it <b>faster, steadier, and bigger</b> without taking it down. That’s the
          result I’m accountable for.
        </SectionHead>
        <Rows rows={scaleRows} />
      </div>
    </section>
  )
}
