# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when working in this repository.

## Commands

- `npm run dev` — dev server on localhost:3000
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — Next.js lint
- `npm run deploy` — deploy to Firebase Hosting (`firebase deploy`)

There is no test framework configured; `npm test` does not exist.

### Local environment (important)

This is an **Apple-Silicon (arm64)** machine and the app requires **Node ≥ 16**
(Node 24 is the configured default via `~/.zshrc`). Three gotchas that produce
confusing failures:

- A **bare `node`/`npm` in a non-login shell resolves to an ancient x64
  `v14.21.3`** (Rosetta), which cannot build Next 13.4 (undici `uncaughtException`).
  Run tooling through a login shell so nvm loads: `zsh -lic 'npm run build'`.
- `node_modules` must be installed **under arm64 Node** so the matching
  `@next/swc-darwin-arm64` binary is present. If it was installed under x64 Node
  you'll only have `@next/swc-darwin-x64`; Next then falls back to the WASM SWC
  build and `next dev` throws `Cannot read properties of undefined (reading
  'config')` from the postcss-loader. Fix: reinstall under arm64 Node
  (`zsh -lic 'npm install'`).
- `next dev` **must run with the project dir as its cwd** (postcss config
  resolution is cwd-relative). `npm run dev` handles this; launching `next dev`
  from another directory reproduces the same postcss `config` error even on a
  healthy install.

## Deployment

**Static export.** `next.config.js` sets `output: 'export'`, so `npm run build`
emits plain HTML to `out/`, which Firebase Hosting serves directly from its CDN —
**no** Cloud Run / SSR backend. `firebase.json` has `cleanUrls: true` (so
`/apps/lyme-tracker/privacy` serves `out/apps/lyme-tracker/privacy.html` without
the extension) and holds the `/book` → `/books/out-of-the-fish-tank` redirect
(static exports ignore `next.config.js` `redirects()`). Deploys are **manual**
via `npm run deploy` (`firebase deploy`, project `toddalbert-com` — see
`.firebaserc`); there is no CI deploy workflow.

## Architecture

Next.js 13 App Router. Routes:

- **`app/page.js`** — the homepage. A thin orchestrator that renders the
  `app/components/home/*` sections in narrative order on the dark Ice Core
  canvas (`data-tone='dark'` on the wrapper).
- **`app/books/out-of-the-fish-tank/page.js`** — a standalone landing page for
  the book _Out of the Fish Tank_, with its own literary brand (parchment /
  terracotta palette, Oswald + Spectral) and JSON-LD `Book` structured data.
  Intentionally separate from the portfolio's visual language (Styling explains
  how it stays separate).
- **`app/apps/lyme-tracker/privacy/page.js`** — the privacy policy for the
  Lyme Tracker mobile app (URL `/apps/lyme-tracker/privacy`). A self-contained,
  no-JS static page on the site's dark Ice Core canvas; linked unobtrusively
  from the homepage footer. States that the app collects no PII or data and
  keeps everything on-device.
- **`app/apps/gi-track/privacy/page.js`** — the privacy policy for the GI Track
  mobile app (URL `/apps/gi-track/privacy`). Same self-contained, no-JS static
  page pattern and dark Ice Core canvas as the Lyme Tracker policy; also linked
  from the homepage footer. States that the app collects no data, keeps
  everything in a local on-device database, and only exports (backup, doctor
  report, photos) when the user explicitly chooses.
- **`app/apps/silly-shooter/privacy/page.js`** — the privacy policy for the
  Silly Shooter iOS game (URL `/apps/silly-shooter/privacy`). Same
  self-contained, no-JS static page pattern and dark Ice Core canvas as the
  other two policies; also linked from the homepage footer. States that the
  game collects nothing, makes no network connections at all (it plays fully
  offline), has no ads or in-app purchases, and stores only game progress
  (levels, stars, coins, missions) in local on-device storage.

`app/layout.js` holds global metadata (Open Graph / Twitter cards) and applies
the font CSS variables to `<body>`.

### Homepage sections — `app/components/home/`

`SiteNav`, `Hero`, `OperatingAtScale`, `Outcomes`, `HowILead`, `TrackRecord`,
`Range`, `Writing`, `Book`, `SiteFooter`, plus `RevealController`. Each section
is a presentational component. **List content lives in `data.js`** (stats, scale
and track-record rows, outcomes, leadership, range and writing cards, nav and
footer links, résumé / LinkedIn URLs). One-off copy sits in the component's
markup: the hero headline and lede, each section's label, title and intro, the
book blurb, the footer line.

The headline numbers (users, customers, team size, countries) repeat in
`data.js`, the hero lede (`Hero.jsx`), the footer line (`SiteFooter.jsx`), the
meta description (`app/layout.js`) and `design/og-card.html`: change them
together.

`ui.jsx` holds what the sections share: the layout class strings (`SHELL`,
`SECTION`, `SPLIT`, `COLUMN`, `LABEL`, `BTN`) and the `SectionHead` and `Rows`
components. Outcomes and Writing are the light bands (see Styling).

The hero is built to land on one screen: its headline size, min-height and stat
strip follow the viewport's height as well as its width (`100vh − 64px` is the
screen minus the sticky nav). The portrait is screened onto the navy
(`mix-blend-screen`), which works because the photo has a black studio backdrop;
a replacement photo needs one too.

### Scroll animations — `RevealController.jsx`

A single client component mounted on the homepage. It uses an
`IntersectionObserver` to drive two opt-in behaviors via data attributes:

- `data-reveal` — element fades + rises into view (gets `.is-in` when visible).
- `data-count` (+ optional `data-suffix`, `data-dec`) — number counts up once.

Server markup renders fully visible; the controller only enhances it, so no-JS
visitors and crawlers get the complete page. `prefers-reduced-motion` shows
everything immediately with final counts; pass `--force-prefers-reduced-motion`
to headless-Chrome captures, which otherwise catch the counters at 0 and leave
unrevealed sections blank. The reveal CSS (`.reveal-ready`, `.is-in`, `rise`
keyframe) lives in `globals.css` / `tailwind.config.js`.

## Styling

- **Ice Core tones.** `globals.css` defines the palette twice, as RGB-channel CSS
  variables (`--ice-bg`, `--ice-head`, `--ice-accent`, …): deep navy under
  `:root, [data-tone='dark']`, pale ice under `[data-tone='light']`.
  `tailwind.config.js` maps them to the `ice-*` colors (`bg-ice-bg`,
  `text-ice-head`, `border-ice-rule`, `bg-ice-accent text-ice-on-accent`, opacity
  modifiers included), so one set of classes renders correctly on either tone. A
  section becomes a light band by taking `data-tone='light'`. Each Ice Core page
  sets `data-tone` on its root element, which also scopes the focus ring.
- **Type** (`app/fonts.js`, via `next/font/google`): `hankenGrotesk` (body/UI,
  `font-hanken`), `bigShoulders` (Big Shoulders Display 800/900 for the uppercase
  poster headings, `font-display`), `plexMono` (IBM Plex Mono labels,
  `font-mono`). Fonts are exposed as CSS variables on `<body>`.
- **The book page keeps its own look.** Its fonts (`oswald`, `spectral`,
  `spaceMono`) live in `app/books/out-of-the-fish-tank/fonts.js`, so only that
  route preloads them; `spaceMono` rebinds `--font-mono` inside the page's
  `<main data-page='book'>`. The warm `paper` / `umber` / `clay` / `hair` colors
  in `tailwind.config.js` exist for that page alone, and `globals.css` restores
  its parchment body background and terracotta selection through
  `data-page='book'`.
- `max-w-shell` is the 1360px content column. Heavy use of arbitrary values with
  `clamp()` for fluid type and spacing.
- Path alias `@/*` maps to the project root (see `jsconfig.json`).

## Assets

`public/` is intentionally lean — only assets the live site references:
`todd-headshot.jpg` (portrait), `fishtank_cover_sm.png` (book cover),
`toddalbert-og-image.png` (social card), `Albert-Todd-resume-Dec-2026.pdf`.
App icons (`app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`) are picked
up automatically by Next's metadata conventions.

`design/` holds the sources for the rendered brand assets and is not deployed:
`og-card.html` renders the social card, `icon.html` the three app icons. Each
file's header comment has its regeneration command. `og-card.html` repeats the
hero stats, so re-render the card whenever they change.
