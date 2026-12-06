import { rangeCards } from './data'
import { SHELL, SECTION, SectionHead } from './ui'

// Range: glaciologist → software leader → author, and why each still matters.
export default function Range() {
  return (
    <section id='range' aria-labelledby='range-h' className={`${SECTION} border-t border-ice-rule`}>
      <div className={SHELL}>
        <SectionHead
          id='range-h'
          className='max-w-[900px]'
          label='Range'
          title='A rare path — and every stop earns its keep.'>
          Glaciologist to software leader to author. The arc isn’t trivia; each phase trained a muscle I still use
          directing engineering teams today.
        </SectionHead>

        <ol className='mt-[clamp(32px,4.4vw,56px)] border-t border-ice-rule2'>
          {rangeCards.map((c) => (
            <li
              key={c.title}
              data-reveal
              className='grid gap-[10px] py-[clamp(20px,2.6vw,34px)] border-b border-ice-rule md:grid-cols-[minmax(100px,190px)_minmax(0,1.15fr)_minmax(0,1fr)] md:gap-[clamp(14px,2.6vw,40px)] md:items-start'>
              <div className='font-mono text-[11.5px] tracking-[0.08em] uppercase text-ice-soft md:pt-[0.9em]'>
                {c.meta}
              </div>
              <h3 className='font-display font-black uppercase text-[clamp(30px,4.6vw,68px)] leading-[0.9] text-ice-head'>
                {c.title}
              </h3>
              <div>
                <p className='text-[clamp(14.5px,1.2vw,16.5px)] text-ice-muted'>{c.body}</p>
                <div className='mt-3 font-mono text-[11.5px] tracking-[0.06em] leading-[1.5] uppercase text-ice-accent'>
                  {c.takeaway}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
