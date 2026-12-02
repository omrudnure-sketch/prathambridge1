# AGENTS.md — Repository Engineering & Rebuild Rules

## 1. Document Status & Scope

- **Phase:** Phase A (Audit) & Phase B (Specification) complete; awaiting Phase C review and explicit approval before any code, dependency, database, or environment changes.
- **Fact vs Proposal Separation:** Every rule referencing existing files describes **verified facts** observed at commit `2c1cde8` (`main`) plus user-approved baseline UI refinement updating uppercase eyebrow labels to `font-display` in Warm Charcoal Slate (`--pb-eyebrow`). Rebuild instructions describe **confirmed constraints** and **proposed workflow**.

---

## 2. Non-Negotiable Constraints

1. **Preserve the Existing UI:**
   - Do not redesign public pages, typography, color palettes, responsive breakpoints, theme transition behavior, or Framer Motion interactions.
   - Keep `Home`, `About`, `Courses`, `CourseDetail`, `Placements`, `Contact`, `PrivacyPolicy`, and `NotFound` visually faithful to the existing baseline.
   - Any new pages (e.g., `/admin/login`, `/admin/*`) must reuse existing `--pb-*` CSS variables, `Plus Jakarta Sans` + `Inter`, and UI primitives (`Button`, `Badge`, `ThemeContext`, fixed `.bg-dotted-canvas` layout).
2. **Confirmed Stack Decisions:**
   - **Frontend:** React + Vite (`react`, `react-dom`, `react-router-dom`, `tailwindcss` v4 via `@tailwindcss/vite`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`).
   - **Backend & Auth:** Supabase PostgreSQL + Supabase Auth for explicitly provisioned administrators.
   - Do not introduce extra UI frameworks, third-party SaaS backends, ORMs, or Edge Functions unless approved in `docs/12_Decision_Log.md`.
3. **Zero Fabrication Policy:**
   - Never fabricate placement metrics, partner companies, testimonials, instructor/mentor bios, course pricing, batch durations, or live domain URLs (`SITE_CONTENT.testimonials`, `PLACEMENTS_CONTENT.verifiedStats`, `hiringPartners`, `studentStories`, `about.team.members`, and `contact` fields remain empty until real verified client data is supplied).
4. **Strict Specification-First Gates (No Skipping):**
   - **Phase A–C:** Documentation and review only. Do not alter `src/`, `public/`, `scripts/`, `package.json`, `.env*`, `vite.config.js`, hosting configs, or Supabase during documentation.
   - **Phase D–H:** Require explicit approval after Phase C review before scaffolding/migrating UI, creating SQL migrations, connecting live auth/forms, running acceptance tests, or deploying.
5. **Project Protection & Git Discipline:**
   - Check `git status` before work; never `git reset --hard`, overwrite uncommitted work, or delete baseline code.
   - Perform rebuild/backend implementation work in a dedicated branch (e.g., `rebuild/supabase-clean`) or isolated workspace so `main` (`2c1cde8`) remains recoverable.

---

## 3. Supabase Security Non-Negotiables

1. **Public Enquiry Boundary (`anon`):**
   - Public visitors (`anon` role) MUST NOT be granted `SELECT`, `UPDATE`, `DELETE`, or enumeration access to stored enquiries.
   - Validate all fields both in the browser (`src/utils/validation.js`) and on the trusted server-side boundary (database constraint + validated `SECURITY DEFINER` RPC or approved Edge Function).
   - Never display a success banner until server persistence confirms success.
2. **Administrator Authorization (`authenticated`):**
   - Disable self-service public administrator sign-up.
   - Never use user-editable `auth.users.raw_user_meta_data` or frontend React guards as security boundaries.
   - Authorize every admin query/mutation in PostgreSQL RLS using an explicit `public.admin_users` allowlist table (`is_active = true`).
3. **Secrets & Environment Variables:**
   - Never store `SUPABASE_SERVICE_ROLE_KEY`, database passwords, or JWT signing secrets in `VITE_*` variables or frontend files.
   - Only `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_SITE_URL` may appear in frontend builds.
4. **Reproducible Schema Changes:**
   - All tables, constraints, functions, grants, triggers, and RLS policies must live in version-controlled SQL migrations (`supabase/migrations/`), verified locally before production application.

---

## 4. Coding & Verification Conventions

- Keep existing SEO prerendering (`vite build && vite build --ssr src/entry-server.js --outDir dist-ssr && node scripts/prerender.mjs`) functional for all public routes; ensure `/admin*` routes are marked `noindex, nofollow` and excluded from `sitemap.xml`.
- Keep linting clean (`npm run lint` via `oxlint`, config `.oxlintrc.json`) and verify production builds (`npm run build`) after any code change once Phase D begins.
- Keep `docs/` synchronized whenever architecture, schema, or requirements change.
