import Link from 'next/link'

export const metadata = {
  title: 'Silly Shooter — Privacy Policy | Todd H. Albert',
  description:
    'Privacy policy for Silly Shooter: no accounts, no data collection, no ads, and no internet connection. Your game progress is stored only on your device.',
  alternates: {
    canonical: 'https://www.toddalbert.com/apps/silly-shooter/privacy',
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Silly Shooter — Privacy Policy',
    description:
      'No accounts, no data collection, no ads, no tracking. The game runs entirely on your device.',
    url: 'https://www.toddalbert.com/apps/silly-shooter/privacy',
    siteName: 'toddalbert.com',
    locale: 'en_US',
    type: 'website',
  },
}

const LAST_UPDATED = 'August 13, 2026'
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

function Bullet({ children }) {
  return (
    <li className='flex gap-3'>
      <span aria-hidden='true' className='mt-2.5 w-1.5 h-1.5 bg-ice-accent flex-none' />
      <span>{children}</span>
    </li>
  )
}

export default function SillyShooterPrivacyPage() {
  return (
    <main data-tone='dark' className='font-hanken text-ice-body min-h-screen bg-ice-bg antialiased'>
      {/* back to portfolio */}
      <div className='border-b border-ice-rule'>
        <div className='max-w-3xl mx-auto px-6 py-4 flex items-center justify-between text-sm tracking-wide'>
          <Link href='/' className='text-ice-muted hover:text-ice-head transition-colors'>
            ← Todd&nbsp;H.&nbsp;Albert
          </Link>
          <span className='font-mono text-ice-accent uppercase tracking-[0.1em] text-xs'>
            Silly Shooter
          </span>
        </div>
      </div>

      <article className='max-w-3xl mx-auto px-6 pt-16 pb-24 md:pt-20'>
        {/* ===== Header ===== */}
        <header>
          <p className={`${EYEBROW} mb-5`}>Silly Shooter</p>
          <h1 className='font-display font-black uppercase text-[clamp(3rem,9vw,5rem)] leading-[0.88] tracking-[0.004em] text-ice-head'>
            Privacy Policy
          </h1>
          <div className='mt-6 w-16 h-0.5 bg-ice-accent' aria-hidden='true' />
          <p className='mt-6 text-lg leading-relaxed text-ice-muted'>
            Silly Shooter is a puzzle game, and that is all it is. It has no
            accounts, no ads, and no internet connection. Nothing about you or
            your play ever leaves your device.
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
            <Bullet>
              Silly Shooter does not collect, transmit, sell, or share any data.
            </Bullet>
            <Bullet>
              No account is required. There’s no sign-up and no login.
            </Bullet>
            <Bullet>
              There are no servers, no analytics, no tracking, and no
              advertising.
            </Bullet>
            <Bullet>
              The game makes no network connections and plays entirely offline.
            </Bullet>
            <Bullet>
              Your progress is saved only on your device, and never anywhere
              else.
            </Bullet>
          </ul>
        </section>

        {/* ===== Sections ===== */}
        <Section title='What Silly Shooter stores'>
          <p>
            Only your game progress. That means the levels you have cleared, the
            stars you earned on each one, your coin balance, the power-up bands
            you own, which tutorial cards you have already seen, and your daily
            missions and streak.
          </p>
          <p>
            All of it is stored{' '}
            <strong className='font-semibold text-ice-head'>
              only in the app’s local storage on your device
            </strong>{' '}
            using the standard iOS mechanism for app preferences. It is a
            handful of numbers about a game. It contains no personal
            information of any kind — no name, email address, phone number,
            contacts, location, photos, or device identifiers.
          </p>
        </Section>

        <Section title='What we collect'>
          <p>
            Nothing. Silly Shooter contains no analytics, no advertising, no
            crash reporting, no tracking, and no third-party data-collection
            SDKs. The developer cannot see your progress, your play, or anything
            else about you, and never receives any of it.
          </p>
        </Section>

        <Section title='Network access'>
          <p>
            Silly Shooter makes{' '}
            <strong className='font-semibold text-ice-head'>
              no network connections at all
            </strong>
            . The entire game — every level, every image, every sound — ships
            inside the app and runs on your device. It works identically in
            airplane mode.
          </p>
        </Section>

        <Section title='Purchases'>
          <p>
            There are no in-app purchases and no subscriptions. The coins in the
            game are earned by playing, exist only on your device, and have no
            real-world value. No payment information is ever requested or
            handled.
          </p>
        </Section>

        <Section title='Haptics and sound'>
          <p>
            The game uses your device’s haptic engine and speaker to provide
            feedback while you play. This happens entirely on the device and
            sends no information anywhere.
          </p>
        </Section>

        <Section title='Deleting your data'>
          <p>
            Deleting Silly Shooter from your device removes its locally stored
            progress along with it. Because nothing is ever sent off the device,
            there is no server-side copy to request, export, or delete.
          </p>
        </Section>

        <Section title='Children’s privacy'>
          <p>
            Silly Shooter collects no personal information from anyone,
            including children. There is no advertising, no chat, no social
            features, no user-generated content, and no way for the app to
            contact anyone or be contacted through it.
          </p>
        </Section>

        <Section title='Changes to this policy'>
          <p>
            If this policy changes, the updated version will be posted here with
            a new “last updated” date.
          </p>
        </Section>

        <Section title='Contact'>
          <p>
            Questions about privacy or about Silly Shooter? Reach out to{' '}
            <a
              href='mailto:toddalbert@gmail.com'
              className='text-ice-accent border-b border-ice-accent/60 pb-0.5 transition-colors hover:text-ice-head hover:border-ice-head'>
              toddalbert@gmail.com
            </a>
            .
          </p>
        </Section>

        <p className='mt-16 pt-8 border-t border-ice-rule font-mono text-[12px] tracking-[0.03em] text-ice-soft'>
          © 2026 Todd H. Albert · Silly Shooter
        </p>
      </article>
    </main>
  )
}
