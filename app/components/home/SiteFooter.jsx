import Link from 'next/link'
import { footerLinks } from './data'
import { SHELL, LABEL } from './ui'

const PRIVACY_LINK =
  'underline decoration-ice-rule2 underline-offset-2 transition-colors hover:text-ice-head'

// Contact footer — social/résumé links, the wordmark, and the fine print.
export default function SiteFooter() {
  return (
    <footer
      id='contact'
      aria-labelledby='contact-h'
      className='bg-ice-bg text-ice-body border-t border-ice-rule scroll-mt-[48px]'>
      <div className={`${SHELL} grid gap-7 pt-[clamp(44px,6vw,80px)] pb-7 md:grid-cols-[1fr_auto] md:items-end`}>
        <div>
          <span id='contact-h' className={LABEL}>
            Contact
          </span>
          <div className='mt-[18px] flex flex-wrap gap-[10px] font-mono text-[12.5px] text-ice-muted'>
            {footerLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target='_blank'
                rel='noopener'
                className='px-[15px] py-[9px] border border-ice-rule2 no-underline transition-colors hover:border-ice-accent hover:text-ice-head'>
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className='font-display font-black uppercase text-[clamp(40px,6.4vw,96px)] leading-[0.86] text-ice-head md:text-right'>
          Todd H. Albert
        </div>
        <div className='flex flex-wrap justify-between gap-x-6 gap-y-2 pt-5 border-t border-ice-rule font-mono text-[12px] text-ice-soft md:col-span-2'>
          <span>
            © 2026 Todd H. Albert
            <span aria-hidden='true' className='mx-[8px] text-ice-rule2'>·</span>
            <Link href='/apps/lyme-tracker/privacy' className={PRIVACY_LINK}>
              Lyme Tracker Privacy
            </Link>
            <span aria-hidden='true' className='mx-[8px] text-ice-rule2'>·</span>
            <Link href='/apps/gi-track/privacy' className={PRIVACY_LINK}>
              GI Track Privacy
            </Link>
            <span aria-hidden='true' className='mx-[8px] text-ice-rule2'>·</span>
            <Link href='/apps/silly-shooter/privacy' className={PRIVACY_LINK}>
              Silly Shooter Privacy
            </Link>
          </span>
          <span>VP of Engineering · leading teams across 8 countries</span>
        </div>
      </div>
    </footer>
  )
}
