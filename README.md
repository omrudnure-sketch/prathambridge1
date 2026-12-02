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

`npm run build` runs three steps:
1. Client production bundle (`dist/`).
2. SSR server bundle compilation (`dist-ssr/`, removed automatically after prerendering).
3. Static HTML prerendering (`scripts/prerender.mjs`) emitting static HTML for `/`, `/about`, `/courses`, `/placements`, `/contact`, `/privacy-policy`, all 22 `/courses/<slug>` pages, and `dist/404.html` (`noindex, nofollow`).

## Hosting & Deployment Notes

- Pre-configured templates are included in [vercel.json](./vercel.json) and [netlify.toml](./netlify.toml):
  - Unknown paths fall through to `404.html` with true **HTTP `404`** status (avoiding SPA soft-404s).
  - Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) and immutable `/assets/*` caching are pre-configured.
  - Deploy previews on Netlify apply `X-Robots-Tag: noindex, nofollow`.
- Once your final domain is connected in hosting/DNS:
  1. Choose either `www` or apex (non-`www`) as your primary domain and configure a `301`/`308` redirect from the alternate host and HTTP -> HTTPS in your DNS/CDN dashboard.
  2. Set matching `VITE_SITE_URL` in hosting environment variables and trigger a fresh build.
