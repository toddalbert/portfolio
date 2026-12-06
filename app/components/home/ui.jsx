// Shared pieces of the homepage's look: the content column, a band, the
// square-marked label, the button, and the heading block each section opens with.

export const SHELL = 'max-w-shell mx-auto px-[clamp(20px,4vw,48px)]'

// A full-width band. Add data-tone='light' on the element to flip its tone;
// scroll-mt keeps an anchored section clear of the sticky nav.
export const SECTION = 'bg-ice-bg text-ice-body py-[clamp(64px,9vw,128px)] scroll-mt-[48px]'

// Heading on the left, content on the right.
export const SPLIT =
  'grid gap-y-8 gap-x-[clamp(28px,6vw,96px)] items-start md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'

export const LABEL =
  "flex items-center gap-[10px] font-mono text-[12px] tracking-[0.06em] text-ice-muted before:content-[''] before:flex-none before:w-[9px] before:h-[9px] before:bg-ice-accent"

export const BTN =
  'inline-block whitespace-nowrap px-[22px] py-[14px] font-mono text-[12px] tracking-[0.08em] uppercase no-underline bg-ice-accent text-ice-on-accent transition-[filter] hover:brightness-110'

// Columns separated by rules on desktop, stacked rows on phones.
export const COLUMN =
  'py-7 border-b border-ice-rule md:py-0 md:pt-[clamp(20px,2.4vw,32px)] md:px-[clamp(16px,2.2vw,32px)] md:border-b-0 md:border-l md:first:pl-0 md:first:border-l-0'

export function SectionHead({ id, label, title, children, className = '' }) {
  return (
    <div className={className}>
      <span className={LABEL}>{label}</span>
      <h2
        id={id}
        className='mt-[clamp(14px,1.8vw,24px)] font-display font-black uppercase text-[clamp(34px,5.2vw,80px)] leading-[0.88] tracking-[0.004em] text-ice-head [text-wrap:balance]'>
        {title}
      </h2>
      {children && (
        <p className='mt-[clamp(16px,2vw,26px)] max-w-[46ch] text-[clamp(15.5px,1.3vw,18.5px)] text-ice-muted [&_b]:font-semibold [&_b]:text-ice-head'>
          {children}
        </p>
      )}
    </div>
  )
}

// Definition list: mono label + statement.
export function Rows({ rows }) {
  return (
    <ul className='border-t border-ice-rule2'>
      {rows.map((r) => (
        <li
          key={r.label}
          className='grid gap-x-[clamp(12px,2vw,28px)] gap-y-1 py-[clamp(16px,1.8vw,24px)] border-b border-ice-rule sm:grid-cols-[minmax(96px,150px)_1fr]'>
          <span className='font-mono text-[11.5px] tracking-[0.1em] uppercase text-ice-soft sm:pt-[0.5em]'>
            {r.label}
          </span>
          <span className='text-[clamp(16px,1.5vw,21px)] leading-[1.45] text-ice-head'>
            {r.text}
            {r.faint && <span className='text-ice-soft'> {r.faint}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}
