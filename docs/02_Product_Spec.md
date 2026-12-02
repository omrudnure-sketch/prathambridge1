# 02 — Product Specification

## 1. Distinction of Facts vs Target Scope

- **Verified Current Functionality:** Public informational browsing across 8 page components (28 indexable routes), category/keyword course filtering, dark/light theme toggle, FAQ/syllabus accordions, and client-side Web3Forms form submission (`EnquiryForm.jsx` -> `submitEnquiry.js`).
- **Proposed Rebuild Additions:** Durable Supabase PostgreSQL enquiry storage, trusted server-side enquiry validation/spam/rate-limit enforcement, and a private authenticated Administrator Panel (`/admin`).

---

## 2. User Roles & Capabilities

### Role A: Public Visitor / Prospective Student (`anon`)
Can browse all public routes without login:
- Explore engineering capability pillars, learning methodology, career prep framework, and verified non-fabricated transparency blocks.
- Browse all 22 courses (`/courses`), filter by category (`?category=...`) or text query, toggle Grid/List views, inspect course syllabus accordions (`/courses/:slug`), and jump cleanly to `/contact?course=<CourseTitle>` with track pre-selected.
- Toggle Light/Dark theme (`1s` animated overlay unless `prefers-reduced-motion`).
- Submit a program enquiry or general counselling request via `<EnquiryForm />` (embedded on `/` `#apply` and standalone on `/contact`), receiving immediate field validation feedback and confirmed submission feedback (proposed: including generated short `reference_code`).

**Explicit Restrictions on Public Visitors:**
- Cannot read, list, search, update, or delete any submitted enquiries.
- Cannot sign up as an administrator or invoke admin endpoints.

### Role B: Authorized Administrator (`authenticated` + Active Allowlist Entry)
Explicitly provisioned organization staff (`public.admin_users` where `is_active = true`):
- Sign in on `/admin/login` via Supabase Auth (email + password; public self-registration disabled).
- View aggregated enquiry counts by workflow status (`new`, `in_review`, `contacted`, `enrolled`, `archived`, `spam`).
- Search, filter, and sort enquiries by status, interested course, date range, name/email/college/phone/reference code.
- Open full enquiry details, update workflow status, assign an admin owner, and record internal follow-up notes.
- Inspect an immutable audit timeline (`enquiry_audit_logs`) showing status transitions and note history per enquiry.
- Sign out cleanly or have access revoked immediately via `admin_users.is_active = false` (or row deletion).

---

## 3. Core User Flows

1. **Course Discovery -> Pre-Selected Enquiry:**
   - User clicks `Enroll Now` on any `CourseCard` (`/` or `/courses`) or `Apply Now for This Course` on `/courses/:slug`.
   - Routes to `/contact?course=<encodedTitle>`.
   - `Contact.jsx` resolves `matchedCourse` cleanly and initializes `EnquiryForm` with `preselectedCourse`.
2. **Enquiry Submission (Trusted Target Flow):**
   - Student completes 6 required text/select inputs + consent checkbox (`botcheck` remains blank).
   - Client runs `validateEnquiryForm(values)` -> blocks invalid submits inline before network call.
   - Submission invokes Supabase server boundary (`submit_enquiry` RPC or approved Edge Function).
   - UI shows success banner **only after** server validation and PostgreSQL commit succeed.
3. **Admin Triage & Follow-Up (Target Flow):**
   - Admin navigates to `/admin/login`, signs in, lands on `/admin` dashboard.
   - Filters `status = 'new'`, opens an enquiry, reviews college/semester background and course interest, sets status to `in_review` or `contacted`, saves call outcome in internal notes.

---

## 4. Non-Functional & Content Authenticity Rules

1. **Non-Fabrication Commitment:** Retain existing empty-array safety behavior (`testimonials: []`, `verifiedStats: []`, `hiringPartners: []`, `studentStories: []`, `about.team.members: []`, empty `contact` fields, `isDurationPlaceholder: true`) until authentic client data is supplied.
2. **Accessibility & Motion Respect:** Maintain `MotionConfig reducedMotion="user"`, `aria-invalid` / `aria-describedby`, `aria-expanded`, keyboard focus rings (`:focus-visible`), and semantic heading hierarchies (`1` `<h1>`, zero skipped levels).
3. **Privacy Notice Alignment (`PrivacyPolicy.jsx`):** Update policy copy in Phase F (once Supabase is connected and approved) to accurately describe Supabase PostgreSQL storage and advisor review rather than Web3Forms delivery.
4. **SEO Isolation of Admin Area:** `/admin*` pages must never be prerendered into public static content, must emit `robots="noindex, nofollow"`, and must stay excluded from `sitemap.xml`.

---

## 5. Out of Scope (Phase 1 Rebuild)

- Student authentication / student self-service portals or LMS video streaming.
- Online payment gateways, fee collection, or automated WhatsApp/SMS bots.
- Public self-service CMS editing for course pages (course catalog remains code-versioned in `src/data/courses.js` for build-time SEO prerendering stability unless moved to DB in a later milestone).
- Unsolicited marketing emails without explicit consent.

---

## 6. Assumptions & Unresolved Questions

- **Unresolved Question:** Does the business require instant email notification to an advisor inbox on every new enquiry, or is reviewing incoming enquiries directly inside `/admin` sufficient initially? (Impacts Edge Function vs pure database RPC choice — see `docs/04_Architecture_and_Tech_Stack.md` and `docs/12_Decision_Log.md`.)
- **Unresolved Question:** What is the data retention policy for archived/spam enquiries (`archived` / `spam` purge schedule) under PrathamBridge's privacy commitments?
