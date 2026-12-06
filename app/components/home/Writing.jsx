import { writingCards } from './data'
import { SHELL, SECTION, COLUMN, SectionHead } from './ui'

// Writing & what I'm building: the second light band, essay + talk links.
export default function Writing() {
  return (
    <section id='writing' data-tone='light' aria-labelledby='writing-h' className={SECTION}>
      <div className={SHELL}>
        <SectionHead
          id='writing-h'
          className='max-w-[900px]'
          label='What I’m writing & building'
          title='What’s defensible when everyone has a model.'>
          The model isn’t the moat — proximity to customer data and workflow is. I make technology bets for software
          companies that have to compete with the labs, not pretend they won’t.
        </SectionHead>

        <div className='mt-[clamp(36px,5vw,64px)] grid border-t border-ice-rule2 md:grid-cols-2'>
          {writingCards.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target='_blank'
              rel='noopener'
              data-reveal
              className={`group flex flex-col no-underline ${COLUMN}`}>
              <span className='font-mono text-[11.5px] tracking-[0.1em] uppercase text-ice-soft'>{c.kind}</span>
              <h3 className='mt-[clamp(14px,1.8vw,24px)] mb-3 font-display font-extrabold uppercase text-[clamp(26px,3.4vw,48px)] leading-[0.96] tracking-[0.01em] text-ice-head transition-colors group-hover:text-ice-accent [text-wrap:balance]'>
                {c.title}
              </h3>
              <p className='max-w-[52ch] text-[clamp(14.5px,1.15vw,16px)] text-ice-muted'>{c.body}</p>
              <span className='mt-auto pt-[clamp(18px,2.2vw,28px)] font-mono text-[12px] tracking-[0.06em] uppercase text-ice-accent'>
                {c.cta}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
