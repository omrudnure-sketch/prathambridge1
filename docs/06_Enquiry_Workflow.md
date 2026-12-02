# 06 — Enquiry Workflow & Validation Contract

## 1. Existing Frontend Contract (Verified Facts)

- **Form Component:** `src/components/forms/EnquiryForm.jsx` rendered in:
  - `Home.jsx:603` inside `<section id="apply">` (no preselected course).
  - `Contact.jsx:181,188` passing `preselectedCourse` resolved from `?course=` URL query parameter (`Contact.jsx:47-54`).
- **Course Selector Options (`EnquiryForm.jsx:274-299`):**
  - Placeholder `""` (`Select a course or counselling option...`)
  - `'General Counselling / Track Guidance'`
  - All `22` course titles grouped by `COURSE_CATEGORIES` (`FullStack Development`, `Frontend Development`, `Mobile Application`, `Basic Courses`, `Other Specialized Courses`).
- **Existing Validation Rules (`src/utils/validation.js`):**
  - `fullName`: trimmed length `>= 2`
  - `email`: `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`
  - `phone`: `/^[+\d][\d\s()-]{6,18}$/` AND stripped digits count `10..15`
  - `college`: trimmed length `>= 2`
  - `course`: non-empty string
  - `message`: trimmed length `>= 10`
  - `consent`: boolean `true`
  - `botcheck`: hidden honeypot field; must be empty string `''` (`EnquiryForm.jsx:116-127`, `submitEnquiry.js:9-15`).

---

## 2. Target End-to-End Submission Flow (Proposed)

```
Student fills <EnquiryForm />
   │
   ▼
[Client Validation] validateEnquiryForm(values)
   ├─ Invalid -> highlight field errors, status = 'error', DO NOT call backend
   │
   ▼ Valid
[Disable button, show Loader2 "Sending Enquiry..."]
   │
   ▼
[Client Submission Wrapper] src/utils/submitEnquiry.js
   -> checks botcheck === '' locally (early reject if bot filled hidden field)
   -> calls supabase.rpc('submit_enquiry', { p_full_name, p_email, p_phone, p_college, p_course, p_message, p_consent, p_botcheck, p_source_page })
   │
   ▼
[Trusted Server Boundary] PostgreSQL SECURITY DEFINER RPC: public.submit_enquiry
   1. Fixed search_path = public, private, extensions, pg_temp
   2. Verify honeypot (p_botcheck = '' or null) -> reject without insert
   3. Normalize & trim strings; verify lengths & regexes matching validation.js + max bounds
   4. Verify p_consent = true
   5. Lookup p_course against public.program_options (where is_active = true) -> resolve course_slug & canonical title
   6. Compute IP hash from request.headers 'x-forwarded-for' (first IP) and email+course hash
   7. Rate-limit checks against private.enquiry_rate_limits:
      - IP throttle: max 5 submissions per 15 minutes per IP hash
      - Duplicate cooldown: reject identical normalized (email + course_title) within 10 minutes
   8. Record rate-limit entry + generate unique reference_code ('PB-' + YYYYMMDD + '-' + 4 hex chars)
   9. INSERT into public.enquiries + INSERT 'created' event in public.enquiry_audit_logs
  10. RETURN jsonb: { ok: true, reference_code, submitted_at }
   │
   ▼
[Client Handles Confirmed Response ONLY]
   ├─ result.ok === true -> show green status banner with reference_code, reset form
   └─ error / timeout / validation / rate-limit -> show descriptive alert banner, KEEP user's typed values!
```

---

## 3. Input Constraints Comparison (Client vs Server Sync)

| Field | Client Rule (`validation.js`) | Target Server Enforcement (`submit_enquiry` + DB Constraints) |
|---|---|---|
| `fullName` | Required, trimmed `>= 2` chars | Required, trimmed `2..120` chars (sync max `120` to client `maxLength` in Phase F) |
| `email` | Regex `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | Lowercased + trimmed `5..254` chars + matching regex `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` |
| `phone` | Regex `/^[+\d][\d\s()-]{6,18}$/` & `10..15` digits | Regex check + `regexp_replace(phone, '\D', '', 'g')` length `10..15` |
| `college` | Required, trimmed `>= 2` chars | Required, trimmed `2..200` chars |
| `course` | Non-empty selection | Must match an active `title` in `public.program_options` |
| `message` | Required, trimmed `>= 10` chars | Required, trimmed `10..2000` chars |
| `consent` | Boolean `true` | Must be `true`; DB inserts `'privacy-v1'` policy version |
| `botcheck` | Must equal `''` | Server also checks `coalesce(btrim(p_botcheck), '') = ''` |
| `sourcePage` | Not yet sent (`/` vs `/contact`) | Client passes `window.location.pathname`; server sanitizes to `<= 120` chars |

---

## 4. Spam, Rate Limiting & Duplicate Handling

1. **Honeypot (`botcheck`):** Retained silently via visually hidden input (`hidden aria-hidden="true" tabIndex={-1} autoComplete="off"`). Both client and server reject populated values (`SPAM_BLOCKED`).
2. **Burst Rate Limiting (`private.enquiry_rate_limits`):**
   - Extract first IP from PostgREST GUC `current_setting('request.headers', true)::jsonb ->> 'x-forwarded-for'` (falling back gracefully if absent in local tests).
   - Hash with SHA-256 (`extensions.digest(..., 'sha256')`) before storing so raw client IPs are **not** stored directly alongside enquiries.
   - Threshold (proposed): **max `5` submissions / 15 minutes per IP hash** -> returns structured `RATE_LIMITED` error cleanly (`Please wait a few minutes before submitting another enquiry.`).
3. **Duplicate Suppression:**
   - Normalized `(lower(email) + '::' + canonical_course_title)` checked within a **10-minute cooldown window**.
   - Prevents accidental double-clicks or repeated identical bot submissions without blocking legitimate students enquiring about a second distinct track later.
   - Returns clear friendly message (`DUPLICATE_ENQUIRY`: `An enquiry for this course from your email was already received moments ago.`).
4. **Optional Upgrade Evaluation (CAPTCHA / Email):**
   - If automated bots target the public form after launch, upgrade `submitEnquiry` cleanly to a **Supabase Edge Function (`submit-enquiry`)** verifying Cloudflare Turnstile server-side before invoking database insert—without changing `EnquiryForm` layout or database schema.

---

## 5. Error States & Never-False-Success Guarantee

- **Verified invariant preserved:** `EnquiryForm.jsx:67-82` clears form state **only** inside `if (result.ok)` after awaiting completion.
- Timeout (`AbortController` / network drop), missing `VITE_SUPABASE_*` env config (`MISSING_CONFIG`), server validation failure (`VALIDATION_ERROR`), duplicate (`DUPLICATE_ENQUIRY`), or rate limit (`RATE_LIMITED`) must all set `status.type = 'error'`, preserve all user-typed form values so they never lose work, and display clear user-safe messages without leaking SQL details or table schemas.
