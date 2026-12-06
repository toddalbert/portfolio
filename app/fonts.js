import { Hanken_Grotesk, Big_Shoulders_Display, IBM_Plex_Mono } from 'next/font/google'

// Site type (homepage + app privacy pages):
//   Hanken Grotesk (body / UI), Big Shoulders Display (condensed poster
//   headings), IBM Plex Mono (labels).
// The book page's own faces live beside it (app/books/out-of-the-fish-tank/fonts.js)
// so the rest of the site doesn't preload them.
export const hankenGrotesk = Hanken_Grotesk({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-hanken',
})

export const bigShoulders = Big_Shoulders_Display({
  weight: ['800', '900'],
  subsets: ['latin'],
  variable: '--font-display',
})

export const plexMono = IBM_Plex_Mono({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-mono',
})
