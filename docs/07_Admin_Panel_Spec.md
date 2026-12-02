# 07 — Admin Panel Specification

All items below are **proposed specifications** for the new authenticated administrator interface. No admin pages or auth flows currently exist in commit `2c1cde8`.

---

## 1. Admin Routes & SEO Isolation

| Route | Component (Proposed) | Purpose | SEO / Robots Directive |
|---|---|---|---|
| `/admin/login` | `src/pages/admin/AdminLogin.jsx` | Administrator email/password sign-in; redirects to `/admin` if verified active admin session already exists | `noindex, nofollow` (never prerendered, excluded from `sitemap.xml`) |
| `/admin` | `src/pages/admin/AdminDashboard.jsx` | Enquiry inbox, metric summary counters, search/status/course filters, list/table, slide-over or split detail inspector | `noindex, nofollow` |
| `/admin/enquiries/:id` | `src/pages/admin/AdminEnquiryDetail.jsx` *(optional deep link or unified into `/admin` + `/admin/enquiries/:id`)* | Full view of a single enquiry, status selector, advisor note editor, and `enquiry_audit_logs` history timeline | `noindex, nofollow` |

**SEO Exclusion Guarantee:** Keep `ALL_INDEXABLE_ROUTES` in `src/data/seo.js` unchanged (`28` public URLs). `scripts/prerender.mjs` skips `/admin*` routes, and `public/robots.txt` / generated `dist/robots.txt` adds `Disallow: /admin` once `/admin` routes exist (while remembering `robots.txt` is NOT a security control—Supabase Auth + RLS enforce true access control!).

---

## 2. Authentication & Session Lifecycle (UI UX Layer)

1. **Login Form (`/admin/login`):**
   - Fields: `email`, `password` (no "Sign Up", "Forgot Password open registration", or public role selector). Password reset flow uses standard Supabase Auth admin recovery email if enabled cleanly.
   - Calls `supabase.auth.signInWithPassword({ email, password })`.
   - After auth succeeds, UI calls read on `public.admin_users` (own row check / `is_active_admin()` check).
   - If authenticated user is **not** an active row in `public.admin_users`, UI immediately signs out (`supabase.auth.signOut()`), shows neutral `"Access denied: account is not authorized as an administrator."`, and refuses navigation to `/admin`.
2. **Protected Route Wrapper (`AdminRouteGuard`):**
   - Shows loading state matching `--pb-card` design while checking `supabase.auth.getSession()` + querying `public.admin_users` (`is_active = true`).
   - Subscribes to `supabase.auth.onAuthStateChange` to react instantly across tabs on sign-out or session expiration.
   - **Important:** React guards are UX only—never the security boundary. Even if bypassed via browser DevTools, RLS denies all `enquiries` and `enquiry_audit_logs` queries/mutations cleanly.

---

## 3. Core Admin Features & Workflows

### 3.1 Summary Metrics Strip (Single-Row Responsive Bento)
Using existing `AnimatedCounter` / `font-display tabular-nums` styling:
- **New (`new`)**
- **In Review (`in_review`)**
- **Contacted (`contacted`)**
- **Enrolled (`enrolled`)**
- Total active pipeline count (derived cleanly via filtered RPC/query rather than raw browser assumptions).

### 3.2 Search, Filter & Sort Controls
- **Status filter pills** using existing `.glass-pill-track` / `.glass-pill-capsule` pattern: `All`, `New`, `In Review`, `Contacted`, `Enrolled`, `Archived`, `Spam`.
- **Course filter dropdown:** `All Courses` + `program_options` values.
- **Keyword search input:** matches `reference_code`, `full_name`, `email`, `phone`, or `college` (parameterized `ilike` filter via Supabase query builder—never raw string SQL interpolation!).
- **Pagination:** Server-side range pagination (`25` rows per page) using `.range(from, to)` + exact `count`.

### 3.3 Enquiry Detail & Status Management
Viewing an enquiry displays:
- Student Info: `full_name`, clickable `mailto:`/`tel:` links (`email`, `phone`), `college`, `source_page`.
- Enquiry Content: `reference_code`, `course_title`, full `message` (rendered cleanly as plain text, never `dangerouslySetInnerHTML`), `consent_accepted`, `consent_version`, `created_at` (formatted cleanly in local timezone + IST clarity).
- Workflow Controls:
  - Status dropdown: `'new' | 'in_review' | 'contacted' | 'enrolled' | 'archived' | 'spam'`
  - Assigned advisor dropdown: populated from active `public.admin_users`
  - Internal Advisor Notes (`admin_notes` textarea up to 4000 chars)
  - Explicit **Save Changes** action button -> executes parameterized `.update(...)` on `public.enquiries`, confirms DB write response, refreshes item, and displays updated `enquiry_audit_logs` history immediately!

### 3.4 Visual Consistency With Existing UI
- Admin header includes `<BrandLogo />`, concise `"Admissions Admin"` badge, quick link `"View Public Site"` (`/`), `<ThemeToggleButton />`, signed-in admin email badge, and **Sign Out** button.
- Inherits stationary `.bg-dotted-canvas` backdrop and Light/Dark CSS variables (`--pb-canvas`, `--pb-card`, `--pb-border`, `--pb-ink`, `--pb-muted`) cleanly.
- Confirmation guard before marking items `spam` or `archived` to prevent accidental triage errors.
- No CSV/PII export endpoint or destructive bulk `DELETE` UI in Phase 1 (enquiries archive via `status = 'archived'`, preserving audit traceability unless retention purge is explicitly built later).
