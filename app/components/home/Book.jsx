import Link from 'next/link'
import { SHELL, SECTION, BTN, SectionHead } from './ui'

// New book: Out of the Fish Tank feature.
export default function Book() {
  return (
    <section id='book' aria-labelledby='book-h' className={SECTION}>
      <div
        className={`${SHELL} grid gap-y-10 gap-x-[clamp(28px,6vw,96px)] items-center md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}>
        <div>
          <SectionHead id='book-h' label='New book' title='Out of the Fish Tank'>
            I spent years reconstructing the life of my ancestor Chaim Zeidler — a Galician Jew who survived captivity
            in the First World War, lived under a series of assumed identities, and finally remade himself in Brooklyn.
            A family that wouldn’t be erased, pieced back together from the records it left behind.
          </SectionHead>
          <p className='mt-[clamp(18px,2.2vw,30px)]'>
            <Link href='/books/out-of-the-fish-tank' className={BTN}>
              About the book ↗
            </Link>
          </p>
        </div>
        <img
          src='/fishtank_cover_sm.png'
          alt='Out of the Fish Tank — book cover'
          width={432}
          height={666}
          className='block w-[clamp(180px,24vw,320px)] h-auto shadow-[0_30px_70px_rgba(0,0,0,.45)] md:justify-self-end'
        />
      </div>
    </section>
  )
}
