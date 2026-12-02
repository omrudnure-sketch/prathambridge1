# PrathamBridge Website

Modern educational technology website built with React, Vite, Tailwind CSS, Framer Motion, React Router, and Web3Forms.

## Quick Start

```bash
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` and add your public Web3Forms access key:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_public_access_key
VITE_SITE_URL=https://yourdomain.com
```

> **Security Note:** Variables prefixed with `VITE_` are bundled into public client JavaScript. Never place private API secrets or email passwords in frontend environment variables.

## Updating Content & Placeholders

All structured data is separated from presentation inside `src/data/`:

- `src/data/courses.js` — All 22 programs across 5 categories (`FullStack Development`, `Frontend Development`, `Mobile Application`, `Basic Courses`, `Other Specialized Courses`). Update `duration`, `eligibility`, and `curriculum` modules when final batch syllabi are confirmed.
- `src/data/siteContent.js` — Brand details, sample contact info (`contact`), navigation, homepage sections, and About page narrative (`about.story` & `about.team`).
- `src/data/placements.js` — Career preparation roadmap, FAQs, and data-guarded `verifiedStats`, `hiringPartners`, and `studentStories` arrays.
- `src/components/layout/BrandLogo.jsx` & `public/logo/prathambridge-mark.svg` — Replace with the finalized official logo asset.

## Production Build & Deployment

```bash
npm run lint
npm run build
```

The production build outputs to `dist/`.

### SPA Routing Note
Because this project uses client-side routing (`BrowserRouter`), configure your static hosting provider to serve `index.html` for unknown paths so direct visits or browser refreshes on nested routes (e.g. `/courses/mern-stack-development`, `/about`, `/placements`) load properly. Adapt the rewrite rule once your hosting provider (Vercel, Netlify, Cloudflare Pages, Nginx, Apache, etc.) is finalized.
