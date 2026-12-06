# toddalbert.com

Personal site for Todd H. Albert — a single-page executive portfolio plus a
landing page for the book _Out of the Fish Tank_. Built with Next.js (App
Router), Tailwind CSS, and deployed to Firebase Hosting.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server on localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run Next.js linting |
| `npm run deploy` | Deploy to Firebase Hosting (`firebase deploy`) |

There is no test framework configured in this project.

## Structure

- **`app/page.js`** — homepage; composes the section components in narrative order.
- **`app/components/home/`** — the homepage sections (`Hero`, `OperatingAtScale`,
  `Outcomes`, `HowILead`, `TrackRecord`, `Range`, `Writing`, `Book`,
  `SiteNav`, `SiteFooter`) plus `RevealController` (scroll-reveal animations),
  `ui.jsx` (shared layout classes and components) and `data.js` (most section
  content: stats, cards, links).
- **`app/books/out-of-the-fish-tank/`** — standalone book landing page with its
  own typographic brand, its own fonts module, and JSON-LD structured data.
- **`app/apps/*/privacy/page.js`** — privacy policies for the Lyme Tracker, GI
  Track and Silly Shooter apps.
- **`app/layout.js`** — root layout, global metadata, and Open Graph tags.
- **`app/fonts.js`** — Google fonts via `next/font` for the site (Hanken Grotesk,
  Big Shoulders Display, IBM Plex Mono).
- **`public/`** — static assets (portrait, book cover, résumé PDF, OG image).
- **`design/`** — sources for the social card and app icons; not deployed.

## Editing content

Most homepage copy and data — stats, leadership cards, track record, writing
links, nav, and footer — lives in `app/components/home/data.js`. Editing it
updates the corresponding sections without touching component markup.

## Deployment

A static export: `npm run build` writes plain HTML to `out/`, and
`npm run deploy` publishes that folder to Firebase Hosting (project
`toddalbert-com`, see `firebase.json` / `.firebaserc`). Nothing is rendered on a
server.
