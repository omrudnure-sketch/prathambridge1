# 03 — UI Design System & Visual Preservation Spec

All design tokens, typography definitions, animations, and responsive conventions below are **verified facts** extracted from `src/index.css`, `index.html`, and components in the current baseline (`2c1cde8` + approved Warm Charcoal Slate eyebrow refinement). Section 5 specifies **proposed** conventions for new `/admin*` screens so they match the brand natively.

---

## 1. Typography & Font Families

Loaded via non-blocking Google Fonts preload in `index.html:42-53` and declared in `src/index.css:4-8`:

| Role | Token / Tailwind Utility | Font Stack | Usage Across Existing UI |
|---|---|---|---|
| **Display & Headings** | `--font-display` (`font-display`) | `"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif` | `h1`–`h4` (`letter-spacing: -0.03em`), brand wordmark, card headings, uppercase section/card eyebrow labels, step numbers, carousel counter `02 / 02` (`tabular-nums`), `404` numeral |
| **Body & Controls** | `--font-sans` (`font-sans`) | `"Inter", ui-sans-serif, system-ui, sans-serif` | Body copy, paragraphs, form inputs/labels, buttons, navigation pills, footer text |
| **Technical Labels** | `--font-mono` (`font-mono`) | `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` | Technology chips (`PlatformShowcase`, `SkillsShowcase`, `CourseDetail`) and `.dm-02__caption`. Never apply `font-mono` to display counters (`02 / 02`, `01–05`, `404`), badges, or uppercase eyebrow headings |

---

## 2. Color & Surface Tokens (`src/index.css:21-74`)

| CSS Variable | Light Mode (`:root`) | Dark Mode (`html.dark`) | Semantic Purpose |
|---|---|---|---|
| `--pb-canvas` | `#f7f8fa` | `#07090f` | Primary page canvas base |
| `--pb-surface` | `#eff2f7` | `#0d121c` | Secondary translucent band tint (`bg-[var(--pb-surface)]/45`), default badge/control wells |
| `--pb-card` | `#ffffff` | `#121926` | Elevated card, form container, navbar button surfaces |
| `--pb-card-subtle` | `#f8f9fc` | `#0f1521` | Form input fills, inner stat wells, subtle notice boxes |
| `--pb-ink` | `#111318` | `#f8fafc` | Primary headings, body emphasis, input text |
| `--pb-muted` | `#525866` | `#cbd5e1` | Body prose, form helper text, subtitles |
| `--pb-muted-soft` | `#6b7280` | `#94a3b8` | Placeholders, secondary captions |
| `--pb-eyebrow` | `#334155` | `#e2e8f0` | Warm Charcoal Slate uppercase card/section eyebrows (`WHO IT HELPS`, `SectionHeading`, `CourseCard` category pill, etc.) |
| `--pb-border` | `#e4e7ef` | `rgba(148, 163, 184, 0.16)` | Card/section borders, dividers |
| `--pb-border-strong` | `#d0d5e0` | `rgba(148, 163, 184, 0.28)` | Input borders, dashed placeholder frames |
| `--pb-brand` | `#111318` | `#0284c7` | Primary button fill, active indicator pill |
| `--pb-brand-text` | `#2563eb` | `#38bdf8` | Interactive links, active tab/hover text, focus rings, carousel numeric indicator, icon accents |
| `--pb-brand-hover` | `#262b36` | `#0369a1` | Primary CTA hover fill |
| `--pb-brand-tint` | `#eff6ff` | `rgba(56, 189, 248, 0.12)` | Soft badge & icon tile fill |
| `--pb-brand-border` | `#bfdbfe` | `rgba(56, 189, 248, 0.28)` | Featured card & active outline |
| `--pb-btn-dark-bg` | `#111318` | `rgba(255, 255, 255, 0.1)` | Dark variant button fill |
| `--pb-nav-glass` | `rgba(247, 248, 250, 0.85)` | `rgba(7, 9, 15, 0.86)` | Scrolled sticky header backdrop |
| `--pb-teal-tint` / `--pb-teal-ink` / `--pb-teal-border` | `#ecfeff` / `#0e7490` / `#a5f3fc` | `rgba(6, 182, 212, 0.12)` / `#22d3ee` / `rgba(34, 211, 238, 0.28)` | Readiness & verified-status accents |
| `--pb-card-shadow` | `0 10px 30px -14px rgba(17, 19, 24, 0.08)` | `inset 0 1px 0 rgba(255,255,255,0.05), 0 16px 36px -18px rgba(0,0,0,0.65)` | Standard elevation across cards |

---

## 3. Signature Spatial & Visual Signatures (Must Preserve)

1. **Stationary Fixed Dotted Canvas & Cursor Spotlight (`MainLayout.jsx` + `src/index.css:127-177`):**
   - `.bg-dotted-canvas` (`20px × 20px` radial micro-dots: `rgba(148,163,184,0.34)` light / `0.14` dark) is mounted on `pointer-events-none fixed inset-0 z-0 transform-gpu`, layered under a spring-masked `.bg-dotted-canvas-highlight` spotlight following desktop cursor movement.
   - Page `<main className="relative z-10 flex-1">` and `<Footer className="relative z-10 ...">` glide over the stationary dot pattern.
   - Public page sections use transparent or `.bg-hero-wash` / `bg-[var(--pb-surface)]/45` backgrounds so floating cards stand out crisply over fixed dots.
2. **Cursor-Tracking Glassmorphism Pills & Card Sheens (`.glass-pill-track`, `.glass-pill-capsule`, `.cursor-spotlight-card`):**
   - Used in `Navbar.jsx` (main desktop links), `Home.jsx` (`CAROUSEL_FILTERS`), and `Courses.jsx` (`COURSE_CATEGORIES`), paired with Framer Motion `layoutId` spring transitions (`stiffness: 420, damping: 32, mass: 0.78`), alongside zero-rerender `.cursor-spotlight-card` sheen (`src/utils/spotlight.js`) and Hero pointer parallax (`Home.jsx`).
3. **1-Second Sun-to-Moon Theme Transition (`.dm-02-fullscreen` in `src/index.css:159-410`, `ThemeContext.jsx`):**
   - `ANIMATION_MS = 1000` full-viewport portal overlay (`z-index: 9999`) animating sun/moon arcs, stars, drifting clouds, and HUD caption, skipped immediately under `prefers-reduced-motion`.
   - Note: Ensure dark-mode input autofill readability rule (`src/index.css:115-123` using `-webkit-text-fill-color: var(--pb-ink)` + `-webkit-box-shadow: 0 0 0 1000px var(--pb-card-subtle) inset`) remains untouched.
4. **High-Contrast Showcase Surfaces:**
   - `PlatformShowcase.jsx`: Cyan-blue-indigo frame gradient (`#22D3EE -> #3B82F6 -> #6366F1`) enclosing obsidian sidebar (`#111318`) + interactive card panel.
   - `ImpactBento.jsx`: Deep navy-to-cyan gradient (`#070B19 -> #0F2A6B -> #38BDF8`) animated counter card paired with responsive studio photo card.
   - `CtaBanner.jsx` & `Footer.jsx`: Rounded dark navy/obsidian anchors (`#05070C` footer with `rounded-t-[32px]`).

---

## 4. Responsive Grid & Motion Rules

- **Container Scale:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (narrow reader sections like `PrivacyPolicy` and `FaqSection` use `max-w-4xl`).
- **Breakpoints (Tailwind defaults):** Mobile `< 640px`, `sm >= 640px`, `md >= 768px` (desktop pill nav shown, 2-col course carousel/grids), `lg >= 1024px` (3-col course carousel/grids, 12-col split layouts).
- **LCP Rule:** Above-the-fold Hero headline and CTA wrappers (`Home.jsx:88-149`) SSR-render at `opacity: 1` (`initial={{ opacity: 1, y: ... }}`) so LCP text never waits hidden on JS hydration. Scroll-triggered reveals use `Reveal` / `StaggerGroup` (`viewport={{ once: true, amount: 0.14 }}`).

---

## 5. Proposed Design Guidelines for New `/admin*` Screens

New admin interfaces must feel native to PrathamBridge rather than looking like a separate generic dashboard template:
- Render inside `<MainLayout>` or a streamlined `<AdminLayout>` sharing `--pb-canvas`, `--pb-card`, `--pb-border`, `--pb-brand`, `Plus Jakarta Sans` headings, `Inter` tables/forms, `<ThemeToggleButton />`, and stationary `.bg-dotted-canvas`.
- Reuse `<Button>`, `<Badge>`, and form styling (`inputClass` rules matching `EnquiryForm.jsx`) so light and dark themes work seamlessly.
- Keep status badges mapped cleanly to semantic existing palettes (`new`: `brand`, `in_review`: `amber`, `contacted`: `teal`, `enrolled`: `teal`/`emerald`, `archived`: `default`, `spam`: red alert tint).
- Responsive requirement: Desktop shows clean sortable data table (`lg+`) with side or split detail panel; Mobile (`< 768px`) converts rows into scannable stacked `<article>` cards (`rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)]`) with zero horizontal viewport overflow.
