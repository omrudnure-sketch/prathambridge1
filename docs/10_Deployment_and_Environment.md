# 10 — Deployment & Environment Configuration

## 1. Existing Environment & Hosting Baseline (Verified Facts)

- **Existing `.env.example`:**
  - `VITE_WEB3FORMS_ACCESS_KEY=` (Web3Forms client key; replaced by Supabase in target architecture)
  - `VITE_SITE_URL=` (optional canonical production origin, e.g. `https://prathambridge.com`)
- **Existing Hosting Configs:**
  - `vercel.json`: `cleanUrls: true`, `trailingSlash: false`, security headers + HSTS + immutable `/assets/*` caching.
  - `netlify.toml`: `command = "npm run build"`, `publish = "dist"`, deploy-preview `X-Robots-Tag: noindex, nofollow`, wildcard `/* -> /404.html` (`status = 404`).

---

## 2. Target Environment Variables (Proposed Rebuild)

### Frontend Public Build Variables (`VITE_*` — Safe Only)
| Variable | Required? | Purpose | Exposed in Client JS? |
|---|---|---|---|
| `VITE_SUPABASE_URL` | Required in live env | Supabase Project API HTTPS URL (`https://<ref>.supabase.co`) | Yes (public URL) |
| `VITE_SUPABASE_ANON_KEY` | Required in live env | Supabase public `anon` JWT / publishable key | Yes (safe only because RLS & grants lock down all PII) |
| `VITE_SITE_URL` | Required for prod SEO | Canonical domain (`https://...`, no trailing slash) | Used at build time (`scripts/prerender.mjs` + runtime fallback) |

**Forbidden in Frontend / `.env` Client Files:**
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_DB_PASSWORD` / connection string (`postgresql://...`)
- JWT secret keys (`SUPABASE_JWT_SECRET`)
*(If a Supabase Edge Function is later chosen via Option 3, secrets live strictly inside Supabase Edge Function Secrets (`supabase secrets set`), never in Vite `.env`.)*

---

## 3. Hosting Updates Required During Phase H (Not Yet Applied)

Notice how `/admin` routes interact with static hosting:
- Currently `vercel.json` and `netlify.toml` serve static prerendered HTML files (`dist/<route>/index.html`) cleanly and route unknown URLs to `/404.html` (`404` status).
- Because `/admin/login`, `/admin`, and `/admin/enquiries/:id` are **un-prerendered client routes**:
  - **Netlify (`netlify.toml`):** Must rewrite `/admin` and `/admin/*` to `/index.html` with `status = 200` (placed **above** `/* -> /404.html`), while adding `X-Robots-Tag = "noindex, nofollow"` on `/admin*` headers!
  - **Vercel (`vercel.json`):** Add explicit `"rewrites": [{ "source": "/admin", "destination": "/index.html" }, { "source": "/admin/(.*)", "destination": "/index.html" }]` and `"X-Robots-Tag": "noindex, nofollow"` header rule for `/admin/(.*)` so unknown public URLs **continue returning true HTTP `404`** while direct browser refreshes on `/admin` or `/admin/login` load the SPA cleanly!

---

## 4. Production Deployment & Migration Checklist

1. Link clean Supabase production project; verify **"Allow new users to sign up"** is **disabled** in Supabase Auth settings.
2. Push verified SQL migrations (`supabase db push`) and verify `is_active_admin()`, grants, and RLS policies are active.
3. Provision initial authorized admin user(s) in Supabase Auth (invite/create) and insert matching active row(s) into `public.admin_users`.
4. Configure hosting env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL`) and HTTP -> HTTPS + `www`/root canonical domain `301` redirects.
5. Deploy updated build (`npm run lint && npm run build`) and run live post-deploy checks:
   - Public routes & SSR HTML + canonical + `sitemap.xml` + `robots.txt`.
   - Unknown URL -> `404` status.
   - Public enquiry submission persistence + negative anonymous `GET /rest/v1/enquiries` `401/403` check.
   - Admin login & triage verification.
   - Google Search Console property verification & `/sitemap.xml` submission.
