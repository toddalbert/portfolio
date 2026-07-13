import Link from 'next/link'

export const metadata = {
  title: 'GI Track — Privacy Policy | Todd H. Albert',
  description:
    'Privacy policy for GI Track: no accounts, no data collection, and nothing you log ever leaves your device. Everything stays in a local database on your phone, and you control every export.',
  alternates: {
    canonical: 'https://www.toddalbert.com/apps/gi-track/privacy',
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'GI Track — Privacy Policy',
    description:
      'No accounts, no data collection, no tracking. Everything you log stays on your device.',
    url: 'https://www.toddalbert.com/apps/gi-track/privacy',
    siteName: 'toddalbert.com',
    locale: 'en_US',
    type: 'website',
  },
}

const LAST_UPDATED = 'July 13, 2026'
const EYEBROW = 'font-mono text-[12px] tracking-[0.16em] uppercase text-clay-ink'

function Section({ title, children }) {
  return (
    <section className='mt-12'>
      <h2 className='font-newsreader font-medium text-[clamp(1.35rem,2.6vw,1.75rem)] leading-[1.15] text-umber'>
        {title}
      </h2>
      <div className='mt-4 space-y-4 text-[1.05rem] leading-relaxed text-umber-body'>
        {children}
      </div>
    </section>
  )
}

export default function GITrackPrivacyPage() {
  return (
    <main className='font-hanken text-umber-body min-h-screen bg-paper'>
      {/* back to portfolio */}
      <div className='border-b border-hair'>
        <div className='max-w-3xl mx-auto px-6 py-4 flex items-center justify-between text-sm tracking-wide'>
          <Link href='/' className='text-umber-soft hover:text-clay-ink transition-colors'>
            ← Todd&nbsp;H.&nbsp;Albert
          </Link>
          <span className='font-mono text-clay-ink uppercase tracking-[0.12em] text-xs'>
            GI Track
          </span>
        </div>
      </div>

      <article className='max-w-3xl mx-auto px-6 pt-16 pb-24 md:pt-20'>
        {/* ===== Header ===== */}
        <header>
          <p className={`${EYEBROW} mb-5`}>GI Track</p>
          <h1 className='font-newsreader font-medium text-[clamp(2.1rem,5vw,3rem)] leading-[1.05] tracking-tight text-umber'>
            Privacy Policy
          </h1>
          <div className='mt-6 w-16 h-px bg-clay' aria-hidden='true' />
          <p className='mt-6 text-lg leading-relaxed text-umber-muted'>
            GI Track is designed to be private by default. Your health
            information is yours: it stays on your phone, and it never comes to
            us.
          </p>
          <p className='mt-4 font-mono text-[12px] tracking-[0.06em] uppercase text-umber-label'>
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        {/* ===== The short version ===== */}
        <section className='mt-12 border border-hair-strong bg-paper-card rounded-[12px] px-7 py-7'>
          <p className='font-mono uppercase tracking-[0.16em] text-xs text-umber mb-4'>
            The short version
          </p>
          <ul className='space-y-3 text-[1.05rem] leading-relaxed text-umber-body'>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2 w-1.5 h-1.5 rounded-full bg-clay flex-none' />
              <span>
                GI Track does not collect, transmit, sell, or share any of your
                data.
              </span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2 w-1.5 h-1.5 rounded-full bg-clay flex-none' />
              <span>Everything you log stays on your device.</span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2 w-1.5 h-1.5 rounded-full bg-clay flex-none' />
              <span>No account is required. There’s no sign-up and no login.</span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2 w-1.5 h-1.5 rounded-full bg-clay flex-none' />
              <span>There are no servers, no analytics, and no tracking.</span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2 w-1.5 h-1.5 rounded-full bg-clay flex-none' />
              <span>
                Data leaves your device only when you explicitly choose to
                export it.
              </span>
            </li>
          </ul>
        </section>

        {/* ===== Sections ===== */}
        <Section title='What GI Track stores'>
          <p>
            Everything you enter — meals and food tags, bowel movements,
            symptoms and severity, medications and supplements, notes, optional
            meal photos, and your app settings — is stored{' '}
            <strong className='font-semibold text-umber'>
              only in a local database on your device
            </strong>
            . GI Track has no user accounts, no servers, and makes no network
            connections to send your data anywhere.
          </p>
        </Section>

        <Section title='What we collect'>
          <p>
            Nothing. GI Track contains no analytics, no advertising, no
            tracking, and no third-party data-collection SDKs. The developer
            cannot see your data and never receives it.
          </p>
        </Section>

        <Section title='When data leaves your device'>
          <p>
            Data leaves your device{' '}
            <strong className='font-semibold text-umber'>
              only when you explicitly choose to export it
            </strong>
            , using one of these features:
          </p>
          <ul className='space-y-3 pl-1'>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2 w-1.5 h-1.5 rounded-full bg-clay flex-none' />
              <span>
                <strong className='font-semibold text-umber'>Backup</strong> —
                writes your data to a file you save or share via the system share
                sheet.
              </span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2 w-1.5 h-1.5 rounded-full bg-clay flex-none' />
              <span>
                <strong className='font-semibold text-umber'>Doctor report</strong>{' '}
                — generates a PDF you share or email.
              </span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2 w-1.5 h-1.5 rounded-full bg-clay flex-none' />
              <span>
                <strong className='font-semibold text-umber'>Photos</strong> —
                meal photos you attach are read from your photo library with your
                permission and stored locally.
              </span>
            </li>
          </ul>
          <p>
            In every case, the destination is chosen by you (for example, the app
            you share to, or the person you email). GI Track does not send this
            data anywhere on its own.
          </p>
        </Section>

        <Section title='Notifications'>
          <p>
            If you enable the daily reminder, GI Track schedules a{' '}
            <strong className='font-semibold text-umber'>local</strong>{' '}
            notification on your device. No information is sent off the device to
            do this.
          </p>
        </Section>

        <Section title='Deleting your data'>
          <p>
            You can delete all logged data at any time from Settings → “Delete
            all data”. Deleting the app from your device also removes its local
            database.
          </p>
        </Section>

        <Section title='Children’s privacy'>
          <p>
            GI Track does not collect any personal information from anyone,
            including children.
          </p>
        </Section>

        <Section title='Changes to this policy'>
          <p>
            If this policy changes, the updated version will be posted here with a
            new “last updated” date.
          </p>
        </Section>

        <Section title='Contact'>
          <p>
            Questions about privacy or about GI Track? Reach out to{' '}
            <a
              href='mailto:toddalbert@gmail.com'
              className='text-clay-ink border-b border-clay-ink/60 pb-0.5 transition-colors hover:text-umber hover:border-umber'>
              toddalbert@gmail.com
            </a>
            .
          </p>
        </Section>

        <p className='mt-16 pt-8 border-t border-hair font-mono text-[12px] tracking-[0.03em] text-umber-faint'>
          © 2026 Todd Albert · GI Track
        </p>
      </article>
    </main>
  )
}
