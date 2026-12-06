import { Oswald, Spectral, Space_Mono } from 'next/font/google'

// "Out of the Fish Tank" (literary) brand — echoes the cover:
// a heavy, condensed sans for display (the title), a serif for body (the subtitle).
export const oswald = Oswald({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-oswald',
})

export const spectral = Spectral({
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-spectral',
})

// The book page's label face. It takes over the site's --font-mono (IBM Plex
// Mono) inside the book page only, so `font-mono` there stays Space Mono.
export const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
})
