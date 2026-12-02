# 12 — Decision Log, Assumptions & Open Questions

Every entry explicitly separates **Confirmed Decisions**, **Verified Baseline Facts**, **Proposed Architectural Decisions**, **Assumptions**, and **Unresolved Questions** requiring approval before Phase D.

---

## 1. Confirmed Decisions (From Master Prompt)

| ID | Decision | Status | Notes |
|---|---|---|---|
| **D-01** | Keep React + Vite frontend | **Confirmed** | React `19.3.1`, Vite `8.4.0`, Tailwind v4, React Router `7.18.7`, Framer Motion `14.14.0` preserved |
| **D-02** | Target Backend = Supabase + PostgreSQL | **Confirmed** | Replaces backendless Web3Forms transport cleanly |
| **D-03** | Admin Auth = Supabase Auth for explicitly provisioned admins | **Confirmed** | Public admin signup disabled; authorization verified in PostgreSQL RLS, not `user_metadata` |
| **D-04** | Preserve Existing UI 1:1 | **Confirmed** | Keep `--pb-*` tokens (including Warm Charcoal Slate `--pb-eyebrow` on uppercase labels while retaining blue links/focus rings), fixed `.bg-dotted-canvas`, `1s` Sun-to-Moon animation, `CourseCarousel` (no pause button, `font-display tabular-nums` counter), and responsive grids |
| **D-05** | Markdown-first specification with strict approval gates | **Confirmed** | Stop after Phase A & B for Phase C review before touching Supabase or Phase D–H rebuild |
| **D-06** | Uppercase eyebrow font & slate refinement | **Confirmed** | User-approved pre-rebuild UI baseline polish: uppercase card/section eyebrow labels switched from blue `font-mono` to `font-display` with `--pb-eyebrow` (`#334155` light / `#e2e8f0` dark) |

---

## 2. Proposed Architectural Decisions (For Phase C Approval)

| ID | Proposal | Rationale | Alternative Considered |
|---|---|---|---|
| **P-01** | **Trusted Enquiry Submission via PostgreSQL `SECURITY DEFINER` RPC (`public.submit_enquiry`) + `private.enquiry_rate_limits`** | Enforces server validation, honeypot check, duplicate suppression, and IP/email rate limiting in SQL while completely revoking `anon` `SELECT`/`INSERT`/`UPDATE`/`DELETE` on `public.enquiries`—without adding Edge Function runtime or extra services | Direct `anon` `INSERT` (cannot safely rate-limit/return receipt without opening `SELECT` / count leaks) OR Edge Function (needed only if CAPTCHA/email notifications are requested) |
| **P-02** | **Admin Authorization via `public.admin_users` + Live `is_active_admin()` Helper** | Allows instant access revocation (`is_active = false`) that takes effect immediately on the next RLS query rather than waiting up to 1h for JWT expiration; never trusts editable `user_metadata` | Custom JWT claims hook (still cached until JWT expiry; requires DB/auth webhook complexity) |
| **P-03** | **Keep `src/data/courses.js` Versioned in Code + Seed `public.program_options` Lookup** | Preserves compile-time `scripts/prerender.mjs` static HTML/Schema generation for all 22 course SEO pages while strictly validating `course_title` / `course_slug` in PostgreSQL | Runtime DB fetch for courses (breaks simple static SSG or complicates build-time Supabase dependency unnecessarily) |
| **P-04** | **Soft-Archive Workflow (`status = 'archived'` / `'spam'`), No Admin `DELETE` Grant** | Preserves audit history and prevents accidental student enquiry data loss | Allowing `DELETE` in admin UI (higher data-loss risk) |
| **P-05** | **Client-Side `/admin*` Routes (`noindex`), Hosted via SPA Rewrite** | Prevents static SSR build from shipping admin layouts or hitting unauthenticated routes while maintaining true HTTP `404` for unknown public paths | Separate admin subdomain/app (unnecessary duplication of design system & build pipeline) |

---

## 3. Verified Quirks & Baseline Assumptions

- **Verified UI/Copy Details Found During Audit:**
  - `src/pages/Home.jsx:50`: `exactTitle` currently reads `'Prathambridge | Practical Tech & Engineering Skills'` (lowercase `b`), whereas all other files use `'PrathamBridge'`. Preserved untouched in baseline; confirm whether to normalize to `PrathamBridge` in Phase F.
  - `src/components/home/HeroBridgeVisual.jsx` & `src/components/home/DomainMarquee.jsx`: Present in codebase as unused/standby reusable components alongside `Home.jsx`. Preserved untouched unless cleanup is explicitly requested.
  - All `22` courses in `src/data/courses.js` carry `isDurationPlaceholder: true` and `isCurriculumPlaceholder: true`; `siteContent.js` & `placements.js` carry empty `contact`, `testimonials`, `verifiedStats`, `hiringPartners`, `studentStories`, and `about.team.members`.
- **Assumptions:**
  - Single-organization single-tenant deployment (`PrathamBridge` admissions team).
  - Target rebuild work starts on a dedicated Git branch (`rebuild/supabase-backend`) so `main` (`2c1cde8`) stays untouched and recoverable.
  - Free/Pro Supabase hosted project or local Supabase CLI with Docker is available for Phase E/G migration verification.

---

## 4. Open Questions Requiring Client Decisions Before Phase D/E

1. **Email Notification on New Enquiry (`P-01` vs Edge Function):**
   - When a student submits an enquiry, is reviewing it inside the Supabase-backed `/admin` inbox sufficient, OR do advisors also need an instant email notification (via Supabase Edge Function + Resend/Web3Forms/SMTP)?
   - *Impact:* Pure SQL RPC (`P-01`, simplest architecture) handles persistence cleanly without email; instant email notification requires **1 thin Supabase Edge Function** (`submit-enquiry`) holding server secrets.
2. **CAPTCHA Protection (Turnstile / hCaptcha):**
   - Do you want to launch with existing `botcheck` honeypot + DB IP/duplicate rate limiting (`P-01`), or add Cloudflare Turnstile widget verification (which also favors an Edge Function boundary)?
3. **Production Domain & Brand Normalization:**
   - What is the target production domain (`VITE_SITE_URL`) and preferred host (`www` vs apex)?
   - Should `Home.jsx:50` `'Prathambridge'` be updated to `'PrathamBridge'`?
4. **Enquiry Workflow Statuses & Retention:**
   - Confirm whether statuses `new`, `in_review`, `contacted`, `enrolled`, `archived`, `spam` match your admissions pipeline, and specify any desired PII retention window.
5. **Web3Forms Legacy Removal:**
   - Confirm full replacement of Web3Forms (`VITE_WEB3FORMS_ACCESS_KEY`) with Supabase once Phase F begins (and corresponding wording update in `PrivacyPolicy.jsx`).
