/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every route is statically prerenderable, so export plain HTML to `out/` and
  // serve it directly from Firebase Hosting's CDN — no Cloud Run SSR backend.
  // NOTE: next.config `redirects()` are NOT applied to a static export; the
  // `/book` redirect now lives in firebase.json under `hosting.redirects`.
  output: 'export',
}

module.exports = nextConfig
