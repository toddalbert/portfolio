import { leadCards } from './data'
import { SHELL, SECTION, COLUMN, SectionHead } from './ui'

// How I lead: the operating philosophy as three verbs.
export default function HowILead() {
  return (
    <section aria-labelledby='lead-h' className={SECTION}>
      <div className={SHELL}>
        <SectionHead
          id='lead-h'
          className='max-w-[900px]'
          label='How I lead'
          title='I direct teams to understand systems before they change them.'>
          My differentiator is an instinct I install across an organization, not a thing I do alone:{' '}
          <b>reverse-engineer the live system.</b> Understand why production behaves the way it does, then change it
          deliberately — never the demolish-and-rewrite reflex.
        </SectionHead>

        <ul className='mt-[clamp(36px,5vw,64px)] grid border-t border-ice-rule2 md:grid-cols-3'>
          {leadCards.map((c) => (
            <li key={c.verb} data-reveal className={COLUMN}>
              <h3 className='font-display uppercase text-ice-head'>
                <span className='block font-black text-[clamp(64px,9.4vw,136px)] leading-[0.8]'>{c.verb}</span>{' '}
                <span className='block mt-[0.45em] font-extrabold text-[clamp(20px,2.3vw,32px)] leading-none tracking-[0.01em]'>
                  {c.rest}
                </span>
              </h3>
              <p className='mt-3 max-w-[40ch] text-[clamp(14.5px,1.15vw,16px)] text-ice-muted'>{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
