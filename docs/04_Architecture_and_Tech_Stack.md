# 04 — Architecture & Technology Stack

## 1. Verified Baseline Architecture (`2c1cde8`)

- **Frontend Stack:** React `^19.3.1`, Vite `^8.4.0` (`@vitejs/plugin-react ^6.3.0`), Tailwind CSS `^4.3.5` (`@tailwindcss/vite ^4.3.5`), React Router `^7.18.7`, Framer Motion `^14.14.0`, Lucide Icons `^1.85.0`, `clsx` `^2.1.1`, `tailwind-merge` `^3.7.2`.
- **Static SEO Prerender Pipeline:** Build executes `vite build`, builds `src/entry-server.js` into temporary `dist-ssr/`, then `scripts/prerender.mjs` writes `29` static HTML files (`28` indexable + `404.html`), `dist/sitemap.xml`, and `dist/robots.txt`.
- **Browser Hydration:** `src/main.jsx` uses `hydrateRoot` when `#root` has prerendered markup and falls back to `createRoot` on client-only dev routes (`vite`).
- **Existing Submission Path:** Client posts directly from browser to Web3Forms (`https://api.web3forms.com/submit`) with no server persistence, rate limiting, or admin workflow.

---

## 2. Confirmed Target Stack & Single New Runtime Dependency

- **Keep Unchanged:** React `19`, Vite `8`, Tailwind v4 (`@tailwindcss/vite`), React Router `7`, Framer Motion `14`, Lucide React, `oxlint`, existing CSS tokens, and `scripts/prerender.mjs`.
- **Add Only After Phase C Approval:** `@supabase/supabase-js` (official typed Supabase JS client; no Redux, Axios, Prisma, Drizzle, Next.js migration, or UI component framework needed).
- **Supabase Client Separation:**
  - Introduce `src/lib/supabaseClient.js` initialized lazily in the browser only when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured (and guarded safely during Node build-time SSR prerendering where admin screens are never prerendered or browser sessions do not exist).
  - Never create or reference a `service_role` Supabase client anywhere under `src/` or `scripts/prerender.mjs`.

---

## 3. Critical Architecture Decision: Trusted Enquiry Submission Boundary

The security specification requires:
1. Public visitors (`anon`) must **not** read, enumerate, update, or delete enquiries.
2. Input must be validated on both client and trusted server boundaries.
3. Spam protection, rate limiting, and duplicate suppression must be evaluated cleanly.
4. Confirm success **only after** persistence completes.

### Comparison of Options

| Option | How It Works | Meets Requirements? | Complexity & Dependencies |
|---|---|---|---|
| **Option 1: Direct Anonymous `INSERT` (`anon` table grant)** | Client calls `supabase.from('enquiries').insert(...)` directly with RLS `WITH CHECK` | **Insufficient:** Returning a reference ticket triggers `.select()` which fails when `anon` `SELECT` is revoked; rate limiting per IP/email cannot query recent rows without either leaking counts or opening security holes | Minimal, but weak on rate-limit & receipt feedback |
| **Option 2 (Recommended Simplest Boundary): PostgreSQL `SECURITY DEFINER` RPC (`public.submit_enquiry`)** | Browser calls `supabase.rpc('submit_enquiry', payload)`. `anon` has `REVOKE ALL` on tables and `GRANT EXECUTE` strictly on `public.submit_enquiry`. Function validates fields, checks honeypot, reads client IP/UA metadata from PostgREST `request.headers`, enforces rate limit & cooldown dedupe in a private non-exposed schema table (`private.enquiry_rate_limits`), inserts into `public.enquiries`, and returns minimal receipt (`ok`, `reference_code`, `submitted_at`). | **Yes — Fully:** Zero table `INSERT`/`SELECT` exposure to `anon`, full server-side validation + rate limiting + duplicate check + atomic receipt without deploying Edge Functions or third-party infrastructure | **Simplest server boundary**; pure versioned SQL migration |
| **Option 3 (Optional Add-On): Supabase Edge Function (`submit-enquiry`)** | Browser `fetch`es a Deno Edge Function holding `SUPABASE_SERVICE_ROLE_KEY` server-side; Edge Function verifies CAPTCHA token (e.g., Turnstile), triggers transactional advisor email, and calls DB insert | **Yes + Email/CAPTCHA:** Required **only if** external CAPTCHA verification or instant SMTP/Resend/Web3Forms advisor email alert on submit is needed in Phase 1 | Higher: adds Edge Function deploy + secret management + optional email provider |

**Proposed Primary Choice:** Default to **Option 2 (`public.submit_enquiry` `SECURITY DEFINER` PostgreSQL RPC)** so there are zero extra runtimes, zero external SaaS keys, and zero server-side dependencies beyond Supabase PostgreSQL—while leaving the transport isolated behind `src/utils/submitEnquiry.js` so adding an Edge Function later (`Option 3`) for CAPTCHA or transactional email requires changing only that single client wrapper (pending client confirmation in `docs/12_Decision_Log.md`).

---

## 4. Target System Diagram

```
+-----------------------------------------------------------------------+
| Browser Client (React 19 + Vite + React Router 7 + ThemeContext)      |
|                                                                       |
|  Public Pages (SSR Prerendered: /, /about, /courses/*, /placements,   |
|  /contact, /privacy-policy)                                           |
|    -> <EnquiryForm /> -> validateEnquiryForm() -> submitEnquiry()     |
|                                                                       |
|  Admin Routes (Client-Only, noindex: /admin/login, /admin,            |
|  /admin/enquiries/:id)                                                |
|    -> Supabase Auth session (signInWithPassword) -> Admin UI          |
+------------------------------+----------------------------------------+
                               | HTTPS (VITE_SUPABASE_URL + anon key JWT)
                               v
+-----------------------------------------------------------------------+
| Supabase Platform                                                     |
|                                                                       |
|  1. Supabase Auth (Public signup DISABLED; admin users pre-provisioned|
|     or invite-only)                                                   |
|                                                                       |
|  2. PostgreSQL (RLS ENABLED on ALL exposed public tables)             |
|     - public.submit_enquiry(...) [SECURITY DEFINER RPC]               |
|       -> validates payload, enforces private.enquiry_rate_limits      |
|       -> inserts public.enquiries, returns reference_code             |
|     - public.admin_users (active allowlist, verified live in RLS)     |
|     - public.program_options (22 tracks + counselling lookup)         |
|     - public.enquiries (SELECT/UPDATE strictly for is_active_admin()) |
|     - public.enquiry_audit_logs (status/note change audit log)        |
+-----------------------------------------------------------------------+
```

---

## 5. Prerendering vs Runtime Dynamic Routes Compatibility

- `scripts/prerender.mjs` continues prerendering **only** `ALL_INDEXABLE_ROUTES` (`28` public pages) + `/404`.
- **Material Safety Rule:** `src/lib/supabaseClient.js` must guard `typeof window !== 'undefined'` cleanly or only be imported inside browser hooks/actions so `vite build --ssr src/entry-server.js` runs in Node with zero `window`/`localStorage` crashes even if `VITE_SUPABASE_*` variables are unset at static CI preview time.
- Admin routes (`/admin/login`, `/admin`, `/admin/enquiries/:id`) render cleanly in the client under `<Suspense>` / client guard without ever exposing private admin layouts or API lookups during public SSR prerendering, and emit `<meta name="robots" content="noindex, nofollow" />` via `useDocumentMeta({ noindex: true })`.
