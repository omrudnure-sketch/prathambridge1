# 09 — Testing & Acceptance Criteria

## 1. Current Baseline Verification Status (Verified Facts)

- **Existing repository (`2c1cde8`) runs:**
  - `npm run lint` (`oxlint`: `0` warnings, `0` errors across `50` files).
  - `npm run build` (`vite build`, `vite build --ssr`, and `node scripts/prerender.mjs` generating `29` static HTML files).
- **Existing automated unit/E2E tests in repository:** **None** (no Vitest, Playwright, or pgTAP test suite exists in `package.json` yet).

---

## 2. Target Verification Strategy (Phase G Mandatory Tests)

Do not mark rebuild complete until **all** categories below pass with directly observed output.

### 2.1 Database & RLS Security Tests (SQL / Supabase Local Verification)
Run deterministic positive ("allowed") and negative ("denied") role tests against local `supabase db reset`:

| Test Case | Role / Context | Expected Result |
|---|---|---|
| `submit_enquiry` valid payload | `anon` | Succeeds (`ok = true`), returns `reference_code`, inserts row into `enquiries` with `status = 'new'` and `'created'` audit event |
| `submit_enquiry` invalid email / short message / `consent = false` / `botcheck != ''` / fake `course` | `anon` | Rejected cleanly; `0` rows inserted |
| `submit_enquiry` rapid duplicate `(email + course)` inside 10 min | `anon` | Rejected with `DUPLICATE_ENQUIRY`; `0` extra rows inserted |
| `submit_enquiry` burst > `5` requests from same IP inside 15 min | `anon` | Rejected with `RATE_LIMITED` |
| `SELECT * FROM public.enquiries` | `anon` | **DENIED** (`permission denied` from `REVOKE ALL` + RLS) |
| `INSERT / UPDATE / DELETE` direct on `public.enquiries` | `anon` | **DENIED** |
| `SELECT / INSERT / UPDATE / DELETE` on `private.enquiry_rate_limits` | `anon`, `authenticated` | **DENIED** |
| Signed-in user **NOT** in `public.admin_users` tries `SELECT` / `UPDATE` on `enquiries` | `authenticated` (non-admin) | Returns `0` rows / rejected; cannot self-insert into `admin_users` |
| Signed-in user attempts setting `raw_user_meta_data` `'role': 'admin'` without `admin_users` row | `authenticated` | Returns `0` rows / rejected (proves metadata is ignored) |
| Active provisioned admin (`is_active = true`) reads & updates `enquiries` (`status`, `admin_notes`, `assigned_admin_id`) | `authenticated` (admin) | Succeeds; updates `reviewed_at` and writes `enquiry_audit_logs` entry |
| Deactivated admin (`is_active = false`) tries subsequent read/update using existing JWT | `authenticated` (revoked admin) | Immediately **DENIED** (`0` rows / rejected) on next call |
| Provisioned admin attempts `DELETE FROM public.enquiries` or `INSERT INTO public.enquiry_audit_logs` | `authenticated` (admin) | **DENIED** (append-only audit protection, soft-archive only) |

### 2.2 Frontend Unit & Form Behavior Tests
- `validateEnquiryForm`: validates valid inputs, trims whitespace, checks `10..15` phone digits, rejects invalid emails, missing consent, and `< 10` char message.
- `submitEnquiry`: verifies `MISSING_CONFIG` error when Supabase env vars absent, `SPAM_BLOCKED` on non-empty `botcheck`, error preservation on failed RPC/network error, and form reset **only** when `result.ok === true`.

### 2.3 Static SEO, Prerender & HTTP Verification
- `npm run lint` -> `0` warnings, `0` errors.
- `npm run build` -> prerenders all `28` public indexable routes + `404.html`, **zero** `/admin*` pages prerendered into public HTML or `sitemap.xml`.
- Client routes (`/`, `/about`, `/courses`, `/courses/:slug`, `/placements`, `/contact`, `/privacy-policy`) return `HTTP 200`; unknown paths (`/nonexistent-route`) return `HTTP 404`; `/admin/login` and `/admin` emit `<meta name="robots" content="noindex, nofollow" />`.
- Grep built `dist/` bundle (`assets/*.js`) to verify zero `service_role` keys or private DB strings leaked into client assets.

### 2.4 UI Visual Regression & Responsive Checks
Compare rebuilt public pages against baseline (`main` @ `2c1cde8`) across Light & Dark themes and desktop (`1280px+`), tablet (`768px`), and mobile (`375px`):
- Fixed `.bg-dotted-canvas` stays stationary while scrolling; components scroll over it.
- `CourseCarousel` shows prev/next arrows, `01 / 02` `font-display tabular-nums` counter, and **no** Pause/Start button.
- `ThemeToggleButton` plays `1s` Sun-to-Moon transition and maintains dark-theme input text/autofill contrast in `<EnquiryForm />` and new `/admin*` forms.
- Zero horizontal scroll (`scrollWidth <= clientWidth`), zero console/React hydration warnings.
