@extends('layouts.app')

@section('title', 'Fast, Interactive Web Engineering')
@section('meta_description', 'Custom websites, interactive SaaS & e-commerce interfaces, Laravel back-office admin dashboards, and full-stack web applications built for speed and conversion.')

@push('schema')
@php
    $faqSchema = [
        '@context' => 'https://schema.org',
        '@type' => 'FAQPage',
        'mainEntity' => [
            [
                '@type' => 'Question',
                'name' => 'How long does a typical project take?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'Marketing and interactive showcase sites typically launch in 2 to 4 weeks. Custom e-commerce storefronts and web applications take 4 to 8 weeks depending on integrations.',
                ],
            ],
            [
                '@type' => 'Question',
                'name' => 'Do we own 100% of the code and hosting?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'Yes. You receive full ownership of the Git repository, database schema, and deployment pipeline with zero vendor lock-in.',
                ],
            ],
            [
                '@type' => 'Question',
                'name' => 'Can you migrate or speed up our existing website?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'Yes. We regularly audit slow sites, eliminate render-blocking scripts, add query caching, and rebuild front-ends for sub-second loads while preserving SEO rankings.',
                ],
            ],
            [
                '@type' => 'Question',
                'name' => 'How do you handle security, roles, and admin permissions?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'Every custom backend ships with role-based access control, CSRF protection, rate limiting, encrypted sessions, and clean permission boundaries tailored to your team.',
                ],
            ],
            [
                '@type' => 'Question',
                'name' => 'How do pricing and milestone payments work?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'We work on fixed-scope milestones with clear deliverables—split across kickoff, staging review, and production launch so there are never surprise hourly bills.',
                ],
            ],
            [
                '@type' => 'Question',
                'name' => 'What ongoing support is included after launch?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'Every launch includes a 30-day stabilization warranty, plus optional monthly care retainers for feature iterations, security patches, and performance monitoring.',
                ],
            ],
        ],
    ];
@endphp
<script type="application/ld+json">{!! json_encode($faqSchema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
@endpush

@section('content')

<!-- 1. ASYMMETRIC CLASSIC-MODERN HERO SECTION (White Canvas + Sunlit Studio Visual) -->
<section id="hero-section" class="relative bg-white overflow-hidden py-14 md:py-20 px-4 md:px-8">
    <div aria-hidden="true" class="hero-blueprint-grid absolute inset-0 pointer-events-none"></div>

    <div class="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div class="lg:col-span-6 space-y-6 text-left">
            <span data-reveal="hero" class="inline-block font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                Full-Stack Web &amp; Product Engineering
            </span>

            <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] tracking-[-0.035em] text-[#0F172A]">
                Websites and web apps built to <span class="text-[#2563EB]">perform</span>.
            </h1>

            <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg max-w-xl leading-relaxed">
                We design and engineer fast websites, custom SaaS dashboards, and conversion-focused e-commerce platforms for high-growth teams.
            </p>

            <div data-reveal="hero" class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <a href="/contact" class="btn-slide px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm shadow-blue-600/20 transition-colors text-center">
                    <span class="btn-slide-track">
                        <span class="btn-slide-primary">Start a Project &rarr;</span>
                        <span class="btn-slide-clone" aria-hidden="true">Start a Project &rarr;</span>
                    </span>
                </a>
                <a href="#work" class="btn-slide px-7 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0F172A] text-sm font-semibold transition-colors text-center">
                    <span class="btn-slide-track">
                        <span class="btn-slide-primary">Explore Case Studies</span>
                        <span class="btn-slide-clone" aria-hidden="true">Explore Case Studies</span>
                    </span>
                </a>
            </div>

            <div data-reveal="hero" class="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-500">
                <span>Sub-400ms Targets</span>
                <span class="text-slate-300">&bull;</span>
                <span>100% Code Ownership</span>
                <span class="text-slate-300">&bull;</span>
                <span>Laravel &bull; Modern JS &bull; Cloud</span>
            </div>
        </div>

        <div data-reveal="media" class="lg:col-span-6">
            <div class="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xl shadow-slate-900/8 aspect-[4/3]">
                <img src="/images/hero-studio.jpg" alt="Info IGA web engineering and interface design studio desk" class="w-full h-full object-cover block" />
            </div>
        </div>
    </div>
</section>

<!-- 2. INTERACTIVE SHOWREEL (Cool Stone Canvas) -->
<section id="showreel" class="bg-[#F4F5F7] border-y border-slate-200 py-14 md:py-18 px-4 md:px-8">
    <div class="max-w-6xl mx-auto">
        <div id="showreel-frame" role="button" tabindex="0" aria-label="Expand full showreel" class="group relative aspect-video w-full rounded-2xl border border-slate-200 bg-[#050814] shadow-xl shadow-slate-900/12 overflow-hidden cursor-pointer">
            <video
                id="showreel-video"
                class="w-full h-full object-cover block pointer-events-none"
                autoplay
                loop
                muted
                playsinline
                preload="auto"
                poster="/images/showreel/showreel-poster.jpg"
            >
                <source src="/videos/showreel.webm" type="video/webm">
            </video>

            <div class="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-[#0F172A] font-mono text-xs font-semibold tracking-wide shadow-md group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors pointer-events-none">
                <span>Watch Showreel</span>
                <span aria-hidden="true">&nearr;</span>
            </div>
        </div>

        <dialog id="showreel-dialog" class="backdrop:bg-[#050814]/90 backdrop:backdrop-blur-md bg-transparent p-0 m-auto max-w-6xl w-[94vw] rounded-2xl overflow-visible open:flex flex-col gap-3">
            <div class="flex items-center justify-between px-1 text-white">
                <div class="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-slate-300">
                    <span class="w-2 h-2 rounded-full bg-[#2563EB]"></span>
                    <span>Info IGA &mdash; Showreel</span>
                </div>
                <button
                    type="button"
                    id="showreel-dialog-close"
                    aria-label="Close showreel modal"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors"
                >
                    <span>Close</span>
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/15 shadow-2xl">
                <video
                    id="showreel-dialog-video"
                    class="w-full h-full object-contain block bg-black"
                    controls
                    loop
                    playsinline
                    preload="metadata"
                    poster="/images/showreel/showreel-poster.jpg"
                >
                    <source src="/videos/showreel.webm" type="video/webm">
                </video>
            </div>
        </dialog>
    </div>
</section>

<!-- 3. SPECIALIZED DIGITAL CAPABILITIES (5/7 Hairline Selector + Image Stage) -->
<section id="services" class="bg-white py-14 md:py-18 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
        <div data-reveal="up" class="max-w-2xl space-y-3 text-left">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A]">
                Specialized Digital Capabilities
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                End-to-end engineering, storefront builds, and managed care retainers designed for measurable growth.
            </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div class="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200">
                <div data-service-item="0" data-active="true" role="button" tabindex="0"
                    class="service-editorial-row group border-l-2 border-[#2563EB] pl-5 pr-2 py-5 transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">Website Development</h3>
                        <span class="service-row-arrow text-sm text-[#2563EB] transition-transform group-hover:translate-x-1">&rarr;</span>
                    </div>
                    <p class="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">High-speed Laravel &amp; Tailwind builds engineered for SEO and conversion.</p>
                    <div data-service-actions class="pt-3 flex items-center gap-5 text-xs font-mono">
                        <a href="/services/website-development" class="font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                        <button type="button" onclick="selectService('Website Development')" class="text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                    </div>
                </div>

                <div data-service-item="1" data-active="false" role="button" tabindex="0"
                    class="service-editorial-row group border-l-2 border-transparent hover:border-slate-300 pl-5 pr-2 py-5 transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-slate-600 group-hover:text-[#0F172A] transition-colors">E-Commerce Storefronts</h3>
                        <span class="service-row-arrow text-sm text-slate-400 transition-transform group-hover:translate-x-1">&rarr;</span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">One-page checkouts, payment gateways &amp; real-time SKU inventory sync.</p>
                    <div data-service-actions class="hidden pt-3 flex items-center gap-5 text-xs font-mono">
                        <a href="/services/ecommerce-development" class="font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                        <button type="button" onclick="selectService('E-Commerce Website Development')" class="text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                    </div>
                </div>

                <div data-service-item="2" data-active="false" role="button" tabindex="0"
                    class="service-editorial-row group border-l-2 border-transparent hover:border-slate-300 pl-5 pr-2 py-5 transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-slate-600 group-hover:text-[#0F172A] transition-colors">Custom SaaS &amp; Admin Portals</h3>
                        <span class="service-row-arrow text-sm text-slate-400 transition-transform group-hover:translate-x-1">&rarr;</span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">Tailored back-office dashboards, RBAC permissions &amp; clean APIs.</p>
                    <div data-service-actions class="hidden pt-3 flex items-center gap-5 text-xs font-mono">
                        <a href="/services/mvp-ai-development" class="font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                        <button type="button" onclick="selectService('Custom Software / Web App')" class="text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                    </div>
                </div>

                <div data-service-item="3" data-active="false" role="button" tabindex="0"
                    class="service-editorial-row group border-l-2 border-transparent hover:border-slate-300 pl-5 pr-2 py-5 transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-slate-600 group-hover:text-[#0F172A] transition-colors">UI/UX &amp; Interactive Motion</h3>
                        <span class="service-row-arrow text-sm text-slate-400 transition-transform group-hover:translate-x-1">&rarr;</span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">Design systems, clear hierarchy &amp; subtle interactive storytelling.</p>
                    <div data-service-actions class="hidden pt-3 flex items-center gap-5 text-xs font-mono">
                        <a href="/services/ui-ux-design" class="font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                        <button type="button" onclick="selectService('Website Development')" class="text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                    </div>
                </div>

                <div data-service-item="4" data-active="false" role="button" tabindex="0"
                    class="service-editorial-row group border-l-2 border-transparent hover:border-slate-300 pl-5 pr-2 py-5 transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-slate-600 group-hover:text-[#0F172A] transition-colors">Performance, SEO &amp; Care</h3>
                        <span class="service-row-arrow text-sm text-slate-400 transition-transform group-hover:translate-x-1">&rarr;</span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">Core Web Vitals tuning, automated backups &amp; ongoing maintenance.</p>
                    <div data-service-actions class="hidden pt-3 flex items-center gap-5 text-xs font-mono">
                        <a href="/services/seo-performance" class="font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                        <button type="button" onclick="selectService('Website Maintenance')" class="text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                    </div>
                </div>
            </div>

            <div data-reveal="media" class="lg:col-span-7">
                <div class="relative aspect-[4/3] w-full rounded-2xl border border-slate-200 bg-slate-900 overflow-hidden shadow-lg shadow-slate-900/8">
                    <img data-service-media="0" src="/images/services/web.jpg" alt="Website Development Engineering" class="absolute inset-0 w-full h-full object-cover opacity-100 scale-100 transition-all duration-500" />
                    <img data-service-media="1" src="/images/services/ecom.jpg" alt="E-Commerce Checkout & Storefronts" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />
                    <img data-service-media="2" src="/images/services/saas.jpg" alt="Custom SaaS & Admin Portals" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />
                    <img data-service-media="3" src="/images/services/design.jpg" alt="UI/UX Design Systems & Motion" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />
                    <img data-service-media="4" src="/images/services/care.jpg" alt="Cloud Infrastructure & Care Plans" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 4. FEATURED WORK (Cool Stone Canvas, Open Asymmetric Case Studies) -->
<section id="work" class="bg-[#F4F5F7] border-y border-slate-200 py-14 md:py-18 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
        <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="max-w-2xl space-y-2">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A]">
                    Featured Work Built to Perform
                </h2>
                <p class="text-[#475569] text-base leading-relaxed">
                    Click any project below to inspect architecture decisions, speed gains, and delivered outcomes.
                </p>
            </div>
            <a href="/case-studies" class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2563EB] hover:underline shrink-0">
                <span>All Case Studies</span>
                <span>&rarr;</span>
            </a>
        </div>

        <div class="space-y-10">
            <!-- Row 1: 7 + 5 Open Asymmetric Pair -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <button type="button" data-orbit-card="0" data-reveal="media" class="lg:col-span-7 work-card project-card group text-left cursor-pointer space-y-3.5">
                    <div class="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm">
                        <img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics Dashboard" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <span class="spring-chip absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">+310% Engagement</span>
                    </div>
                    <div class="flex items-center justify-between px-0.5">
                        <div>
                            <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Web &bull; Data Viz &bull; Laravel</div>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors mt-0.5">PulseFin Analytics</h3>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>

                <button type="button" data-orbit-card="1" data-parallax-col data-reveal="media" class="lg:col-span-5 work-card project-card group text-left cursor-pointer space-y-3.5 lg:mt-8">
                    <div class="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm">
                        <img src="/images/projects/project-cloud.jpg" alt="Aether Cloud Console" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <span class="spring-chip absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">350ms Load Time</span>
                    </div>
                    <div class="flex items-center justify-between px-0.5">
                        <div>
                            <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Systems &bull; UI/UX &bull; API</div>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors mt-0.5">Aether Cloud Console</h3>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>
            </div>

            <!-- Row 2: 5 + 7 Reversed Open Pair -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <button type="button" data-orbit-card="2" data-reveal="media" class="lg:col-span-5 work-card project-card group text-left cursor-pointer space-y-3.5">
                    <div class="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm">
                        <img src="/images/projects/project-commerce.jpg" alt="Veloce Commerce Storefront" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <span class="spring-chip absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">4.8% Checkout Rate</span>
                    </div>
                    <div class="flex items-center justify-between px-0.5">
                        <div>
                            <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">E-Commerce &bull; Checkout &bull; SEO</div>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors mt-0.5">Veloce Commerce</h3>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>

                <button type="button" data-orbit-card="3" data-parallax-col data-reveal="media" class="lg:col-span-7 work-card project-card group text-left cursor-pointer space-y-3.5">
                    <div class="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm">
                        <img src="/images/projects/project-ai-ops.jpg" alt="Nexus AI Ops Workflow" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <span class="spring-chip absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">-64% Manual Ops</span>
                    </div>
                    <div class="flex items-center justify-between px-0.5">
                        <div>
                            <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Automation &bull; Pipeline &bull; Full-Stack</div>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors mt-0.5">Nexus AI Ops</h3>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>
            </div>
        </div>
    </div>
</section>

<!-- 5. INDUSTRIES WE BUILD FOR (Interactive Tabbed Split Showcase — White Canvas) -->
@php
    $industryTabs = [
        [
            'key' => 'startups',
            'label' => 'SaaS & Startups',
            'title' => 'MVPs, Onboarding & Product Dashboards',
            'summary' => 'Launch investor-ready SaaS products and customer workspaces with clean telemetry, role-based access, and multi-tenant data architecture.',
            'points' => ['Sub-400ms reactive dashboards', 'Role-gated multi-tenant permissions', 'Stripe subscription & billing webhooks'],
            'href' => '/industries/startups',
            'img' => '/images/industries/saas.jpg',
        ],
        [
            'key' => 'ecommerce',
            'label' => 'E-Commerce & Retail',
            'title' => 'High-Speed Storefronts & Inventory Ops',
            'summary' => 'Replace sluggish checkout funnels with streamlined D2C shopping experiences, live SKU control, and integrated payment telemetry.',
            'points' => ['Single-page mobile-first checkout', 'Razorpay, Stripe & COD pipelines', 'Real-time catalog & order management'],
            'href' => '/industries/ecommerce',
            'img' => '/images/industries/ecommerce.jpg',
        ],
        [
            'key' => 'healthcare',
            'label' => 'Healthcare',
            'title' => 'Clinics, Scheduling & Patient Portals',
            'summary' => 'Build calm, accessible patient experiences that simplify appointment booking, intake forms, and practitioner workflows.',
            'points' => ['Frictionless appointment booking', 'Encrypted records & strict RBAC', 'Automated reminders & follow-up logs'],
            'href' => '/industries/healthcare',
            'img' => '/images/industries/healthcare.jpg',
        ],
        [
            'key' => 'finance',
            'label' => 'Finance & FinTech',
            'title' => 'Client Portals & Audit-Ready Systems',
            'summary' => 'Deliver institutional clarity through high-legibility financial views, granular audit logs, and rock-solid API integrations.',
            'points' => ['Audit-ready action & role trails', 'High-precision reporting views', 'Hardened session & CSRF security'],
            'href' => '/industries/finance',
            'img' => '/images/industries/fintech.jpg',
        ],
        [
            'key' => 'real-estate',
            'label' => 'Real Estate',
            'title' => 'Property Portals & CRM Lead Engines',
            'summary' => 'Showcase listings with instant filter response and route qualified buyer enquiries directly into your sales pipeline.',
            'points' => ['Instant search & map filtering', 'Direct CRM enquiry synchronization', 'High-res media galleries tuned for speed'],
            'href' => '/industries/real-estate',
            'img' => '/images/industries/realestate.jpg',
        ],
        [
            'key' => 'education',
            'label' => 'Education & Learning',
            'title' => 'Cohort Hubs & Booking Platforms',
            'summary' => 'Create intuitive student portals, course enrollment flows, and structured content libraries designed for retention.',
            'points' => ['Clean student & instructor dashboards', 'Automated enrollment & access control', 'Fast searchable knowledge bases'],
            'href' => '/industries/education',
            'img' => '/images/industries/education.jpg',
        ],
    ];
@endphp

<section id="industries" class="bg-white py-14 md:py-18 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-8">
        <div data-reveal="up" class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div class="max-w-xl space-y-2">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A]">
                    Industries We Build For
                </h2>
                <p class="text-[#475569] text-base leading-relaxed">
                    Domain-tailored web platforms and operational tools across six core verticals.
                </p>
            </div>

            <div role="tablist" aria-label="Industries" class="flex flex-wrap gap-2">
                @foreach($industryTabs as $idx => $tab)
                    <button
                        type="button"
                        role="tab"
                        data-industry-tab="{{ $tab['key'] }}"
                        data-active="{{ $idx === 0 ? 'true' : 'false' }}"
                        aria-selected="{{ $idx === 0 ? 'true' : 'false' }}"
                        class="industry-tab-btn px-3.5 py-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-slate-300 font-mono text-xs text-slate-700 transition-colors cursor-pointer"
                    >
                        {{ $tab['label'] }}
                    </button>
                @endforeach
            </div>
        </div>

        <div data-reveal="up" class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-8">
            @foreach($industryTabs as $idx => $tab)
                <div data-industry-panel="{{ $tab['key'] }}" class="{{ $idx === 0 ? '' : 'hidden' }} grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div class="lg:col-span-6">
                        <div class="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm">
                            <img src="{{ $tab['img'] }}" alt="{{ $tab['title'] }}" class="w-full h-full object-cover" loading="lazy" />
                        </div>
                    </div>

                    <div class="lg:col-span-6 space-y-5">
                        <span class="font-mono text-xs font-semibold text-[#2563EB] uppercase tracking-wider block">{{ $tab['label'] }}</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#0F172A]">
                            {{ $tab['title'] }}
                        </h3>
                        <p class="text-[#475569] text-sm sm:text-base leading-relaxed">
                            {{ $tab['summary'] }}
                        </p>
                        <ul class="space-y-2.5 text-sm text-[#0F172A]">
                            @foreach($tab['points'] as $point)
                                <li class="flex items-center gap-2.5">
                                    <span class="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0"></span>
                                    <span>{{ $point }}</span>
                                </li>
                            @endforeach
                        </ul>
                        <div class="pt-2">
                            <a href="{{ $tab['href'] }}" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-semibold text-[#0F172A] transition-colors">
                                <span>Explore {{ $tab['label'] }} Solutions</span>
                                <span>&rarr;</span>
                            </a>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- 6. SINGLE DARK ANCHOR BAND: ENGINEERING ARCHITECTURE & STACK (#0F172A) -->
<section id="technologies" class="bg-[#0F172A] text-white py-14 md:py-20 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-8">
            <div class="max-w-2xl space-y-3">
                <span class="font-mono text-xs text-[#60A5FA] uppercase tracking-widest block">Engineering Foundation</span>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-white">
                    Modern Technologies Behind Every Build
                </h2>
            </div>
            <p class="text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
                Battle-tested frameworks, indexed databases, and hardened deployments built for speed and clean handover.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-8">
            <div data-reveal-item class="pt-6 sm:pt-0 sm:border-r sm:border-slate-800 sm:pr-6 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Frontend &amp; UI</h3>
                <p class="text-sm text-slate-400 leading-relaxed">
                    Responsive layouts and clean interactive systems tuned for Core Web Vitals.
                </p>
                <ul class="space-y-1.5 font-mono text-xs text-slate-200 pt-1">
                    <li>&mdash; React &amp; Next.js</li>
                    <li>&mdash; Tailwind CSS v4</li>
                    <li>&mdash; TypeScript &amp; Alpine</li>
                    <li>&mdash; Vite &amp; GSAP Motion</li>
                </ul>
            </div>

            <div data-reveal-item class="pt-6 sm:pt-0 lg:border-r lg:border-slate-800 sm:pr-6 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Backend &amp; APIs</h3>
                <p class="text-sm text-slate-400 leading-relaxed">
                    Modular server routes, queued workers, and clean REST contracts.
                </p>
                <ul class="space-y-1.5 font-mono text-xs text-slate-200 pt-1">
                    <li>&mdash; Laravel 10 / 11</li>
                    <li>&mdash; PHP 8.2+</li>
                    <li>&mdash; Node.js &amp; FastAPI</li>
                    <li>&mdash; Webhook &amp; CRM Sync</li>
                </ul>
            </div>

            <div data-reveal-item class="pt-6 sm:pt-0 sm:border-r sm:border-slate-800 sm:pr-6 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Data &amp; Commerce</h3>
                <p class="text-sm text-slate-400 leading-relaxed">
                    Relational storage, low-latency caching, and integrated checkout flows.
                </p>
                <ul class="space-y-1.5 font-mono text-xs text-slate-200 pt-1">
                    <li>&mdash; MySQL 8 &amp; PostgreSQL</li>
                    <li>&mdash; Redis Caching</li>
                    <li>&mdash; Stripe &amp; Razorpay</li>
                    <li>&mdash; Headless Storefronts</li>
                </ul>
            </div>

            <div data-reveal-item class="pt-6 sm:pt-0 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Cloud &amp; Security</h3>
                <p class="text-sm text-slate-400 leading-relaxed">
                    Role-based access boundaries, edge caching, and zero-downtime releases.
                </p>
                <ul class="space-y-1.5 font-mono text-xs text-slate-200 pt-1">
                    <li>&mdash; AWS &amp; Cloudflare CDN</li>
                    <li>&mdash; Docker &amp; GitHub CI/CD</li>
                    <li>&mdash; RBAC &amp; Rate Limiting</li>
                    <li>&mdash; Automated Backups</li>
                </ul>
            </div>
        </div>
    </div>
</section>

<!-- 7. HOW WE SHIP (Soft Ice-Blue Wash + Open Numbered Delivery Phases) -->
<section id="process" class="bg-[#F3F7FF] border-b border-slate-200 py-14 md:py-18 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
        <div data-reveal="up" class="max-w-2xl space-y-2 text-left">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A]">
                How We Ship
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Predictable milestone delivery from kickoff to launch, with clean documentation and 100% repository ownership.
            </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div data-reveal="media" class="lg:col-span-5 relative pb-10 sm:pb-14">
                <div class="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100 aspect-[4/3]">
                    <img src="/images/office_meeting_bg.jpg" alt="Info IGA Architecture Strategy Session" class="w-full h-full object-cover" loading="lazy" />
                </div>
                <div data-parallax-col class="w-2/3 rounded-2xl overflow-hidden border-4 border-white shadow-xl shadow-slate-900/15 bg-slate-900 aspect-[16/10] ml-auto -mt-16 mr-3 relative z-10">
                    <img src="/images/process-deploy.jpg" alt="Engineering Code & Live Build Workstation" class="w-full h-full object-cover" loading="lazy" />
                </div>
            </div>

            <div data-reveal="stagger" class="lg:col-span-7 divide-y divide-slate-200/90 border-y border-slate-200/90">
                <div data-reveal-item class="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <span class="sm:col-span-3 font-mono text-xs font-semibold text-[#2563EB] uppercase tracking-wider">Phase 01</span>
                    <div class="sm:col-span-9 space-y-1">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">Discovery &amp; Architecture</h3>
                        <p class="text-sm text-[#475569] leading-relaxed">Align on business goals, user journeys, database schema, and a fixed-scope milestone plan.</p>
                    </div>
                </div>

                <div data-reveal-item class="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <span class="sm:col-span-3 font-mono text-xs font-semibold text-[#2563EB] uppercase tracking-wider">Phase 02</span>
                    <div class="sm:col-span-9 space-y-1">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">UI/UX &amp; Prototyping</h3>
                        <p class="text-sm text-[#475569] leading-relaxed">Design responsive layouts, cohesive component systems, and clean interactive flows before heavy coding.</p>
                    </div>
                </div>

                <div data-reveal-item class="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <span class="sm:col-span-3 font-mono text-xs font-semibold text-[#2563EB] uppercase tracking-wider">Phase 03</span>
                    <div class="sm:col-span-9 space-y-1">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">Full-Stack Engineering</h3>
                        <p class="text-sm text-[#475569] leading-relaxed">Build clean Laravel routes, indexed queries, RBAC security, and payment or CRM integrations.</p>
                    </div>
                </div>

                <div data-reveal-item class="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <span class="sm:col-span-3 font-mono text-xs font-semibold text-[#2563EB] uppercase tracking-wider">Phase 04</span>
                    <div class="sm:col-span-9 space-y-1">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">QA, Launch &amp; 30-Day Warranty</h3>
                        <p class="text-sm text-[#475569] leading-relaxed">Automated end-to-end checks, speed verification, zero-downtime deployment, and full Git handoff.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 8. TESTIMONIALS (Pure White Canvas — 7/5 Featured Spotlight + Stacked Quotes) -->
<section id="testimonials" class="bg-white py-14 md:py-18 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
        <div data-reveal="up" class="max-w-2xl space-y-2 text-left">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A]">
                Trusted by Teams Who Ship Fast
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Measurable outcomes from founders and engineering leads we have partnered with.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <!-- Spotlight Quote -->
            <div data-reveal-item class="lg:col-span-7 rounded-2xl bg-[#F4F5F7] border border-slate-200 p-8 sm:p-10 flex flex-col justify-between space-y-8">
                <div class="space-y-4">
                    <span class="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 font-mono text-xs font-semibold text-[#2563EB]">3.2x Lead Volume</span>
                    <blockquote class="font-[family-name:var(--font-display)] font-semibold text-xl sm:text-2xl text-[#0F172A] leading-snug tracking-[-0.015em]">
                        &ldquo;Info IGA rebuilt our marketing site and enquiry pipeline in under three weeks. Load times dropped below 400ms and inbound demo requests tripled without touching our ad spend.&rdquo;
                    </blockquote>
                </div>
                <div class="pt-5 border-t border-slate-200 flex items-center gap-3.5">
                    <span class="w-11 h-11 rounded-full bg-[#0F172A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">MV</span>
                    <div>
                        <div class="text-sm font-bold text-[#0F172A]">Marcus Vance</div>
                        <div class="font-mono text-xs text-slate-500">Founder, PulseFin</div>
                    </div>
                </div>
            </div>

            <!-- Two Stacked Companion Quotes -->
            <div class="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200 flex flex-col justify-between">
                <div data-reveal-item class="py-6 space-y-4">
                    <span class="inline-block font-mono text-xs font-semibold text-[#2563EB]">4.8% Checkout Rate</span>
                    <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
                        &ldquo;Replacing our sluggish multi-step checkout with a fast, single-page flow lifted mobile completions immediately. Clean code handoff and rock-solid uptime during peak traffic.&rdquo;
                    </p>
                    <div class="flex items-center gap-3 pt-1">
                        <span class="w-9 h-9 rounded-full bg-[#2563EB] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">ER</span>
                        <div>
                            <div class="text-sm font-bold text-[#0F172A]">Elena Rostova</div>
                            <div class="font-mono text-xs text-slate-500">Head of Growth, Veloce Commerce</div>
                        </div>
                    </div>
                </div>

                <div data-reveal-item class="py-6 space-y-4">
                    <span class="inline-block font-mono text-xs font-semibold text-[#2563EB]">-64% Manual Ops</span>
                    <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
                        &ldquo;Their team delivered clean Laravel APIs, full Git repository ownership, and an operations console our non-technical staff genuinely enjoys using every day.&rdquo;
                    </p>
                    <div class="flex items-center gap-3 pt-1">
                        <span class="w-9 h-9 rounded-full bg-[#0F172A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">PN</span>
                        <div>
                            <div class="text-sm font-bold text-[#0F172A]">Priya Nair</div>
                            <div class="font-mono text-xs text-slate-500">VP of Operations, Kestrel Logistics</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 9. FAQ (Cool Stone Canvas — 5/7 Sticky Split Layout) -->
<section id="faq" class="bg-[#F4F5F7] border-y border-slate-200 py-14 md:py-18 px-4 md:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div data-reveal="up" class="lg:col-span-5 lg:sticky lg:top-24 space-y-4 text-left">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A]">
                Frequently Asked Questions
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Straightforward answers on delivery timelines, code ownership, security, and ongoing support.
            </p>
            <div class="pt-2">
                <a href="#quick-enquiry" class="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#2563EB] hover:underline">
                    <span>Have a specific question? Ask our engineers</span>
                    <span>&rarr;</span>
                </a>
            </div>
        </div>

        <div class="lg:col-span-7 rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 overflow-hidden">
            <div data-faq-item class="faq-item">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors">
                    <span class="font-semibold text-base text-[#0F172A]">How long does a typical project take?</span>
                    <span data-faq-icon class="font-mono text-xl text-[#2563EB] transition-transform duration-200 shrink-0">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 sm:px-7 pb-6 text-sm sm:text-base text-[#475569] leading-relaxed">
                    Marketing and interactive showcase sites typically launch in 2 to 4 weeks. Custom e-commerce storefronts and web applications take 4 to 8 weeks depending on integrations.
                </div>
            </div>

            <div data-faq-item class="faq-item">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors">
                    <span class="font-semibold text-base text-[#0F172A]">Do we own 100% of the code and hosting?</span>
                    <span data-faq-icon class="font-mono text-xl text-[#2563EB] transition-transform duration-200 shrink-0">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 sm:px-7 pb-6 text-sm sm:text-base text-[#475569] leading-relaxed">
                    Yes. You receive full ownership of the Git repository, database schema, and deployment pipeline with zero vendor lock-in.
                </div>
            </div>

            <div data-faq-item class="faq-item">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors">
                    <span class="font-semibold text-base text-[#0F172A]">Can you migrate or speed up our existing website?</span>
                    <span data-faq-icon class="font-mono text-xl text-[#2563EB] transition-transform duration-200 shrink-0">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 sm:px-7 pb-6 text-sm sm:text-base text-[#475569] leading-relaxed">
                    Yes. We regularly audit slow sites, eliminate render-blocking scripts, add query caching, and rebuild front-ends for sub-second loads while preserving SEO rankings.
                </div>
            </div>

            <div data-faq-item class="faq-item">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors">
                    <span class="font-semibold text-base text-[#0F172A]">How do you handle security, roles, and admin permissions?</span>
                    <span data-faq-icon class="font-mono text-xl text-[#2563EB] transition-transform duration-200 shrink-0">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 sm:px-7 pb-6 text-sm sm:text-base text-[#475569] leading-relaxed">
                    Every custom backend ships with role-based access control, CSRF protection, rate limiting, encrypted sessions, and clean permission boundaries tailored to your team.
                </div>
            </div>

            <div data-faq-item class="faq-item">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors">
                    <span class="font-semibold text-base text-[#0F172A]">How do pricing and milestone payments work?</span>
                    <span data-faq-icon class="font-mono text-xl text-[#2563EB] transition-transform duration-200 shrink-0">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 sm:px-7 pb-6 text-sm sm:text-base text-[#475569] leading-relaxed">
                    We work on fixed-scope milestones with clear deliverables&mdash;split across kickoff, staging review, and production launch so there are never surprise hourly bills.
                </div>
            </div>

            <div data-faq-item class="faq-item">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors">
                    <span class="font-semibold text-base text-[#0F172A]">What ongoing support is included after launch?</span>
                    <span data-faq-icon class="font-mono text-xl text-[#2563EB] transition-transform duration-200 shrink-0">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 sm:px-7 pb-6 text-sm sm:text-base text-[#475569] leading-relaxed">
                    Every launch includes a 30-day stabilization warranty, plus optional monthly care retainers for feature iterations, security patches, and performance monitoring.
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 10. QUICK ENQUIRY (White Canvas into Deep Navy Footer) -->
<section id="quick-enquiry" class="bg-white py-14 md:py-18 px-4 md:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div data-reveal="up" class="lg:col-span-6 space-y-5 text-center lg:text-left">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A] leading-tight">
                Ready to ship a faster, higher-converting website?
            </h2>
            <p class="text-[#475569] text-base max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Tell us what you are building. Our engineering team will reply within 24 hours with a clear architecture plan and quote.
            </p>
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-2 text-xs font-mono text-slate-600">
                <a href="mailto:{{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}" class="text-[#2563EB] hover:underline">
                    {{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}
                </a>
                <span class="text-slate-300">&bull;</span>
                <span>{{ \App\Models\Setting::getValue('contact_phone', '+1 (555) 019-2834') }}</span>
            </div>
        </div>

        <div data-reveal="up" class="lg:col-span-6">
            <div class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 space-y-5">
                @if(session('success'))
                    <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700">
                        {{ session('success') }}
                    </div>
                @endif

                <form action="{{ route('enquiry.store') }}" method="POST" class="space-y-4">
                    @csrf
                    <input type="hidden" name="source" value="homepage_quick_form">

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="name" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Your Name *</label>
                            <input type="text" id="name" name="name" required placeholder="Alex Rivera" class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="email" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Email Address *</label>
                            <input type="email" id="email" name="email" required placeholder="alex@company.com" class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="phone" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Phone *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="service_select" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Service Needed</label>
                            <select id="service_select" name="service" class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB] transition-colors">
                                <option value="Website Development">Website Development</option>
                                <option value="E-Commerce Website Development">E-Commerce Website Development</option>
                                <option value="Website Maintenance">Website Maintenance &amp; Care</option>
                                <option value="Custom Software / Web App">Custom Software / Web App</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <label for="message" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Project Brief *</label>
                        <textarea id="message" name="message" rows="3" required placeholder="Tell us about your project goals, target launch, and key features..." class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors"></textarea>
                    </div>

                    <button type="submit" class="w-full py-3.5 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs tracking-wider uppercase shadow-sm transition-all cursor-pointer">
                        Send Enquiry &rarr;
                    </button>
                </form>
            </div>
        </div>
    </div>
</section>

<!-- Light-Mode Project Detail Modal -->
<div id="project-expand-modal" data-lenis-prevent class="hidden fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="project-modal-title">
    <div id="project-modal-backdrop" class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>

    <div id="project-modal-card" class="relative z-10 w-full max-w-3xl rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div class="relative aspect-video w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
            <img id="project-modal-image" src="/images/projects/project-fintech.jpg" alt="" class="w-full h-full object-cover" />
            <div class="absolute top-4 left-4 flex items-center gap-2">
                <span id="project-modal-index" class="px-2.5 py-1 rounded-full border border-slate-200 bg-white/95 font-mono text-[11px] font-semibold text-[#2563EB]">01 / 04</span>
                <span id="project-modal-metric" class="px-3 py-1 rounded-full border border-slate-200 bg-white/95 font-mono text-[11px] font-semibold text-emerald-700">+310% Engagement</span>
            </div>
            <button type="button" id="project-modal-close" aria-label="Close project preview"
                class="absolute top-4 right-4 w-10 h-10 rounded-full border border-slate-200 bg-white/95 hover:bg-slate-100 text-[#0F172A] flex items-center justify-center text-lg cursor-pointer shadow-sm">
                &times;
            </button>
        </div>

        <div class="p-6 sm:p-8 space-y-5">
            <div class="space-y-1">
                <div id="project-modal-tags" class="font-mono text-[11px] text-slate-500 uppercase tracking-[0.14em]"></div>
                <h3 id="project-modal-title" class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-[#0F172A]"></h3>
            </div>
            <p id="project-modal-summary" class="text-sm sm:text-base text-[#475569] leading-relaxed"></p>
            <div id="project-modal-highlights" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
            <div class="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-2">
                    <button type="button" id="project-modal-prev" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-mono text-[#0F172A] cursor-pointer">&larr; Prev</button>
                    <button type="button" id="project-modal-next" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-mono text-[#0F172A] cursor-pointer">Next &rarr;</button>
                </div>
                <a href="/case-studies" class="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-all">
                    Full Case Study &rarr;
                </a>
            </div>
        </div>
    </div>
</div>
@endsection
