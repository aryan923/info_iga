# Info IGA — Design System & Architecture (`DESIGN.md`)

> **Direction:** A crisp, bright, content-first B2B web & software engineering flagship combining the best elements of **Cleveroad** (structured capability grids, industry expertise, tech stack, and trust signals), **Miquido** (high-contrast `#F5F7FA` / `#FFFFFF` framing and dynamic showreel showcase), and **STX Next** (clean `Inter` typography, `1px` bordered cards, and fast conversion-focused hierarchy)—built with **strict 3-color discipline** and **centered section headings**.

---

## 1. Core Aesthetic Principles

1. **Clean Light Canvas (No Dark-Mode Fatigue):**
   - Alternating **Pure White (`#FFFFFF`)** and **Soft Cool Slate (`#F8FAFC` / `#F5F7FA`)** section backgrounds for maximum readability, executive trust, and zero visual clutter.
   - **Deep Navy (`#0F172A`)** reserved for high-contrast typography and the **spacious Deep Navy Footer**.
2. **Strict 3-Color Palette (No Rainbow / Neon Clutter):**
   - **Color 1 — Primary Action Blue (`#2563EB` / hover `#1D4ED8`)**: Primary CTA buttons, active tabs, and key interactive links.
   - **Color 2 — Deep Navy Ink (`#0F172A`)**: Headings, secondary dark buttons, and the deep contrast footer.
   - **Color 3 — Soft Slate & Ice Blue (`#F8FAFC`, `#EFF6FF`, `#E2E8F0`)**: Subtle section fills, `1px` card borders, and badge pills.
3. **Centered Typography & Hierarchy:**
   - Hero and primary section headings are **centered** (`max-w-3xl mx-auto text-center`) with crisp `Plus Jakarta Sans` / `Inter` display scale (`-0.03em` tracking), generous whitespace, and clear 1–2 line subcopy.
4. **Minimal, Purposeful Motion:**
   - Retire heavy 3D WebGL shaders (`hero-blackhole.js`), spatial stardust canvases, and scroll-pinning runways.
   - Use fast, subtle CSS hover lifts, clean `0.25s–0.35s` fade reveals, and crisp tab transitions.

---

## 2. Design Tokens (Tailwind v4 `@theme`)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-canvas` | `#FFFFFF` | Primary page & card surface |
| `--color-canvas-subtle` | `#F8FAFC` | Alternating soft slate section background |
| `--color-ink` | `#0F172A` | Primary headings, secondary dark CTAs, Deep Navy footer |
| `--color-ink-body` | `#475569` | Body copy & descriptions |
| `--color-ink-muted` | `#64748B` | Captions, metadata, timestamps |
| `--color-brand` | `#2563EB` | Primary brand action blue (CTAs, active tabs, links) |
| `--color-brand-hover` | `#1D4ED8` | Primary CTA hover state |
| `--color-brand-soft` | `#EFF6FF` | Soft ice-blue pill & icon well backgrounds |
| `--color-border` | `#E2E8F0` | Crisp `1px` hairline card & divider borders |

---

## 3. Section 2: Fast-Paced Multi-Niche UI/UX Showreel

- **Placement:** Full-width showcase directly below the centered Hero (**Section 2**).
- **Format:** Sleek desktop + mobile device frame playing a **fast-paced, auto-cycling UI/UX showcase clip** (smooth, rapid ~2.2s–2.6s cuts with play/pause and direct niche pills) displaying real edited website panels, SaaS dashboards, and mobile screens across 5 industry niches:
  1. **Medical** — Clinic portal, doctor schedule, and patient intake flow (desktop + mobile).
  2. **Food & Delivery** — Menu ordering, live cart, and order tracking screen.
  3. **Wellness** — Studio booking, membership plans, and habit tracker mobile UI.
  4. **Tech / SaaS** — Live telemetry dashboard, revenue charts, and API status UI.
  5. **B2B / Enterprise** — Multi-role CRM pipeline, invoice ops, and team permissions.
- **Interactive Controls:** Visitors can watch the continuous fast-paced reel or click any niche pill (*Medical*, *Food*, *Wellness*, *Tech*, *B2B*) to inspect that niche's desktop & mobile UI immediately.

---

## 4. Homepage Section Flow (`home.blade.php`)

1. **Light Sticky Navbar (`layouts/navbar.blade.php`)**:
   - Crisp `bg-white/90 backdrop-blur-md border-b border-slate-200`, `INFOIGA` logo in `#0F172A` + `#2563EB`, hover dropdowns (*Services*, *Industries*, *Company*), *Solutions & Pricing*, *Case Studies*, *Log in*, and solid `#2563EB` *Start a Project* button.
2. **Hero Section (Centered)**:
   - Centered headline, clear plain-English value prop, vertical-on-mobile / inline-on-desktop dual CTAs (*Start a Project* + *Explore Work*), and compact delivery trust bar (*Sub-400ms Loads*, *100% Code Ownership*, *Laravel + Modern JS*).
3. **Section 2 — Fast-Paced UI/UX Showreel**:
   - Full-width device/browser stage cycling through **Medical**, **Food**, **Wellness**, **Tech / SaaS**, and **B2B** web + mobile interfaces.
4. **Services Grid (`#services`, `#F8FAFC`)**:
   - Centered heading + 6 crisp white `1px`-bordered cards linking to `/services/{slug}`.
5. **Case Studies Spotlight (`#work`, `#FFFFFF`)**:
   - Centered heading + 4 rich project cards (Fintech, Cloud, Commerce, AI Ops) with clean light-mode modal preview (`#project-expand-modal`).
6. **Custom Admin Systems Showcase (`#admin-showcase`, `#F8FAFC`)**:
   - Centered heading + 3-tab interactive light-mode Operations Suite (*Store Overview*, *Product Catalog*, *Customer Directory*), scaled cleanly to fit mobile width without horizontal scroll.
7. **Core Industry Expertise (`#industries`, `#FFFFFF`)**:
   - Centered heading + 6 vertical cards (*SaaS & Startups*, *E-Commerce*, *Healthcare*, *Finance*, *Real Estate*, *Education*) linking to `/industries/{slug}`.
8. **Technology Stack + How We Ship + Guarantees (`#technologies`, `#process`, `#why-us`)**:
   - Clean 4-column tech matrix, 4-step delivery cadence, and 3 ownership/performance guarantees.
9. **Testimonials + Scope Estimator + Insights + FAQ + Enquiry (`#testimonials` → `#quick-enquiry`)**:
   - Client reviews, interactive Scope & Timeline Estimator, 3 blog previews, FAQ accordion, and clean 2-column enquiry card.
10. **Deep Navy Footer (`layouts/footer.blade.php`)**:
    - Spacious `#0F172A` background with crisp white/slate-300 typography across 5 balanced columns (*Brand*, *Services*, *Industries*, *Company*, *Get in Touch*) + *Privacy*, *Terms*, *Sitemap*, and *System Status*.

---

## 5. Multi-Page Consistency & SEO Preservation

- Every public page (`solutions`, `casestudies`, `about`, `blog`, `blog-show`, `service-show`, `industry-show`, `contact`, `legal`, `auth/login`, `auth/setup`) shares the exact `#FFFFFF` / `#F8FAFC` + `#2563EB` + `#0F172A` light design system.
- All existing SEO layers (`canonical`, `Open Graph`, `Twitter cards`, `JSON-LD` schemas, `/sitemap.xml`, `robots.txt`) and RBAC/Admin routes remain 100% intact.
