# PrathamBridge Website

Modern educational technology website built with React, Vite, Tailwind CSS, Framer Motion, React Router, static HTML prerendering, Schema.org JSON-LD, and Web3Forms.

## Quick Start

```bash
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_public_access_key
VITE_SITE_URL=https://www.yourdomain.com
```

> **Security Note:** Variables prefixed with `VITE_` are bundled into public client JavaScript. Never place private API secrets or email passwords in frontend environment variables.
>
> **Canonical & Sitemap Behavior:** When `VITE_SITE_URL` is configured at build time, `npm run build` automatically emits `<link rel="canonical">`, absolute Open Graph URLs, Schema.org URLs, `dist/sitemap.xml` (28 canonical routes), and an absolute `Sitemap:` entry in `dist/robots.txt`.

## Production Build & Static Prerendering

```bash
npm run lint
npm run build
```

`npm run build` compiles the client bundle, builds a temporary SSR bundle (`dist-ssr/`, removed automatically afterward), and prerenders static HTML files in `dist/` for `/`, `/about`, `/courses`, `/placements`, `/contact`, `/privacy-policy`, all 22 `/courses/<slug>` pages, and `dist/404.html` (`noindex, nofollow`).

## Hosting & Deployment Notes

- Deployment templates are included in [vercel.json](./vercel.json) and [netlify.toml](./netlify.toml):
  - Unknown paths fall through to `404.html` with true **HTTP `404`** status (avoiding SPA soft-404s).
  - Baseline HTTP security headers and `/assets/*` immutable caching are pre-configured.
  - Netlify deploy previews apply `X-Robots-Tag: noindex, nofollow`.
- Third-party open-source attribution notices are included in [public/THIRD-PARTY-LICENSES.txt](./public/THIRD-PARTY-LICENSES.txt) and served at `/THIRD-PARTY-LICENSES.txt`.
