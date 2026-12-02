# 08 — Security, Permissions & RLS Specification

All security controls in this document are **proposed specifications** designed for the Supabase rebuild and strictly enforce Section 5 of the Master Instructions.

---

## 1. Threat Model & Key Invariants

| Threat | Mitigation in Target Design |
|---|---|
| Public visitor (`anon`) reading student PII (`full_name`, `email`, `phone`, `college`, `message`) via PostgREST `/rest/v1/enquiries` | `REVOKE SELECT, INSERT, UPDATE, DELETE ON public.enquiries FROM anon`; RLS enabled with zero `anon` policies |
| Malicious user calling `supabase.auth.signUp()` to gain admin privileges | Public self-registration disabled in Supabase Auth settings + RLS verifies membership in `public.admin_users` (`is_active = true`) |
| Compromised or user-modified `user_metadata` claiming `role: 'admin'` | **Never** inspect `user_metadata` in RLS or client authorization; authorization reads only `public.admin_users` table (unwritable by self) |
| Frontend `/admin` route guard bypass via DevTools or custom client script | All `enquiries` & `enquiry_audit_logs` reads/writes check `public.is_active_admin()` inside PostgreSQL RLS |
| Unauthenticated flood / spam bots | Client + server `botcheck` honeypot + `private.enquiry_rate_limits` IP/duplicate throttling inside `SECURITY DEFINER` RPC (upgradable to Turnstile Edge Function) |
| XSS via malicious student inputs (`<script>` in `college` or `message`) viewed by Admin | React standard escaped text rendering (`{enquiry.message}`) everywhere; zero `dangerouslySetInnerHTML` |
| Exposure of `SUPABASE_SERVICE_ROLE_KEY` in frontend bundle | Service-role key is **forbidden** in `src/`, `.env` `VITE_*` variables, and Vite client builds |

---

## 2. Database Role & Grant Matrix

Before any RLS policy runs, PostgreSQL table `GRANT`s restrict capabilities at the SQL privilege layer:

| Object | `anon` Role | `authenticated` Role | `service_role` |
|---|---|---|---|
| `public.enquiries` | **NONE** (`REVOKE ALL`) | `SELECT, UPDATE (status, assigned_admin_id, admin_notes, updated_at, reviewed_at)` — gated by RLS `is_active_admin()`. No `DELETE` or `INSERT` grant needed | Full (server-side migrations/CLI only) |
| `public.enquiry_audit_logs` | **NONE** (`REVOKE ALL`) | `SELECT` only — gated by RLS `is_active_admin()`. Inserts performed strictly by DB triggers (`SECURITY DEFINER`) / `submit_enquiry` | Full |
| `public.admin_users` | **NONE** (`REVOKE ALL`) | `SELECT` own active row (`auth.uid() = user_id AND is_active = true`) OR super-admin management if explicitly configured — gated by RLS | Full (for CLI/SQL provisioning) |
| `public.program_options` | `SELECT` | `SELECT` | Full |
| `private.enquiry_rate_limits` | **NONE** (schema usage revoked) | **NONE** (schema usage revoked) | Full (accessed via `submit_enquiry` `SECURITY DEFINER` only) |
| `public.submit_enquiry(...)` RPC | `GRANT EXECUTE` | `GRANT EXECUTE` (in case a logged-in admin tests the public form) | Full |

*Note on `REVOKE ALL ON public` default execute/schema behaviors:* Explicitly `REVOKE EXECUTE ON ALL FUNCTIONS IN SCHEMA public FROM PUBLIC;` when creating internal helper functions (`log_enquiry_changes`, `set_updated_at`), then explicitly `GRANT EXECUTE` only on `submit_enquiry(...)` and `is_active_admin()` (needed inside RLS evaluation).

---

## 3. Row-Level Security (RLS) Policies

### Helper Function: `public.is_active_admin()`
```sql
CREATE OR REPLACE FUNCTION public.is_active_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users au
    WHERE au.user_id = auth.uid()
      AND au.is_active = true
  );
$$;
```
Why `SECURITY DEFINER` with `SET search_path = public, pg_temp`? It avoids infinite RLS recursion when policies on `public.admin_users` or `public.enquiries` query `admin_users`, while strictly verifying `auth.uid()` against `is_active = true` at query execution time.

### Policies Per Table & Operation

1. **`public.admin_users`** (RLS ENABLED + `FORCE ROW LEVEL SECURITY` optional where safe; Supabase `postgres`/`service_role` bypasses RLS as table owner):
   - `admin_users_select_self_or_active`: `FOR SELECT TO authenticated USING (user_id = auth.uid() OR public.is_active_admin())`
   - No `INSERT`, `UPDATE`, or `DELETE` policies for `anon` or standard `authenticated` admins -> admins **cannot** self-promote, reactivate themselves, or add rogue users from the frontend! Super-admin provisioning happens via verified SQL migration, Supabase CLI/Studio admin console, or controlled server CLI script.
2. **`public.program_options`** (RLS ENABLED):
   - `program_options_public_select`: `FOR SELECT TO anon, authenticated USING (is_active = true)`
   - No write policies for `anon` or `authenticated`.
3. **`public.enquiries`** (RLS ENABLED):
   - **Zero `anon` policies** (`anon` cannot `SELECT`, `INSERT`, `UPDATE`, or `DELETE`). All public submissions enter solely through `public.submit_enquiry(...)`.
   - `enquiries_admin_select`: `FOR SELECT TO authenticated USING (public.is_active_admin())`
   - `enquiries_admin_update`: `FOR UPDATE TO authenticated USING (public.is_active_admin()) WITH CHECK (public.is_active_admin())`
   - No `DELETE` policy or grant for `authenticated` -> prevents accidental or malicious deletion of student enquiry records; archival uses `status = 'archived'`.
4. **`public.enquiry_audit_logs`** (RLS ENABLED):
   - `audit_logs_admin_select`: `FOR SELECT TO authenticated USING (public.is_active_admin())`
   - No direct `INSERT`/`UPDATE`/`DELETE` policies for `anon` or `authenticated` -> written solely by DB `submit_enquiry` & `log_enquiry_changes()` trigger (`SECURITY DEFINER`), preventing forged audit trails.

---

## 4. Administrator Provisioning, Session Handling & Revocation Consequences

### Provisioning Flow (No Public Sign-Up)
1. Disable **"Allow new users to sign up"** in Supabase Auth configuration (`supabase/config.toml` -> `enable_signup = false` locally; Dashboard -> Auth -> Sign In / Providers in production).
2. Provision an admin via Supabase Auth Dashboard (**Invite user** or CLI `auth.admin.createUser`) — or SQL helper once user exists in `auth.users`.
3. Run controlled provisioning SQL assigning the `user_id` into `public.admin_users`:
   ```sql
   INSERT INTO public.admin_users (user_id, email, full_name, role, is_active)
   SELECT id, lower(email), 'Admissions Advisor', 'admin', true
   FROM auth.users
   WHERE lower(email) = 'advisor@yourdomain.com'
   ON CONFLICT (user_id) DO UPDATE SET is_active = true;
   ```

### Session Handling & Consequences of Privilege Revocation
- **Access & Refresh Tokens:** Standard Supabase browser auth uses short-lived JWT access tokens (default 1 hour) + refresh token rotation.
- **Immediate Database Revocation:** Because `public.is_active_admin()` checks `public.admin_users.is_active = true` live on **every** SQL query/mutation (rather than trusting JWT claims inside an access token!), setting `UPDATE public.admin_users SET is_active = false WHERE email = '...'`:
  - **Immediately blocks** `SELECT` and `UPDATE` on `public.enquiries`, `public.enquiry_audit_logs`, and `public.admin_users` **on the very next API call**, even before the user's current JWT access token expires!
  - On the next frontend poll/action/refresh, `AdminRouteGuard` sees zero active `admin_users` row, calls `supabase.auth.signOut()`, and redirects to `/admin/login`.
- **Full Auth Session Termination:** To also invalidate refresh tokens and ban future sign-in completely, set `banned_until` / delete the user in Supabase Auth Admin Console (`auth.admin.deleteUser(uid)` -> cascades to `public.admin_users`).
