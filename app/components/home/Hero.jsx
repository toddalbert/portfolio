import { stats } from './data'
import { SHELL, BTN } from './ui'

// Hero — the portrait fills the first screen beside the positioning statement,
// with the stat strip along its foot. The photo is screened onto the navy
// canvas, so its black studio backdrop disappears into the page.
//
// Sizes follow the viewport's height as well as its width (the 64px is the
// nav), so headline, portrait and stats land together on one screen.
export default function Hero() {
  return (
    <header className='relative overflow-hidden bg-ice-bg [--stats-h:clamp(92px,min(10vw,15vh),136px)] md:grid md:grid-rows-[1fr_auto] md:min-h-[min(calc(100vh_-_64px),836px,74vw)]'>
      <figure className='relative z-[1] overflow-hidden bg-ice-bg md:absolute md:top-0 md:right-0 md:bottom-[var(--stats-h)] min-[1521px]:right-[calc(50vw_-_760px)]'>
        <img
          src='/todd-headshot.jpg'
          alt='Todd H. Albert'
          width={1122}
          height={1402}
          className='block w-full h-auto aspect-[1122/1402] grayscale contrast-[1.05] mix-blend-screen fade-b md:w-auto md:h-full md:max-w-none md:fade-l min-[1521px]:fade-x'
        />
        <figcaption className='hidden md:block absolute right-[clamp(20px,4vw,48px)] bottom-4 font-mono text-[11px] tracking-[0.04em] leading-[1.5] text-right text-ice-muted'>
          <span className='block'>Todd H. Albert, Ph.D.</span>
          <span className='block'>Boynton Beach, FL</span>
        </figcaption>
      </figure>

      <div className={`${SHELL} md:flex md:items-end md:w-full`}>
        <div className='relative z-[2] -mt-[24vw] pb-[clamp(24px,3vw,40px)] md:mt-0 md:pt-[clamp(20px,2.6vw,36px)] md:max-w-[min(70%,900px)]'>
          <p className='font-mono text-[11.5px] tracking-[0.12em] uppercase text-ice-muted'>
            Two-time founder-CTO <span aria-hidden='true'>·</span> Now VP of Engineering at CYPHER Learning
          </p>
          <h1 className='mt-[clamp(14px,1.8vw,24px)] font-display font-black uppercase whitespace-nowrap text-[length:clamp(32px,11.2vw,80px)] leading-[0.86] tracking-[0.004em] text-ice-head md:text-[length:clamp(40px,min(7vw,calc(24vh_-_111px)),104px)]'>
            I own the <br />
            technology call — <br />
            and the{' '}
            <mark className='inline-block px-[0.11em] pt-[0.05em] pb-[0.03em] leading-[0.8] bg-ice-accent text-ice-on-accent'>
              numbers
            </mark>{' '}
            <br />
            it moves.
          </h1>
          <p className='mt-[clamp(16px,2vw,28px)] text-[clamp(15.5px,1.35vw,19px)] text-ice-muted [&_b]:font-semibold [&_b]:text-ice-head md:max-w-[min(56ch,50vw)]'>
            Two-time founder-CTO with P&L ownership. Today I lead <b>42 engineers across 8 countries</b> on a
            multi-tenant SaaS platform serving <b>~2M monthly active users</b> and{' '}
            <b>700+ enterprise customers</b> — and I own the technology decisions that grow the business, not just
            keep it running.
          </p>
          <p className='mt-[clamp(16px,2vw,26px)]'>
            <a href='#outcomes' className={BTN}>
              Selected outcomes
            </a>
          </p>
        </div>
      </div>

      {/* Stat strip */}
      <div className='relative z-[2] border-t border-ice-rule md:h-[var(--stats-h)]'>
        <div data-reveal className={`${SHELL} grid grid-cols-2 md:grid-cols-4 md:h-full`}>
          {stats.map((s) => (
            <div
              key={s.label}
              className='flex items-center gap-[clamp(8px,1.1vw,16px)] border-ice-rule max-md:py-4 max-md:even:pl-[14px] max-md:even:border-l max-md:[&:nth-child(n+3)]:border-t md:pl-[clamp(12px,1.8vw,28px)] md:border-l md:first:pl-0 md:first:border-l-0'>
              {/* The hidden copy holds the final width while the number counts up. */}
              <div className='inline-grid font-display font-extrabold text-[clamp(34px,5vw,72px)] leading-none text-ice-head'>
                <span aria-hidden='true' className='invisible [grid-area:1/1]'>
                  {s.count}
                  {s.suffix}
                </span>
                <span className='[grid-area:1/1]' data-count={s.count} data-suffix={s.suffix}>
                  {s.count}
                  {s.suffix}
                </span>
              </div>
              <div className='max-w-[13ch] font-mono text-[clamp(10px,0.82vw,11.5px)] tracking-[0.1em] leading-[1.4] uppercase text-ice-muted'>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
