import { trackRows } from './data'
import { SHELL, SECTION, SPLIT, SectionHead, Rows } from './ui'

// Track record: leadership scope as a definition-list.
export default function TrackRecord() {
  return (
    <section id='leadership' aria-labelledby='track-h' className={`${SECTION} border-t border-ice-rule`}>
      <div className={`${SHELL} ${SPLIT}`}>
        <SectionHead id='track-h' label='Track record' title='Fifteen years building the teams that ship.'>
          Principal, VP, CTO. I hire, level, and mentor across borders and time zones — and I hold the line between
          shipping fast and shipping safe. The teams I run are why the numbers above hold.
        </SectionHead>
        <Rows rows={trackRows} />
      </div>
    </section>
  )
}
