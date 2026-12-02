# 11 — Phased Implementation Plan & Project Protection

This plan governs Phases D–H **only after explicit approval following Phase C review**. No changes to source files, dependencies, Supabase, or hosting happen prior to approval.

---

## 1. Recovery & Branching Safety Strategy

1. Verify `git status -sb` is clean on `main` (`2c1cde8` preserved as baseline safety tag or branch).
2. Create an isolated branch (`git checkout -b rebuild/supabase-backend`) OR parallel clean working directory (`git worktree` / clean target directory) before touching code, keeping `main` cleanly intact and revertible.

---

## 2. Sequenced Rebuild Phases

### Phase D — Dependency & Clean Layout Setup + Baseline Lock
- **Trigger:** Approval of Phases A–C specifications.
- **Tasks:**
  1. Create working branch (`rebuild/supabase-backend`) and optional baseline tag `baseline-ui-v1`.
  2. Install **only** `@supabase/supabase-js` (`npm install @supabase/supabase-js`), updating `public/THIRD-PARTY-LICENSES.txt` if appropriate during compliance pass.
  3. Update `.env.example` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL`) without placing real keys in Git.
  4. Verify zero visual change to public routes vs baseline (`npm run lint && npm run build`).
- **Exit Gate:** Clean build matching baseline UI 1:1.

### Phase E — Supabase Schema, Migrations & RLS Implementation
- **Tasks:**
  1. Initialize `supabase/` config (`supabase init`, set `enable_signup = false` in `config.toml`).
  2. Write migrations `0001`–`0006` (`private` schema, `admin_users`, `program_options` seed matching `courses.js`, `enquiries`, `enquiry_audit_logs`, `private.enquiry_rate_limits`, `submit_enquiry` RPC, grants & RLS policies).
  3. Apply migrations locally (`supabase db reset`) and execute full SQL security test suite (`docs/09_Testing_and_Acceptance.md` Section 2.1).
- **Exit Gate:** All allowed & denied SQL/PostgREST access assertions pass.

### Phase F — Frontend Integration & Admin Panel Build
- **Tasks:**
  1. Create `src/lib/supabaseClient.js` (SSR-safe browser client guard) and `src/hooks/useAdminAuth.js` (session + live active `admin_users` check).
  2. Update `src/utils/submitEnquiry.js` to call `supabase.rpc('submit_enquiry', ...)` (or approved Edge Function if Option 3 is selected) and surface confirmed `reference_code` cleanly in `EnquiryForm.jsx` + sync `maxLength` attributes.
  3. Build `/admin/login`, `AdminRouteGuard`, `/admin`, and enquiry detail/status drawer adhering strictly to `docs/03_UI_Design_System.md` tokens (`--pb-*`, `.bg-dotted-canvas`, `ThemeToggleButton`, Light/Dark support).
  4. Register `/admin*` routes in `src/App.jsx` with `noindex, nofollow` metadata (`useDocumentMeta({ noindex: true })`).
  5. Update `PrivacyPolicy.jsx` wording from Web3Forms to Supabase admissions storage cleanly, and normalize any brand casing discrepancy (e.g. `Home.jsx:50` `Prathambridge` -> `PrathamBridge` if approved).
- **Exit Gate:** Full end-to-end local flow (public submission -> admin triage -> status/note audit -> denied anon/non-admin attempts) works cleanly.

### Phase G — Verification & Regression Suite
- **Tasks:**
  1. Run `npm run lint`, `npm run build`, SSR/SEO verification (`28` indexable routes + `404`, zero `/admin` leaks into `sitemap.xml`).
  2. Run frontend unit tests + DB/RLS access tests + light/dark responsive viewport checks (`375px`, `768px`, `1280px`).
  3. Inspect `dist/assets/*.js` ensuring zero private secrets/keys exist in bundle.
- **Exit Gate:** Documented pass output for every test in `docs/09_Testing_and_Acceptance.md`.

### Phase H — Deployment & Handover
- **Tasks:**
  1. Update `vercel.json` and `netlify.toml` with `/admin* -> /index.html` rewrites & `X-Robots-Tag: noindex, nofollow` without breaking `/404` on invalid public routes.
  2. Apply production migrations (`supabase db push`), disable public Auth signups, provision initial admin(s) in `public.admin_users`.
  3. Configure hosting env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL`), deploy, and verify live production endpoints + Search Console setup.
