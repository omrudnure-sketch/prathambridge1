# 05 — Database Schema Specification

This entire schema is a **proposed rebuild specification** derived strictly from the verified fields in `src/components/forms/EnquiryForm.jsx`, `src/utils/validation.js`, and `src/data/courses.js`. No tables or migrations exist in the current repository.

---

## 1. Schema Design Principles

1. **Private Internal Schema (`private`):** Rate-limit counters (`private.enquiry_rate_limits`) live in a non-exposed PostgreSQL schema excluded from PostgREST API schemas (`pgrst.db_schemas = 'public'`) so anonymous or authenticated API callers can never query client IP hashes or throttle metadata.
2. **Row-Level Security (`RLS`) Default-Deny:** Enable RLS on **every** table in `public` (`admin_users`, `program_options`, `enquiries`, `enquiry_audit_logs`).
3. **Database-Enforced Integrity:** Every client validation constraint in `src/utils/validation.js` (`fullName`, `email`, `phone`, `college`, `course`, `message`, `consent`) is mirrored by PostgreSQL `CHECK` constraints and function-level validation.
4. **Immutable Audit Trail:** Status changes and notes updates automatically record rows into `public.enquiry_audit_logs`.

---

## 2. Entity Relationship Overview

```
auth.users (Supabase Auth)
   │ 1:0..1 (user_id FK)
   ▼
public.admin_users
   │ 1:N (assigned_admin_id FK, changed_by FK)
   ├─────────────────────────┐
   ▼                         ▼
public.enquiries ──1:N──▶ public.enquiry_audit_logs
   ▲
   │ optional reference check (course_slug)
public.program_options (seeded from src/data/courses.js + counselling)
```

---

## 3. Proposed Tables, Columns & Constraints

### 3.1 `public.admin_users`
Controls explicitly provisioned administrators. **Never relies on `auth.users.raw_user_meta_data`.**

| Column | Type | Constraints / Default | Purpose |
|---|---|---|---|
| `user_id` | `uuid` | `PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE` | Maps 1:1 to Supabase Auth user |
| `email` | `text` | `NOT NULL UNIQUE`, `CHECK (email = lower(btrim(email)) AND length(email) <= 254)` | Normalized admin email identifier for UI display & audit clarity |
| `full_name` | `text` | `NOT NULL DEFAULT ''`, `CHECK (length(full_name) <= 120)` | Advisor display name in admin assignment views |
| `role` | `text` | `NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin'))` | Distinction between day-to-day advisors and admin provisioners |
| `is_active` | `boolean` | `NOT NULL DEFAULT true` | Master revocation switch checked live by `is_active_admin()` |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Provision timestamp |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Trigger-maintained modification timestamp |

### 3.2 `public.program_options`
Server-side canonical lookup of valid selectable `course` options matching `EnquiryForm.jsx:277-299` (`22` courses + `'General Counselling / Track Guidance'`).

| Column | Type | Constraints / Default | Purpose |
|---|---|---|---|
| `slug` | `text` | `PRIMARY KEY` | Course slug (`java-fullstack-development`, ..., `'general-counselling'`) |
| `title` | `text` | `NOT NULL UNIQUE` | Exact display string matched on submit (`'Java FullStack Development'`, `'General Counselling / Track Guidance'`) |
| `category` | `text` | `NOT NULL` | Grouping matching `COURSE_CATEGORIES` or `'Counselling'` |
| `is_active` | `boolean` | `NOT NULL DEFAULT true` | Enables safe deprecation without breaking historical enquiry rows |
| `sort_order` | `integer` | `NOT NULL DEFAULT 100` | Preserves catalog ordering |

### 3.3 `public.enquiries`
Stores submitted student enquiries from `<EnquiryForm />`.

| Column | Type | Constraints / Default | Mapping From Existing Form (`validation.js` / `EnquiryForm.jsx`) |
|---|---|---|---|
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Internal unique identifier |
| `reference_code` | `text` | `NOT NULL UNIQUE` | Format e.g. `PB-20261202-A7K2` generated server-side for student confirmation receipt |
| `full_name` | `text` | `NOT NULL`, `CHECK (char_length(btrim(full_name)) BETWEEN 2 AND 120)` | `values.fullName` (`>= 2` chars) |
| `email` | `text` | `NOT NULL`, `CHECK (email = lower(btrim(email)) AND char_length(email) BETWEEN 5 AND 254 AND email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$')` | `values.email` normalized lowercase |
| `phone` | `text` | `NOT NULL`, `CHECK (char_length(btrim(phone)) BETWEEN 10 AND 24 AND phone ~ '^[+\d][\d\s()-]{6,22}$')` | `values.phone` matching `PHONE_DIGITS_REGEX` |
| `phone_digits` | `text` | `NOT NULL`, `CHECK (char_length(phone_digits) BETWEEN 10 AND 15 AND phone_digits ~ '^\d{10,15}$')` | Digits-only extraction matching `digitCount < 10 \|\| > 15` |
| `college` | `text` | `NOT NULL`, `CHECK (char_length(btrim(college)) BETWEEN 2 AND 200)` | `values.college` (`>= 2` chars) |
| `course_title` | `text` | `NOT NULL`, `CHECK (char_length(btrim(course_title)) BETWEEN 2 AND 120)` | `values.course` (`>= 1` non-empty; validated against `program_options` in RPC) |
| `course_slug` | `text` | `NULL REFERENCES public.program_options(slug) ON UPDATE CASCADE ON DELETE SET NULL` | Resolved FK to `program_options` |
| `message` | `text` | `NOT NULL`, `CHECK (char_length(btrim(message)) BETWEEN 10 AND 2000)` | `values.message` (`>= 10` chars; upper bound prevents payload bloat) |
| `consent_accepted` | `boolean` | `NOT NULL CHECK (consent_accepted = true)` | `values.consent === true` |
| `consent_version` | `text` | `NOT NULL DEFAULT 'privacy-v1'` | Records privacy policy version accepted at submit time |
| `status` | `text` | `NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_review', 'contacted', 'enrolled', 'archived', 'spam'))` | Admin workflow status |
| `assigned_admin_id` | `uuid` | `NULL REFERENCES public.admin_users(user_id) ON DELETE SET NULL` | Admin owner handling follow-up |
| `admin_notes` | `text` | `NOT NULL DEFAULT ''`, `CHECK (char_length(admin_notes) <= 4000)` | Internal advisor remarks (never exposed publicly) |
| `source_page` | `text` | `NOT NULL DEFAULT '/' CHECK (char_length(source_page) <= 120)` | Distinguishes `/` (`#apply`), `/contact`, or `/contact?course=...` (`source_path`) |
| `reviewed_at` | `timestamptz` | `NULL` | Timestamp of first non-`new` triage update |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Submission time |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Trigger-updated timestamp |

### 3.4 `public.enquiry_audit_logs`
Records immutable admin actions (status changes, assignment, note edits).

| Column | Type | Constraints / Default | Purpose |
|---|---|---|---|
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Event ID |
| `enquiry_id` | `uuid` | `NOT NULL REFERENCES public.enquiries(id) ON DELETE CASCADE` | Target enquiry |
| `changed_by` | `uuid` | `NULL REFERENCES public.admin_users(user_id) ON DELETE SET NULL` | Active `auth.uid()` performing change |
| `action` | `text` | `NOT NULL CHECK (action IN ('created', 'status_changed', 'notes_updated', 'assigned'))` | Event type |
| `previous_status` | `text` | `NULL` | Old workflow status |
| `new_status` | `text` | `NULL` | New workflow status |
| `note_snapshot` | `text` | `NULL` | Summary/note diff if applicable |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Event timestamp |

### 3.5 `private.enquiry_rate_limits` (Not Exposed Over API)
Supports DB-level throttling and deduplication without giving `anon` read permission on enquiries.

| Column | Type | Constraints / Default | Purpose |
|---|---|---|---|
| `id` | `bigint` | `GENERATED ALWAYS AS IDENTITY PRIMARY KEY` | Sequence key |
| `scope` | `text` | `NOT NULL CHECK (scope IN ('ip', 'email_course'))` | Throttle bucket type |
| `subject_hash` | `text` | `NOT NULL` | SHA-256 hex digest of normalized client IP or `(email + '::' + course_title)` |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Submission event timestamp (pruned periodically for rows > 24h) |

---

## 4. Proposed Indexes & Triggers

- `idx_enquiries_status_created`: `(status, created_at DESC)` — fast admin default inbox and tab counts.
- `idx_enquiries_created_at`: `(created_at DESC)` — chronological pagination.
- `idx_enquiries_course_slug`: `(course_slug, created_at DESC)` — filter by course.
- `idx_enquiries_email_created`: `(email, created_at DESC)` — fast duplicate/prior-enquiry lookup by admin.
- `idx_audit_logs_enquiry_created`: `(enquiry_id, created_at DESC)` — timeline lookup per enquiry.
- `idx_rate_limits_lookup`: `(scope, subject_hash, created_at DESC)` on `private.enquiry_rate_limits`.
- **Triggers:**
  1. `set_updated_at()` before `UPDATE` on `admin_users` and `enquiries`.
  2. `log_enquiry_changes()` after `UPDATE` on `enquiries` automatically sets `reviewed_at` if transitioning from `'new'` and appends a row to `public.enquiry_audit_logs` capturing `auth.uid()`, `OLD.status`, `NEW.status`.

---

## 5. Migration Plan & Reproducibility

Migrations stored sequentially under `supabase/migrations/`:
1. `0001_schemas_and_extensions.sql` — creates `private` schema, ensures `pgcrypto` (for SHA-256 hashing & random bytes) exists in `extensions`.
2. `0002_admin_users_and_helpers.sql` — creates `public.admin_users`, enables RLS, defines `public.is_active_admin()` (`SECURITY DEFINER`, fixed `search_path = public, pg_temp`).
3. `0003_program_options_seed.sql` — creates `public.program_options`, enables RLS (`SELECT` public), seeds all `22` courses from `src/data/courses.js` + `'General Counselling / Track Guidance'`.
4. `0004_enquiries_and_audit.sql` — creates `public.enquiries`, `public.enquiry_audit_logs`, `private.enquiry_rate_limits`, indexes, `set_updated_at()`, and `log_enquiry_changes()`.
5. `0005_submit_enquiry_rpc.sql` — defines `public.submit_enquiry(...)` (`SECURITY DEFINER`), validation rules, honeypot + rate limiting + duplicate check, and locks down `REVOKE ALL` / `GRANT EXECUTE` permissions.
6. `0006_rls_policies_and_grants.sql` — explicit table grants and RLS policies for every operation across `admin_users`, `program_options`, `enquiries`, and `enquiry_audit_logs`.

Every migration runs deterministically in local Supabase CLI (`supabase db reset` in dev/staging) and runs automated SQL assertion tests (`docs/09_Testing_and_Acceptance.md`) before promoting to production via `supabase db push`.
