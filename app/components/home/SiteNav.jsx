import { navLinks } from './data'
import { SHELL } from './ui'

// Sticky bar — wordmark + section anchors. It is the canvas colour, so at the
// top of the page it reads as part of the hero.
export default function SiteNav() {
  return (
    <div className='sticky top-0 z-50 bg-ice-bg/90 backdrop-blur-[10px]'>
      <div className={`${SHELL} h-[64px] flex items-center justify-between gap-6`}>
        <a
          href='#top'
          className='font-display font-extrabold uppercase text-[clamp(18px,1.7vw,23px)] leading-none tracking-[0.03em] whitespace-nowrap no-underline text-ice-head'>
          Todd H. Albert
        </a>
        <nav
          aria-label='Primary'
          className='hidden sm:flex items-center gap-[clamp(14px,2vw,26px)] font-mono text-[12px] tracking-[0.03em] text-ice-muted'>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className='no-underline transition-colors hover:text-ice-head'>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
