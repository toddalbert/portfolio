/** @type {import('tailwindcss').Config} */

// An Ice Core colour reads its value from a CSS variable that [data-tone] sets
// in globals.css, so the same class works on a dark band and on a light one.
const tone = (name) => `rgb(var(--ice-${name}) / <alpha-value>)`

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // 2026 homepage redesign tokens (executive authority brand)
      colors: {
        ink: {
          DEFAULT: '#0E1A22', // primary dark background
          deep: '#0B151C', // ribbon / book / footer background
          panel: '#16252E', // hero portrait panel
        },
        cream: {
          DEFAULT: '#ECE6D8', // primary text on dark
          bright: '#F4EFE4', // headings on dark
        },
        sand: {
          DEFAULT: '#F3EDE1', // light section background
          card: '#FBF7EF', // card surface on light
          ink: '#221E18', // text on light
          muted: '#5C564B', // body text on light
          label: '#8A8272', // mono labels on light
          eyebrow: '#A67528', // section eyebrows on light
        },
        slate: {
          1: '#B9C2C6',
          2: '#9FB2BA',
          3: '#8E9BA1',
          4: '#C8CDD0',
          5: '#C2CACE',
        },
        accent: {
          DEFAULT: '#D99A45',
          hover: '#E8AE5C',
          soft: '#D8B98A',
        },

        // Ice Core — the site palette (homepage + app privacy pages).
        ice: {
          bg: tone('bg'), // band background
          panel: tone('panel'), // raised surface on the band
          rule: tone('rule'), // hairlines
          rule2: tone('rule2'), // stronger rules / control borders
          head: tone('head'), // headings and emphasised text
          body: tone('body'), // body text
          muted: tone('muted'), // secondary text
          soft: tone('soft'), // labels / fine print
          accent: tone('accent'),
          'on-accent': tone('on-accent'), // text on an accent fill
        },

        // Warm-editorial tokens — the book page's parchment palette.
        paper: {
          DEFAULT: '#F4EEE3', // page background
          card: '#FAF6EE', // card / panel surface on light
          alt: '#EFE7D8', // alternating section background
          portrait: '#EBE2D2', // headshot frame backdrop
        },
        umber: {
          DEFAULT: '#26201A', // headings / near-black on light
          body: '#463C32', // primary body text
          muted: '#6B5F51', // secondary body text
          soft: '#74685A', // tertiary / nav
          faint: '#73695C', // faint inline notes (AA-tuned from spec #8A7E6E)
          label: '#746959', // uppercase row labels (AA-tuned from spec #A2937D)
          placeholder: '#CABBA0', // image placeholder text
        },
        hair: {
          DEFAULT: '#E4DACA', // hairline borders / grid gaps on light
          strong: '#D6C8B3', // card borders / button borders
        },
        clay: {
          DEFAULT: '#B45B3C', // terracotta accent — large display text + dots/borders
          ink: '#9F5135', // darker terracotta for SMALL accent text (AA ≥4.5 on light bgs)
          light: '#D08658', // accent on dark sections
          glow: '#E8C9A8', // accent hover glow on dark
        },
      },
      fontFamily: {
        hanken: ['var(--font-hanken)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', '"Arial Narrow"', 'sans-serif'],
        // IBM Plex Mono site-wide; the book page swaps in Space Mono.
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        shell: '1360px', // homepage content column
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [
    require('@tailwindcss/aspect-ratio')
  ],
}
