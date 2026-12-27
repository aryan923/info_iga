# Info IGA — Design System & Architecture (`DESIGN.md`)

> **Direction:** A restrained, high-craft hybrid combining **Resend's** dark-mode engineering precision and glassmorphism with **Lusion's** interactive Featured Work showcase and smooth scroll momentum—customized for **Info IGA** (fast web engineering, interactive infographics, and full-stack systems).

---

## 1. Reference Analysis & Intentional Brand Variations

### What We Observed via Playwright
- **`resend.com`**
  - Deep `#000000` canvas, soft diagonal ambient lighting, generous section breathing room (`96px` top/bottom padding), `24px` rounded dark cards with ultra-subtle `1px` borders (`#212629` / `rgba(255,255,255,0.08–0.1)`), frosted pill buttons (`backdrop-filter: blur(25px)` with diagonal translucent linear gradient), and live interactive developer micro-UIs inside cards.
- **`lusion.co`**
  - Editorial `Featured Work` section header (large kinetic left title + compact uppercase right caption), 2-column project grid (`~634×412` 3:2 media frames, `15px` radius, `~29px` gap), uppercase bulleted discipline line (`CONCEPT • WEB • DESIGN • DEVELOPMENT`) directly above a bold interactive project title with hover character/arrow motion, and subtle `+` grid crosshair markers.

### How Info IGA Adapts (Subtle Original Changes)
1. **Pure Black Canvas (Resend Alignment):** Switch the primary page canvas to `#000000` pure black (`#070709` elevated wells, `rgba(12, 12, 15, 0.8)` neutral carbon glass cards) with subtle studio lighting—avoiding blue/navy tinting while retaining Info IGA's controlled **Indigo (`#6366F1`)**, **Cyan (`#06B6D4`)**, and sparse **Amber (`#F59E0B`)** accents.
2. **Typography Pairing:** Replace Resend's serif display with **Plus Jakarta Sans** (tight `-0.035em` display tracking) + **Inter** (clean UI body) + **JetBrains Mono** (technical tags, telemetry, and `//` labels).
3. **Original Hero Centerpiece & Edge-On Interstellar Cosmic Sequence (`hero-blackhole.js`):** A polygon-free, viewport-level WebGL **Schwarzschild Black Hole & Deep-Space Starfield** rendered directly onto `#000000` using a GPU-optimized 72-step geodesic GLSL fragment shader with **exact equatorial plane-crossing intersection (`y = 0`)** (`RS = 0.42`, bounding-sphere early exit, 5-octave 2D FBM evaluated only at disk crossings, front-belt volumetric dust depth, adaptive DPR governor `0.92–1.25`). On Hero (`uZoomed = 0`), it keeps the crisp tilted sapphire-blue angle (`rotZ(-0.18)`). Sections stay strictly separated in document flow so Hero and Featured Work never overlap: (a) `#hero-section` fades gently upward on scroll, (b) `#space-transition` (`75vh` empty `#000000` space corridor) lets the black hole glide effortlessly to center, level nearly dead edge-on (`rotZ = 0`, `pitch ≈ 0.028` / ~1.6° Interstellar Gargantua framing), and expand (`uScale ≈ 0.93`, `R_DISK_OUT = 3.85`) with a diamond-cut ice-blue inner photon ring cleanly occluded by the billowing front dust belt, (c) `#work` settles cleanly as a full-viewport section with **no forced scroll-pin runway**, and (d) fades out cleanly before `#capabilities`.
4. **Autonomous Horizon Orbit & Expandable Modal (`#work`):** Minimal header (`Featured Work` + `01 / 04` counter + `All cases ->`). The 4 compact smoked-glass project satellites (`clamp(184px, 15.2vw, 214px)`) rotate autonomously along the horizontal equatorial ring in sync with the black hole horizon (pausing smoothly on hover and tucking behind the pitch-black shadow sphere on the back arc). Clicking any satellite opens `#project-expand-modal` (portaled to `document.body`, smoked-glass detail overlay with full image, tags, metrics, overview, Prev/Next navigation, `Esc`/backdrop close, and direct link to `/case-studies`).
5. **Continuous Resend-Style Section Flow, 112px 3D-Lit Emblems, Admin Systems Showcase & Scope Estimator (`#process` → `#services` → `#admin-showcase` → `#testimonials` → `#scope-estimator` → `#faq` → `#quick-enquiry`):** The 3D black hole bows out cleanly above `#process` so its shadow remains pure `#000000`. All lower sections sit transparently over pure `#000000` with **zero horizontal divider lines** (`0px` top borders) and generous `py-24 md:py-32` vertical breathing room for one continuous page flow — alternating centered `112px` 3D-lit obsidian emblems (`#process`, `#admin-showcase`, `#testimonials`, `#scope-estimator`) with left-aligned headings (`#work`, `#services`, `#faq`, `#quick-enquiry`), `@property` card `.border-beam` highlights, a 3-tab Admin Operations showcase (Store Overview, Product Catalog, Customer Directory), and an interactive `#scope-estimator` that pre-fills `#quick-enquiry`.
6. **Retire Stock Photos:** Replace `laptop_mockup.jpg` and `office_meeting_bg.jpg` with live code/SVG micro-UIs, ambient radial mesh glows, and bespoke project showcase artwork.

---

## 2. Design Tokens (Tailwind v4 `@theme` Mapping)

### Color System
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-obsidian-deep` | `#000000` | Primary page canvas (Resend-style pure black) |
| `--color-obsidian` | `#070709` | Elevated sections, recessed wells, code blocks |
| `--color-surface` | `rgba(12, 12, 15, 0.80)` | Neutral carbon glass card base fill |
| `--color-surface-solid` | `#0D0D10` | Non-translucent dropdowns, selects, modals |
| `--color-border-subtle` | `rgba(255, 255, 255, 0.08)` | Default 1px hairline card/divider border |
| `--color-border-bright` | `rgba(255, 255, 255, 0.16)` | Specular top edge & active hover border |
| `--color-text-primary` | `#F4F6FB` | Headings & primary copy |
| `--color-text-secondary` | `#A1A8B8` | Body copy & descriptions |
| `--color-text-muted` | `#64748B` | Captions, metadata, timestamps |
| `--color-neon-indigo` | `#6366F1` | Primary brand accent & interactive focus |
| `--color-neon-cyan` | `#06B6D4` | Telemetry, live indicators, secondary highlights |
| `--color-neon-amber` | `#F59E0B` | Sparse performance/metric highlights |
| `--color-emerald` | `#10B981` | Positive status pills (`OPTIMAL`, `200 OK`, `+Uplift`) |

### Typography Scale
- **Display H1:** `Plus Jakarta Sans`, `clamp(2.5rem, 5vw, 4.375rem)` (`40px–70px`), weight `700–800`, line-height `1.04`, tracking `-0.035em`, vertical gradient fill (`#FFFFFF` 35% → `rgba(255,255,255,0.62)`).
- **Section H2:** `Plus Jakarta Sans`, `clamp(1.875rem, 3.5vw, 3.125rem)` (`30px–50px`), weight `700`, line-height `1.12`, tracking `-0.03em`.
- **Project / Card H3:** `Plus Jakarta Sans`, `1.375rem–2rem` (`22px–32px`), weight `600–700`, tracking `-0.02em`.
- **Body:** `Inter`, `1rem–1.125rem` (`16px–18px`), line-height `1.6`, color `#A1A8B8`.
- **Mono Telemetry / Tags:** `JetBrains Mono`, `0.6875rem–0.75rem` (`11px–12px`), uppercase, tracking `0.12em`.

### Glassmorphism & Surface Recipes
1. **Frosted Glass Card (`.glass-panel`)**
   - `background: linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(17, 22, 34, 0.55) 100%)`
   - `backdrop-filter: blur(20px) saturate(140%)`
   - `border: 1px solid rgba(255, 255, 255, 0.08)`
   - `box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.10)`
   - Radius: `24px` (`rounded-3xl`) for major bento/showcase containers, `16px` (`rounded-2xl`) for sub-cards.
2. **Resend-Inspired Glass Pill CTA (`.glass-pill`)**
   - `background: linear-gradient(104deg, rgba(253, 253, 253, 0.06) 5%, rgba(240, 240, 228, 0.12) 100%)`
   - `backdrop-filter: blur(24px)`
   - `border: 1px solid rgba(255, 255, 255, 0.12)`
   - `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 8px 24px rgba(0, 0, 0, 0.35)`
   - Radius: `14px–16px`, height `44px–48px`.
3. **Cursor Spotlight Card (`.glass-spotlight`)**
   - Tracks pointer coordinates (`--mouse-x`, `--mouse-y`) via lightweight JS listener; renders a `radial-gradient(360px circle at var(--mouse-x) var(--mouse-y), rgba(99, 102, 241, 0.14), transparent 65%)` overlay inside the card border without layout thrashing.
4. **Navbar (`.glass-nav`)**
   - Clean single-row fixed header (`h-16` / `64px`), subtle `backdrop-blur-xl`, `bg-[#05070D]/70`, bottom `1px` hairline `border-white/[0.06]` (more compact and airy than a heavy bordered box).

---

## 3. Scroll & Motion Specification (`Lenis` + `GSAP ScrollTrigger`)

- **Motion Guardrails:**
  - Restrained, enterprise-grade pacing (`0.6s–0.85s`, `power3.out`). No bouncy/overshoot cartoons.
  - Animate **only** GPU-composited properties (`transform`, `opacity`).
  - Disable scroll-scrubbed transforms and parallax automatically when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is true.
- **Smooth Scroll (`Lenis`):**
  - `lerp: 0.09`, `smoothWheel: true`, synced with `gsap.ticker` and `ScrollTrigger.update()`.
- **Core Scroll Choreography:**
  1. **Hero Entrance:** Badge → H1 → Subcopy → CTAs stagger in (`y: 20 -> 0`, `opacity: 0 -> 1`, `stagger: 0.08`).
  2. **Isometric Glass Stack (Hero Right):**
     - Pointer move tilts stack container (`rotateX: ±6deg`, `rotateY: ±8deg`).
     - Clicking/hovering any of the 3 glass planes expands its vertical offset (`translateZ` + `translateY`), illuminates its SVG connector pulse, and updates a compact live status readout (`Latency: 140ms`, `Lighthouse: 99`, `Uptime: 99.98%`).
     - On scroll down past hero, the 3 planes gently separate along the Z/Y axis via `ScrollTrigger` scrub.
  3. **Lusion-Inspired Featured Work Grid:**
     - Asymmetric subtle vertical stagger on scroll (right column offset `+32px` drifting flush on scroll).
     - Hovering a project card scales the inner media (`scale(1.04)`, `0.6s cubic-bezier(0.22, 1, 0.36, 1)`), shifts the title arrow diagonally (`translate(4px, -4px)`), and reveals a floating glass `"CASE STUDY ↗"` cursor pill.
  4. **Bento & Telemetry Cards:** Staggered fade-up (`y: 24 -> 0`, `once: true`, trigger `top 85%`).
  5. **Sticky Architecture Walkthrough:** Left narrative steps scroll past while the right interactive glass preview remains `lg:sticky lg:top-28` and highlights the active layer.

---

## 4. Page & Section Blueprint (`home.blade.php` + Shared Layout)

1. **Global Chrome (`layouts/app.blade.php`, `navbar.blade.php`, `footer.blade.php`)**
   - Clean `#05070D` canvas with two soft ambient radial blooms (`indigo` top-left, `cyan` bottom-right) and ultra-faint `64px` grid lines (`opacity: 0.18`)—replacing the noisy repeating pattern.
   - Streamlined navbar: `INFOIGA` mark, 5 concise links (`Home`, `Solutions`, `Case Studies`, `About`, `Blog`), plus `Login` + glass pill `Start a Project` CTA + responsive mobile drawer.
2. **Hero Section**
   - 12-column grid (`lg:col-span-6` copy left, `lg:col-span-6` 3D Isometric Glass Architecture Stack right).
   - Dual CTAs: Primary solid/glowing indigo button (`Launch ROI Estimator` or `Start a Project`) + Resend-style frosted glass pill (`Explore Work →`).
3. **Tech & Capability Strip**
   - Quiet horizontal trust/stack bar (`Laravel 10`, `Tailwind v4`, `Vite`, `MySQL 8`, `Cloudflare / AWS`, `GSAP`) with subtle hairline top/bottom dividers and `+` architectural corner crosshairs.
4. **Featured Work — Lusion-Style 2-Column Showcase**
   - Header: Left `Featured Work` (`H2`) + Right compact mono summary & `View all case studies →` link.
   - 4 Showcase Cards (`aspect-video` / `16:9`, `rounded-[18px]`, bespoke dark-tech visuals in `public/images/projects/`):
     1. **PulseFin Analytics** — `WEB • DATA VIZ • LARAVEL • MOTION`
     2. **Aether Cloud Console** — `SYSTEMS • UI/UX • ARCHITECTURE • API`
     3. **Veloce Commerce** — `E-COMMERCE • CHECKOUT • PERFORMANCE • SEO`
     4. **Nexus AI Ops** — `AUTOMATION • DASHBOARD • FULL-STACK`
   - Clicking a card links to `/case-studies` (or expands an interactive glass preview modal).
5. **Engineering Capabilities Bento (Resend-Inspired)**
   - 3-column / asymmetric dark-glass bento cards with interactive tabs & cursor spotlight:
     - Card A: **Sub-400ms Performance** (live simulated latency & Core Web Vitals bar)
     - Card B: **Interactive Infographics & UI** (live clickable mini-chart / tab toggle)
     - Card C: **Full-Stack Security & Scale** (clean API/stack status pills)
6. **Specialized Services & Quick Enquiry**
   - Restyle the 6+1 service cards using `.glass-panel` + `.glass-spotlight` (keeping the existing `selectService()` quote pre-fill flow).
   - Replace the `office_meeting_bg.jpg` photo backdrop in `#quick-enquiry` with a clean ambient indigo/cyan radial glow + subtle grid + crisp frosted quote form.

---

## 5. Secondary Pages Blueprint (All Public Routes)

Every public page in `routes/web.php` follows the same `#05070D` canvas, hairline `.glass-panel` / `.glass-spotlight` surfaces, `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` typography, and restrained `Lenis` + `GSAP` scroll reveals.

### 5.1 `/solutions` — Architecture & Pricing (`solutions.blade.php`)
*Inspired by `resend.com/pricing` + Info IGA's interactive ecosystem diagram*
- **Header:** Centered display `H1` + compact subtitle + optional billing/engagement pill toggle (`One-Time Build` | `Ongoing Retainer`) styled like Resend's segmented pill control.
- **Interactive System Diagram (Top Section):**
  - Left (`lg:col-span-2`): `.glass-panel` interactive 3-node architecture diagram (`01 Visual UI` → `02 Server Engine` → `03 Secure Storage`) with animated SVG pulse connectors.
  - Right (`lg:col-span-1`, `lg:sticky lg:top-24`): Sticky live status inspector card that updates smoothly on node click.
- **Pricing Tiers (`#pricing`):**
  - Clean 3-column hairline grid (`gap-6`, `rounded-3xl`, `1px` subtle borders, no noisy rotated diagonal ribbons—use a crisp frosted `MOST POPULAR` pill badge inside the header of the highlighted Cyan/Indigo tier).
  - Resend-style card anatomy: Mono category tag → Tier title → concise 2-line summary → `1px` horizontal divider → large clean price (`$2,499`, `$4,999`, `$9,999`) → `1px` divider → emerald/indigo checkmark list → full-width `.glass-pill` or glowing indigo CTA linking to `/contact?package=...`.
  - Add subtle staggered scroll reveal (`stagger: 0.08`) and `.glass-spotlight` cursor glow on each tier card.

### 5.2 `/case-studies` — Projects Archive & Breakdown (`casestudies.blade.php`)
*Inspired by `lusion.co/projects` + measurable ROI storytelling*
- **Header:** Oversized editorial title (`Case Studies` / `Selected Work` with total count superscript like Lusion's `PROJECTS ↗` header) + concise discipline filter pills (`All`, `Performance`, `E-Commerce`, `Systems`, `AI Ops`).
- **2-Column Lusion-Style Showcase Grid:**
  - Uses the 4 bespoke dark-glass project cards (`project-fintech.jpg`, `project-cloud.jpg`, `project-commerce.jpg`, `project-ai-ops.jpg`) with hover zoom + cursor pill + discipline tags + kinetic title arrow.
- **Deep-Dive Metric Breakdowns (Below Grid):**
  - Keep Info IGA's signature Before/After performance & conversion comparison charts (`2.8s → 0.35s`, `1.2% → 4.8%`), restyled inside `.glass-panel` cards with scroll-triggered bar width/height growth (`GSAP ScrollTrigger`).

### 5.3 `/about` — Story, Metrics & Tech Matrix (`about.blade.php`)
*Inspired by `resend.com` narrative precision + `lusion.co` minimal editorial pacing*
- **Header:** Centered editorial statement (`Our Story in Numbers`) + 3-stat KPI strip (`412+ Deployments`, `180ms Avg Load`, `99.98% Uptime`) in clean `JetBrains Mono`.
- **Scroll-Scrubbed Timeline (`2024 → 2026`):**
  - Vertical hairline track (`1px` subtle white/indigo gradient line that fills progressively on scroll via `ScrollTrigger` scrub) with `.glass-panel` milestone cards fading in smoothly.
- **Tech Stack Matrix:**
  - 3-column `.glass-spotlight` cards (`Frontend`, `Backend & APIs`, `Cloud & Caching`) with restrained status badges (`v4`, `PHP 8.2+`, `MySQL 8`)—removing outdated Docker-only claims where Hostinger/cloud flexibility fits better.

### 5.4 `/blog` — Engineering Insights (`blog.blade.php`)
*Inspired by `resend.com/blog`*
- **Header Row:** Left-aligned large `Insights` title + right-aligned search/filter pill bar (`All`, `Performance`, `UI/UX`, `Architecture`, `Laravel`) using Resend's monochrome pill tabs (`active` solid white/indigo pill, inactive `border-white/10` dark glass).
- **2-Column Featured + 3-Column Article Grid:**
  - Top 2 featured cards (`aspect-video` dark-glass custom SVG/diagram thumbnails, `rounded-2xl`, crisp title + date/read-time metadata underneath—matching Resend's clean card rhythm).
  - Standard 3-column `.glass-spotlight` cards below with smooth hover image/SVG zoom and clean metadata footer.

### 5.5 `/contact` — ROI Estimator & Project Inquiry (`contact.blade.php`)
*Inspired by `resend.com/support#contact` + Info IGA's live ROI Calculator*
- **Header:** Centered minimal status badge (`24h Proposal Turnaround • NDA Protected`) + tight gradient `H1` + short subtitle.
- **2-Column Split (`lg:grid-cols-12`):**
  - **Left (`lg:col-span-6`) — Interactive ROI Estimator + Direct Channels:**
    - Restyled `.glass-panel` calculator with sleek custom range sliders, real-time animated SVG/bar uplift comparison, and clean mono direct contact links (`admin@infoiga.com` / dynamic `Setting` values).
  - **Right (`lg:col-span-6`) — Resend-Style Minimal Contact Form:**
    - Dark frosted card (`rounded-3xl`, `p-6 md:p-8`, `1px` border) with high-contrast dark inputs (`bg-[#0B0F19]/80`, `border-white/10`, `focus:border-neon-indigo`), auto-selected package support from `?package=` query param, and crisp submit CTA.

### 5.6 `/login` — Clean Auth Portal (`auth/login.blade.php`)
- Centered single `.glass-panel` card (`max-w-md`) over the `#05070D` ambient indigo/cyan radial bloom, matching the exact input and `.glass-pill` button tokens from `/contact`.

---

## 6. Assets Inventory & Action Plan

| Asset Path | Role | Status / Plan |
| :--- | :--- | :--- |
| `public/images/projects/project-fintech.jpg` | Featured Work #1 (PulseFin Analytics) | Generated bespoke dark-glass UI artwork |
| `public/images/projects/project-cloud.jpg` | Featured Work #2 (Aether Cloud Console) | Generated bespoke dark-glass architecture artwork |
| `public/images/projects/project-commerce.jpg` | Featured Work #3 (Veloce Commerce) | Generated bespoke dark-glass storefront artwork |
| `public/images/projects/project-ai-ops.jpg` | Featured Work #4 (Nexus AI Ops) | Generated bespoke dark-glass automation artwork |
| Hero Isometric Stack | Hero centerpiece (Option 1) | Pure HTML/CSS 3D + inline SVG + JS (no bitmap needed) |
| `public/images/laptop_mockup.jpg` | Legacy hero photo | Retire from `home.blade.php` |
| `public/images/office_meeting_bg.jpg` | Legacy enquiry photo | Retire from `home.blade.php` |
