import Link from 'next/link'

export const metadata = {
  title: 'Lyme Tracker — Privacy Policy | Todd H. Albert',
  description:
    'Privacy policy for Lyme Tracker: no accounts, no personal information, and no symptom data ever leaves your device. You control your data, your exports, and what you share with your doctor.',
  alternates: {
    canonical: 'https://www.toddalbert.com/apps/lyme-tracker/privacy',
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Lyme Tracker — Privacy Policy',
    description:
      'No accounts, no personal information, no data collection. Everything you log stays on your device.',
    url: 'https://www.toddalbert.com/apps/lyme-tracker/privacy',
    siteName: 'toddalbert.com',
    locale: 'en_US',
    type: 'website',
  },
}

const LAST_UPDATED = 'July 9, 2026'
const EYEBROW =
  "flex items-center gap-[10px] font-mono text-[12px] tracking-[0.06em] text-ice-muted before:content-[''] before:flex-none before:w-[9px] before:h-[9px] before:bg-ice-accent"

function Section({ title, children }) {
  return (
    <section className='mt-12'>
      <h2 className='font-display font-extrabold uppercase text-[clamp(1.6rem,3.2vw,2.1rem)] leading-none tracking-[0.01em] text-ice-head'>
        {title}
      </h2>
      <div className='mt-4 space-y-4 text-[1.05rem] leading-relaxed text-ice-body'>
        {children}
      </div>
    </section>
  )
}

export default function LymeTrackerPrivacyPage() {
  return (
    <main data-tone='dark' className='font-hanken text-ice-body min-h-screen bg-ice-bg antialiased'>
      {/* back to portfolio */}
      <div className='border-b border-ice-rule'>
        <div className='max-w-3xl mx-auto px-6 py-4 flex items-center justify-between text-sm tracking-wide'>
          <Link href='/' className='text-ice-muted hover:text-ice-head transition-colors'>
            ← Todd&nbsp;H.&nbsp;Albert
          </Link>
          <span className='font-mono text-ice-accent uppercase tracking-[0.1em] text-xs'>
            Lyme Tracker
          </span>
        </div>
      </div>

      <article className='max-w-3xl mx-auto px-6 pt-16 pb-24 md:pt-20'>
        {/* ===== Header ===== */}
        <header>
          <p className={`${EYEBROW} mb-5`}>Lyme Tracker</p>
          <h1 className='font-display font-black uppercase text-[clamp(3rem,9vw,5rem)] leading-[0.88] tracking-[0.004em] text-ice-head'>
            Privacy Policy
          </h1>
          <div className='mt-6 w-16 h-0.5 bg-ice-accent' aria-hidden='true' />
          <p className='mt-6 text-lg leading-relaxed text-ice-muted'>
            Lyme Tracker is built on a simple principle: your health information
            is yours. It never leaves your phone, and it never comes to us.
          </p>
          <p className='mt-4 font-mono text-[12px] tracking-[0.06em] uppercase text-ice-soft'>
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        {/* ===== The short version ===== */}
        <section className='mt-12 border border-ice-rule2 bg-ice-panel px-7 py-7'>
          <p className='font-mono uppercase tracking-[0.1em] text-xs text-ice-head mb-4'>
            The short version
          </p>
          <ul className='space-y-3 text-[1.05rem] leading-relaxed text-ice-body'>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2.5 w-1.5 h-1.5 bg-ice-accent flex-none' />
              <span>We don’t collect any personal information (PII).</span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2.5 w-1.5 h-1.5 bg-ice-accent flex-none' />
              <span>We don’t collect your symptom data — or any data at all.</span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2.5 w-1.5 h-1.5 bg-ice-accent flex-none' />
              <span>Everything you log stays on your device.</span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2.5 w-1.5 h-1.5 bg-ice-accent flex-none' />
              <span>No account is required. There’s no sign-up and no login.</span>
            </li>
            <li className='flex gap-3'>
              <span aria-hidden='true' className='mt-2.5 w-1.5 h-1.5 bg-ice-accent flex-none' />
              <span>You control your data, your exports, and what you share with your doctor.</span>
            </li>
          </ul>
        </section>

        {/* ===== Sections ===== */}
        <Section title='Information we collect'>
          <p>
            None. Lyme Tracker does not collect, transmit, or store any of your
            information on our servers — because there are no servers. We do not
            gather personally identifiable information such as your name, email
            address, phone number, date of birth, or location, and we do not
            gather the symptoms, notes, triggers, or health details you record
            in the app.
          </p>
        </Section>

        <Section title='Where your data lives'>
          <p>
            Everything you enter — symptoms, severity, dates, notes, triggers,
            and any other details — is stored locally on your device and nowhere
            else. It is not uploaded to the cloud, backed up to our systems, or
            shared with us or any third party.
          </p>
          <p>
            Because your data lives only on your device, it is tied to that
            device. If you delete the app or reset your device without first
            exporting your data, that data is permanently gone. We have no copy
            and cannot recover it for you.
          </p>
        </Section>

        <Section title='No account needed'>
          <p>
            Lyme Tracker has no accounts, no sign-up, and no login. You don’t
            give us an email address or create a password, and there is no
            profile of you anywhere. You can start using the app immediately, and
            we never know who you are.
          </p>
        </Section>

        <Section title='You control sharing and exports'>
          <p>
            You decide if, when, and with whom your information is shared.
            Nothing is shared automatically. If you choose to export your data —
            for example, to bring a summary to a doctor’s appointment — that
            export happens on your device, at your direction, using your phone’s
            own sharing tools.
          </p>
          <p>
            Once you send an export to someone else (such as your physician or a
            caregiver) or hand it to another app, this policy no longer governs
            what happens to that copy. How that recipient or app handles the data
            is up to them and their own privacy practices.
          </p>
        </Section>

        <Section title='Analytics and tracking'>
          <p>
            We don’t use analytics, advertising, trackers, or third-party SDKs to
            monitor how you use the app. There are no cookies, no device
            fingerprinting, and no usage reporting sent back to us.
          </p>
        </Section>

        <Section title='Children’s privacy'>
          <p>
            Because Lyme Tracker collects no data at all, it collects no data
            from children. Nothing you or anyone else enters is transmitted to us
            or to any third party.
          </p>
        </Section>

        <Section title='Changes to this policy'>
          <p>
            If this policy ever changes, the updated version will be posted on
            this page with a new “last updated” date. Any future change will keep
            the same commitment: your health data stays on your device and under
            your control.
          </p>
        </Section>

        <Section title='Contact'>
          <p>
            Questions about this policy or about Lyme Tracker? Reach out to{' '}
            <a
              href='mailto:toddalbert@gmail.com'
              className='text-ice-accent border-b border-ice-accent/60 pb-0.5 transition-colors hover:text-ice-head hover:border-ice-head'>
              toddalbert@gmail.com
            </a>
            .
          </p>
        </Section>

        <p className='mt-16 pt-8 border-t border-ice-rule font-mono text-[12px] tracking-[0.03em] text-ice-soft'>
          © 2026 Todd H. Albert · Lyme Tracker
        </p>
      </article>
    </main>
  )
}
