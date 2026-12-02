# 01 — Existing UI & Codebase Audit

All entries in this document are **verified facts** inspected directly in commit `2c1cde8` of `c:\Users\omrud\prathambridge 1`. No application code was altered during this audit.

---

## 1. Repository & Tooling Baseline

### Package Configuration (`package.json`)
- `"name": "prathambridge-1"`, `"private": true`, `"version": "0.0.0"`, `"type": "module"`.
- **Scripts:**
  - `dev`: `vite`
  - `build`: `vite build && vite build --ssr src/entry-server.js --outDir dist-ssr && node scripts/prerender.mjs`
  - `lint`: `oxlint`
  - `preview`: `vite preview`
- **Production Dependencies (`7`):**
  - `clsx` `^2.1.1`
  - `framer-motion` `^14.14.0`
  - `lucide-react` `^1.85.0`
  - `react` `^19.3.1`
  - `react-dom` `^19.3.1`
  - `react-router-dom` `^7.18.7`
  - `tailwind-merge` `^3.7.2`
- **Development Dependencies (`7`):**
  - `@tailwindcss/vite` `^4.3.5`
  - `@types/react` `^19.3.0`
  - `@types/react-dom` `^19.3.0`
  - `@vitejs/plugin-react` `^6.3.0`
  - `oxlint` `^1.94.0`
  - `tailwindcss` `^4.3.5`
  - `vite` `^8.4.0`

### Build, Lint, Hosting & Prerendering Files
- `vite.config.js`: Uses `react()` and `tailwindcss()`; outputs to `dist/`; defines manual chunks `motion` (`framer-motion`) and `react-vendor` (`react`, `react-dom`, `react-router`).
- `.oxlintrc.json`: Plugins `react`, `oxc`; `react/rules-of-hooks: error`, `react/only-export-components: warn`.
- `index.html`: Fallback `<title>`, OG/Twitter metadata, non-blocking Google Fonts (`Inter`, `JetBrains Mono`, `Plus Jakarta Sans`), `<!--ssr-head-->` and `<!--ssr-outlet-->` markers.
- `scripts/prerender.mjs`: Reads `VITE_SITE_URL` from `process.env` or `.env*` (ignoring placeholder `yourdomain.com`), SSR-renders `29` routes from `dist-ssr/entry-server.js`, injects resolved `<title>`, meta, `<link rel="canonical">`, `og:url`, and `application/ld+json` schemas, generates `dist/sitemap.xml` (`28` indexable URLs) and `dist/robots.txt`, then deletes `dist-ssr/`.
- `vercel.json`: `cleanUrls: true`, `trailingSlash: false`, security headers (`nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`, `Permissions-Policy`, HSTS), immutable cache header on `/assets/*`.
- `netlify.toml`: Build command `npm run build`, publish `dist`, matching security headers, `X-Robots-Tag: noindex, nofollow` on deploy/branch previews, and wildcard fallback `/* -> /404.html` with `status = 404`.
- `src/assets/`: Empty directory (`0` files).
- Noticeable codebase quirk: `src/entry-server.js` uses `.js` extension (imports `./App.jsx`, `./data/seo.js`) with `createElement` rather than JSX so Node/Vite SSR handles it cleanly.

---

## 2. Routing Inventory (`src/App.jsx`)

| Route Pattern | Component (`src/pages/`) | Prerendered Output | Indexable (`robots`) | Key Behavior & Dynamic State |
|---|---|---|---|---|
| `/` | `Home.jsx` | `dist/index.html` | `index, follow` | 10+ sections, interactive showcase tabs, stage selector, filtered carousel, embedded `<EnquiryForm />`, FAQ accordion |
| `/about` | `About.jsx` | `dist/about/index.html` | `index, follow` | Purpose story, mission/vision split, 3 principles, campus-vs-industry table, 4-phase methodology, pending team slot, CTA |
| `/courses` | `Courses.jsx` | `dist/courses/index.html` | `index, follow` | URL query param `?category=` sync, dedicated single-row glass pill category filter (`lg:flex-nowrap lg:rounded-full`), search + grid/list layout toolbar |
| `/courses/:slug` | `CourseDetail.jsx` | `dist/courses/<slug>/index.html` (`22` pages) | `index, follow` (or `noindex` if unknown slug) | Breadcrumbs, technologies, learning objectives, expandable 4-module accordion, skills grid, sticky snapshot CTA linking `/contact?course=...`, 3 related courses |
| `/placements` | `Placements.jsx` | `dist/placements/index.html` | `index, follow` | Readiness auto-carousel (`ReadinessCarousel`), scroll-linked 5-stage vertical progress rail, verified stats/partners/stories placeholder slots, FAQ accordion, CTA |
| `/contact` | `Contact.jsx` | `dist/contact/index.html` | `index, follow` | Reads `?course=` query parameter cleanly, shows contact card only if `hasDirectContact` is true, renders `<EnquiryForm preselectedCourse={...} />` |
| `/privacy-policy` | `PrivacyPolicy.jsx` | `dist/privacy-policy/index.html` | `index, follow` | 4-section student enquiry privacy policy dynamically reading brand name & contact email |
| `*` (`/404`) | `NotFound.jsx` | `dist/404.html` | `noindex, nofollow` | Clean `NotFoundView` card (`404` display numeral + Home/Courses CTAs; no video asset) |

---

## 3. Complete Component & Module Inventory (`50` files in `src/`)

### Entry, Contexts, Hooks & Utils
- `src/main.jsx`: Uses `hydrateRoot` if `#root` has prerendered children (`hasChildNodes()`), else `createRoot`.
- `src/App.jsx`: Wraps app in `<MotionConfig reducedMotion="user">`, `<SeoProvider>`, `<ThemeProvider>`, `<ScrollToTop />`, `<MainLayout>`, `<AnimatePresence mode="wait">`.
- `src/entry-server.js`: Exports `ALL_INDEXABLE_ROUTES`, `getPrerenderRoutes()`, and `renderRoute(url, { siteUrl })`.
- `src/context/ThemeContext.jsx`: Light/dark state backed by `localStorage` key `'prathambridge-theme'`; `1000ms` (`ANIMATION_MS = 1000`) full-screen `dm-02` portal sky animation toggling `document.documentElement.classList.toggle('dark', isDark)` and updating `<meta name="theme-color">`.
- `src/context/SeoContext.jsx` + `src/hooks/useSeoCollector.js`: Passes `onResolveSeo` collector callback during SSR and optional `siteUrl`.
- `src/hooks/useDocumentMeta.js`: Synchronizes `document.title`, meta tags, Open Graph, Twitter cards, `<link rel="canonical">`, and JSON-LD `<script data-pb-schema="true">` tags client-side and pushes `resolvedSeo` to SSR during prerender.
- `src/hooks/useTheme.js`: Exports `ThemeContext` & `useTheme()`.
- `src/utils/cn.js`: `twMerge(clsx(inputs))`.
- `src/utils/validation.js`: Exports `validateEnquiryForm(values)` validating `fullName`, `email`, `phone`, `college`, `course`, `message`, `consent`.
- `src/utils/submitEnquiry.js`: Posts JSON to `https://api.web3forms.com/submit` with `VITE_WEB3FORMS_ACCESS_KEY`, 12-second `AbortController` timeout, honeypot `botcheck` block (`SPAM_BLOCKED`), missing key notice (`MISSING_CONFIG`), and error mapping.
- `src/utils/spotlight.js`: Shared zero-rerender `handleCursorSpotlight(event)` helper updating `--spot-x` / `--spot-y` coordinates for `.cursor-spotlight-card` hover sheens.

### Layout & Navigation Components (`src/components/layout/`)
- `MainLayout.jsx`: Renders outer theme wrapper (`min-h-screen`), viewport-fixed `.bg-dotted-canvas` backdrop (`fixed inset-0 z-0 pointer-events-none transform-gpu`) plus spring-masked cursor-illuminated `.bg-dotted-canvas-highlight`, skip link, `<ScrollProgressBar />`, `<Navbar />`, `<main className="relative z-10 flex-1">`, and `<Footer />`.
- `Navbar.jsx`: Sticky glass header (`z-40`), scroll blur trigger (`window.scrollY > 12`), custom `<BrandLogo />`, cursor-tracking `glass-pill-track` + spring `layoutId="nav-glass-pill"` active/hover pill indicator, `<ThemeToggleButton />`, `Apply Now` CTA, and animated mobile drawer (`md:hidden`).
- `BrandLogo.jsx`: Inline `<svg>` bridge arch logo + two-tone `PrathamBridge` wordmark + `"Campus to Industry"` subtitle; adapts to `dark` surface prop or theme context.
- `Footer.jsx`: Rounded dark footer (`relative z-10 rounded-t-[32px] bg-[#05070C]`), dynamically hides direct contact block and displays `Admissions & Enquiries` CTA card when contact fields are empty; includes `/privacy-policy`, `/THIRD-PARTY-LICENSES.txt`, and `/contact`.
- `CtaBanner.jsx`: Rounded dark gradient CTA card (`#0F172A -> #122038 -> #0E2B38`) with faint engineering grid overlay and two configurable CTA buttons.

### Course Components (`src/components/courses/`)
- `CourseCard.jsx`: Elevated card (`rounded-3xl`, top gradient sweep line on hover, `16:9` course banner `<Link>`, category pill, title, `shortDescription`, side-by-side `Enroll Now` -> `/contact?course=...` and `Explore Now` -> `/courses/:slug`).
- `CourseCarousel.jsx`: Responsive multi-card carousel (`3` desktop `>=1024px`, `2` tablet `>=768px`, `1` mobile), prev/next arrow buttons outside cards (`sm:inline-flex`), drag swipe support (`onDragEnd`), `5200ms` autoplay with hover-only pause (`onMouseEnter`/`onMouseLeave`), progress indicator pills, `01 / 02` `font-display tabular-nums` counter, and **no** Pause/Start button.
- `CourseAccordion.jsx`: Expand/Collapse All toolbar, `01`–`04` `font-display tabular-nums` numbered modules, smooth height animation via `AnimatePresence`, core topics list, and practical build takeaway box.

### Home Components (`src/components/home/`)
- `PlatformShowcase.jsx`: Scroll-linked `useScroll` + `useTransform` subtle parallax container (`y`, `scale`), 5-tab interactive workspace (`AI & ML`, `AI Agents`, `Software Dev`, `Data Science`, `Robotics`), 3 KPI summary cards, animated SVG Bezier progression curve (`motion.path` `pathLength`), and tech tag chips.
- `KineticMarquee.jsx`: Floating card container with infinite horizontal scrolling marquee (`motion.div` `x: ['0%', '-50%']`) honoring `prefersReducedMotion`.
- `ImpactBento.jsx`: 2-column bento (`lg:col-span-7` dark navy-to-cyan rotating metric slider with `<AnimatedCounter />`, progress bar, and manual prev/next arrows + `lg:col-span-5` `hero-editorial` photo card with `srcSet` responsive image).
- `SkillsShowcase.jsx`: 5-card bento grid (`2` top wide cards `md:col-span-3`, `3` bottom cards `md:col-span-2`) linking each capability domain to its target course page (`recommendedLink`).
- `FaqSection.jsx`: Accessible collapsible accordion (`aria-expanded`) over `PLACEMENTS_CONTENT.faqs`.
- `HeroBridgeVisual.jsx`: 3D mouse-tilt card wrapper for `hero-student.jpg` (note: currently present in codebase as reusable component; `Home.jsx` uses centered pill headline hero instead).
- `DomainMarquee.jsx`: Pill marquee of first 14 courses (present in codebase as reusable component; `Home.jsx` currently renders `KineticMarquee` instead).

### Forms, Placements & UI Primitives
- `EnquiryForm.jsx`: Full client-validated form (`fullName`, `email`, `phone`, `college`, `course` grouped by category + `'General Counselling / Track Guidance'`, `message`, `consent` checkbox linking `/privacy-policy`, hidden `botcheck` honeypot), loading state (`Loader2`), accessible `role="status"` / `role="alert"` feedback banners, inline error messaging (`aria-invalid`, `aria-describedby`).
- `ReadinessCarousel.jsx`: 4-pillar interactive carousel on `/placements` (`Technical Interview Prep`, `Resume & Portfolio Guidance`, `Mock Interviews`, `Career Pathway Guidance`) with tab pills, prev/next buttons, `4600ms` hover-pausable auto-advance, and `Module 01 of 04` `font-display` label.
- UI primitives (`src/components/ui/`): `AnimatedCounter.jsx`, `Badge.jsx`, `Button.jsx`, `NotFoundView.jsx`, `PageTransition.jsx` (`PageTransition` + `ScrollProgressBar`), `Reveal.jsx` (`Reveal`, `StaggerGroup`, `StaggerItem`), `SectionHeading.jsx`, `ThemeToggleButton.jsx`.

---

## 4. Assets, Data Modules & Mock / Placeholder Audit

### Static Assets (`public/`)
- `public/favicon.svg` & `public/logo/prathambridge-mark.svg`: `555 B` identical bridge arch SVG icon.
- `public/images/hero-editorial.jpg` (`1200×896`, `87,485 B`) & `public/images/hero-editorial-sm.jpg` (`720×538`, `44,005 B`).
- `public/images/hero-student.jpg` (`1024×435`, `50,499 B`).
- `public/images/courses/*.svg`: `22` dedicated bespoke SVG banners matching each of the 22 course slugs (`1,050 B`–`2,493 B`).
- `public/THIRD-PARTY-LICENSES.txt`: MIT/ISC notices for bundled runtime packages.

### Data Files (`src/data/`) & Exact Placeholder Status
- `courses.js`: `22` courses across `5` domain categories (plus `'All Programs'`), including `6` featured courses (`java-fullstack-development`, `python-fullstack-development`, `mern-stack-development`, `dsa`, `data-science-and-ai`, `devops`).
  - **Placeholder flags active:** Every course sets `duration: null`, `durationDisplay: 'Schedule shared on enquiry'`, `isDurationPlaceholder: true`, `isCurriculumPlaceholder: true`, and generates `curriculum` via `buildPlaceholderCurriculum(course)`.
- `siteContent.js`:
  - `brand.name: 'PrathamBridge'`, `brand.isLogoPlaceholder: true` (note: `Home.jsx:50` has lowercase `'Prathambridge'` in `exactTitle` only—verified fact to preserve or normalize after confirmation).
  - `contact`: all `5` keys empty (`email: ''`, `phone: ''`, `address: ''`, `officeHours: ''`, `socials: []`).
  - `testimonials: []` (empty — renders honest placeholder card on `Home.jsx`).
  - `about.story.isPlaceholder: true` (shows DEV badge in `import.meta.env.DEV` only).
  - `about.team.members: []` (empty — renders honest non-fabricated note on `About.jsx`).
- `placements.js`:
  - `verifiedStats: []`, `hiringPartners: []`, `studentStories: []` (all empty — renders honest pending slots on `Placements.jsx`).
  - `faqs`: `4` Q&A items rendered cleanly on `/` and `/placements` plus `FAQPage` Schema on `/`.
- `seo.js`: Resolves titles, descriptions, OG/Twitter tags, canonicals, and Schema.org JSON-LD (`EducationalOrganization`, `WebSite`, `BreadcrumbList`, `FAQPage`, `Course`, `CollectionPage`/`ItemList`).

---

## 5. UI Migration Baseline Rules

1. Copy all existing `public/`, `src/components/`, `src/pages/`, `src/data/`, `src/context/`, `src/hooks/`, `src/utils/cn.js`, `src/utils/validation.js`, `src/index.css`, and `scripts/prerender.mjs` cleanly into the clean workspace/branch without structural UI edits.
2. Only `src/utils/submitEnquiry.js` (and `EnquiryForm.jsx` response metadata handling if reference ID is displayed) needs to swap Web3Forms transport for the verified Supabase boundary, while **keeping visual markup, colors, validation messages, focus rings, dark-theme contrast, and error banners identical**.
3. `src/App.jsx` adds lazy-loaded or protected routes for `/admin/login` and `/admin/*` without changing any public route behavior or SSR prerendering (`ALL_INDEXABLE_ROUTES` remains limited to the `28` public indexable routes).
