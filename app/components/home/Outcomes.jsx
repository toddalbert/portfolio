import { outcomes } from './data'
import { SHELL, SECTION, COLUMN, SectionHead } from './ui'

// Selected outcomes: the first light band, three results side by side.
export default function Outcomes() {
  return (
    <section id='outcomes' data-tone='light' aria-labelledby='outcomes-h' className={SECTION}>
      <div className={SHELL}>
        <SectionHead
          id='outcomes-h'
          className='max-w-[900px]'
          label='Selected outcomes'
          title='Proof, not adjectives.'>
          Technology decisions that moved a number — revenue, margin, reliability, speed — and held up under load.
        </SectionHead>

        <ol className='mt-[clamp(36px,5vw,64px)] grid border-t border-ice-rule2 md:grid-cols-3'>
          {outcomes.map((o) => (
            <li key={o.num} data-reveal className={`flex flex-col ${COLUMN}`}>
              <div className='flex justify-between items-baseline gap-3'>
                <span className='font-mono text-[12px] text-ice-accent'>{o.num}</span>
                {/* Role · company, one line each, so every column's label is two lines tall. */}
                <span className='font-mono text-[10.5px] tracking-[0.08em] leading-[1.45] text-right text-ice-soft'>
                  {o.context.split(' · ').map((part, i, parts) => (
                    <span key={part} className='block whitespace-nowrap'>
                      {part}
                      {i < parts.length - 1 && ' · '}
                    </span>
                  ))}
                </span>
              </div>
              <h3 className='mt-[clamp(18px,2.2vw,30px)] mb-3 font-display font-extrabold uppercase text-[clamp(22px,2.7vw,38px)] leading-[0.98] tracking-[0.01em] text-ice-head'>
                {o.title}
              </h3>
              <p className='text-[clamp(14.5px,1.15vw,16px)] text-ice-muted'>{o.body}</p>
              {/* Side by side where a column has room for both; stacked in every column where one would wrap. */}
              <div className='mt-auto pt-[clamp(20px,2.6vw,34px)] flex flex-wrap gap-x-[clamp(16px,2.2vw,32px)] gap-y-[14px] md:flex-col min-[1100px]:flex-row'>
                {o.metrics.map((m) => (
                  <div key={m.l}>
                    <div className='font-display font-black text-[clamp(26px,3.1vw,46px)] leading-[0.9] text-ice-accent'>
                      {m.n}
                    </div>
                    <div className='mt-2 font-mono text-[10.5px] tracking-[0.08em] uppercase text-ice-soft'>{m.l}</div>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
