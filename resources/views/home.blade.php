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

<!-- 1. CENTERED HERO SECTION (Masked Blueprint Grid + Cobalt Halo + Kinetic Typing Ending) -->
<section id="hero-section" class="relative bg-white overflow-hidden pt-16 pb-16 md:pt-24 md:pb-22 px-4 md:px-8">
    <!-- Subtle Masked Engineering Grid & Soft Cobalt Halo -->
    <div aria-hidden="true" class="hero-blueprint-grid absolute inset-0 pointer-events-none"></div>
    <div aria-hidden="true" class="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full bg-[#DBEAFE]/65 blur-[110px] pointer-events-none"></div>

    <div class="relative z-10 max-w-4xl mx-auto text-center space-y-6">
        <div data-reveal="hero" class="spring-chip inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-blue-200/90 text-[#2563EB] font-mono text-[11px] font-semibold tracking-wide uppercase shadow-sm shadow-blue-900/5">
            <span class="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse"></span>
            <span>Full-Stack Web &amp; Product Engineering</span>
        </div>

        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.08] tracking-[-0.035em] text-[#0F172A]">
            Websites and web apps built to <span class="text-[#2563EB] inline-flex items-baseline whitespace-nowrap"><span id="hero-typed-word">convert</span>.<span class="hero-caret" aria-hidden="true"></span></span>
        </h1>

        <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            We design and engineer fast websites, custom SaaS dashboards, and conversion-focused e-commerce platforms for high-growth teams.
        </p>

        <div data-reveal="hero" class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 max-w-xs sm:max-w-none mx-auto">
            <a href="/contact" class="btn-slide px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm shadow-blue-600/25 transition-colors text-center">
                <span class="btn-slide-track">
                    <span class="btn-slide-primary">Start a Project &rarr;</span>
                    <span class="btn-slide-clone" aria-hidden="true">Start a Project &rarr;</span>
                </span>
            </a>
            <a href="#work" class="btn-slide px-7 py-3.5 rounded-xl bg-white/95 hover:bg-slate-50 border border-slate-300 text-[#0F172A] text-sm font-semibold transition-colors text-center">
                <span class="btn-slide-track">
                    <span class="btn-slide-primary">Explore Case Studies</span>
                    <span class="btn-slide-clone" aria-hidden="true">Explore Case Studies</span>
                </span>
            </a>
        </div>

        <!-- Clean Trust & Delivery Strip -->
        <div data-reveal="hero" class="pt-8 mt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-mono text-slate-500">
            <span class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>Sub-400ms Load Targets</span>
            <span class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>100% Code Ownership</span>
            <span class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>Laravel &bull; Modern JS &bull; Cloud</span>
            <span class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>24h Scope Response</span>
        </div>
    </div>
</section>

<!-- 2. SECTION 2: CONTINUOUS MULTI-NICHE UI/UX SHOWREEL VIDEO -->
<section id="showreel" class="bg-[#F8FAFC] border-y border-slate-200 py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Product Showreel</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-[#0F172A]">
                Tailored Web &amp; Mobile Interfaces Across Industries
            </h2>
            <p class="text-[#475569] text-sm sm:text-base leading-relaxed">
                A continuous montage of multi-device UI prototypes across Medical, Food &amp; Delivery, Wellness, Tech / SaaS, and E-Commerce.
            </p>
        </div>

        <!-- Continuous Baunfire-Style Interactive Reel Frame (Click to Expand Fullscreen) -->
        <div class="max-w-6xl mx-auto">
            <div id="showreel-frame" role="button" tabindex="0" aria-label="Expand full showreel" class="group relative aspect-video w-full rounded-xl border border-slate-200 bg-[#050814] shadow-2xl shadow-slate-900/15 overflow-hidden cursor-pointer sm:cursor-none will-change-transform">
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

                <!-- Magnetic Cursor-Following Bubble (Desktop, pointer: fine) -->
                <div
                    id="showreel-cursor"
                    aria-hidden="true"
                    class="hidden sm:flex pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] text-white font-mono text-[11px] font-bold tracking-wider uppercase shadow-xl shadow-blue-900/40 opacity-0 scale-75 transition-[opacity,transform] duration-150"
                >
                    <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    <span>Watch Reel</span>
                </div>

                <!-- Minimal Mobile Expand Cue (Hidden on Desktop where Magnetic Cursor Works) -->
                <div class="sm:hidden absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F172A]/80 backdrop-blur-md border border-white/15 text-white font-mono text-[10px] font-semibold tracking-wider uppercase pointer-events-none">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse"></span>
                    <span>Tap to Expand</span>
                </div>
            </div>
        </div>

        <!-- Fullscreen Interactive Showreel Lightbox Modal -->
        <dialog id="showreel-dialog" class="backdrop:bg-[#050814]/90 backdrop:backdrop-blur-md bg-transparent p-0 m-auto max-w-6xl w-[94vw] rounded-2xl overflow-visible open:flex flex-col gap-3">
            <div class="flex items-center justify-between px-1 text-white">
                <div class="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-slate-300">
                    <span class="w-2 h-2 rounded-full bg-[#2563EB]"></span>
                    <span>Info IGA — Showreel</span>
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

<!-- 3. SPECIALIZED DIGITAL SERVICES (Baunfire-Style 50/50 Interactive Split Showcase) -->
<section id="services" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Capabilities</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Specialized Digital <span class="font-serif italic font-normal text-[#2563EB]">Capabilities</span>
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                End-to-end engineering, storefront builds, and managed care retainers built for measurable business growth.
            </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <!-- Left Interactive Service Accordion List -->
            <div class="lg:col-span-6 divide-y divide-slate-200 border-y border-slate-200">
                <!-- Service 01 -->
                <div data-service-item="0" data-active="true" class="service-split-item border-l-2 border-[#2563EB] bg-[#F8FAFC]/80 p-6 sm:p-7 transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex items-center gap-3.5">
                            <span class="font-mono text-xs font-bold text-[#2563EB]">01</span>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-[#0F172A]">Website Development</h3>
                        </div>
                        <span class="font-mono text-xs text-[#2563EB] transition-transform" data-service-indicator>&minus;</span>
                    </div>
                    <div data-service-body class="pt-4 space-y-4">
                        <p class="text-sm text-[#475569] leading-relaxed">
                            Custom high-speed websites built with Laravel, Tailwind v4, and structured SEO architecture that convert organic and paid traffic into qualified leads.
                        </p>
                        <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-600">
                            <span class="spring-chip px-2.5 py-1 rounded-lg bg-white border border-slate-200">Sub-400ms Paint</span>
                            <span class="spring-chip px-2.5 py-1 rounded-lg bg-white border border-slate-200">Technical SEO</span>
                            <span class="spring-chip px-2.5 py-1 rounded-lg bg-white border border-slate-200">Responsive Motion</span>
                        </div>
                        <div class="flex items-center justify-between pt-2">
                            <a href="/services/website-development" class="text-xs font-mono font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                            <button type="button" onclick="selectService('Website Development')" class="text-xs font-mono text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                        </div>
                    </div>
                </div>

                <!-- Service 02 -->
                <div data-service-item="1" data-active="false" class="service-split-item border-l-2 border-transparent hover:bg-slate-50/70 p-6 sm:p-7 transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex items-center gap-3.5">
                            <span class="font-mono text-xs font-bold text-slate-400">02</span>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-[#0F172A]">E-Commerce Storefronts</h3>
                        </div>
                        <span class="font-mono text-xs text-slate-400 transition-transform" data-service-indicator>+</span>
                    </div>
                    <div data-service-body class="hidden pt-4 space-y-4">
                        <p class="text-sm text-[#475569] leading-relaxed">
                            Conversion-tuned online stores featuring single-page checkouts, Stripe/Razorpay gateways, variant swatches, and real-time SKU inventory management.
                        </p>
                        <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-600">
                            <span class="spring-chip px-2.5 py-1 rounded-lg bg-white border border-slate-200">1-Page Checkout</span>
                            <span class="spring-chip px-2.5 py-1 rounded-lg bg-white border border-slate-200">Inventory Sync</span>
                            <span class="spring-chip px-2.5 py-1 rounded-lg bg-white border border-slate-200">Multi-Currency</span>
                        </div>
                        <div class="flex items-center justify-between pt-2">
                            <a href="/services/ecommerce-development" class="text-xs font-mono font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                            <button type="button" onclick="selectService('E-Commerce Website Development')" class="text-xs font-mono text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                        </div>
                    </div>
                </div>

                <!-- Service 03 -->
                <div data-service-item="2" data-active="false" class="service-split-item border-l-2 border-transparent hover:bg-slate-50/70 p-6 sm:p-7 transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex items-center gap-3.5">
                            <span class="font-mono text-xs font-bold text-slate-400">03</span>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-[#0F172A]">MVP, AI &amp; Care Plans</h3>
                        </div>
                        <span class="font-mono text-xs text-slate-400 transition-transform" data-service-indicator>+</span>
                    </div>
                    <div data-service-body class="hidden pt-4 space-y-4">
                        <p class="text-sm text-[#475569] leading-relaxed">
                            Custom SaaS MVPs, role-gated admin consoles, AI workflow automation, automated backups, security patches, and ongoing performance optimization.
                        </p>
                        <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-600">
                            <span class="spring-chip px-2.5 py-1 rounded-lg bg-white border border-slate-200">RBAC Portals</span>
                            <span class="spring-chip px-2.5 py-1 rounded-lg bg-white border border-slate-200">AI Pipelines</span>
                            <span class="spring-chip px-2.5 py-1 rounded-lg bg-white border border-slate-200">99.9% Uptime SLA</span>
                        </div>
                        <div class="flex items-center justify-between pt-2">
                            <a href="/services/mvp-ai-development" class="text-xs font-mono font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                            <button type="button" onclick="selectService('Website Maintenance')" class="text-xs font-mono text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Cross-Fading Still Preview Stage -->
            <div data-reveal="media" class="lg:col-span-6">
                <div class="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xl shadow-slate-900/10">
                    <img data-service-media="0" src="/images/editorial/service-web.jpg" alt="Custom Web Interface Preview" class="absolute inset-0 w-full h-full object-cover opacity-100 scale-100 transition-all duration-500" />
                    <img data-service-media="1" src="/images/editorial/service-ecom.jpg" alt="E-Commerce Storefront Preview" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />
                    <img data-service-media="2" src="/images/editorial/service-saas.jpg" alt="SaaS Dashboard & AI Preview" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />

                    <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg">
                        <div>
                            <div class="font-mono text-[10px] text-[#2563EB] font-semibold uppercase tracking-wider" id="service-media-kicker">01 &bull; WEB ENGINEERING</div>
                            <div class="text-xs sm:text-sm font-semibold text-[#0F172A]" id="service-media-caption">Design Systems, Fast Rendering &amp; Technical SEO</div>
                        </div>
                        <span class="spring-chip shrink-0 px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-blue-200 font-mono text-[10px] font-semibold text-[#2563EB]">Production Ready</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 4. FEATURED WORK / CASE STUDIES (Baunfire-Style Infused Dark Color Change on Scroll) -->
<section id="work" class="relative bg-[#F4F5F7] border-y border-slate-200 py-16 md:py-24 px-4 md:px-8 overflow-hidden">
    <div aria-hidden="true" class="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-blue-600/15 blur-[120px] opacity-0 transition-opacity duration-700" id="work-infused-glow"></div>
    <div class="relative z-10 max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="work-kicker font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Portfolio</span>
            <h2 class="work-heading font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Featured Work Built to <span class="font-serif italic font-normal text-[#2563EB] work-kicker">Perform</span>
            </h2>
            <p class="work-sub text-[#475569] text-base leading-relaxed">
                Click any project below to inspect the architecture, performance gains, and deliverables.
            </p>
        </div>

        <div class="space-y-8">
            <!-- Row 1: 7 + 5 Asymmetric Pair -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <button type="button" data-orbit-card="0" data-reveal="media" class="lg:col-span-7 work-card project-card group clean-card rounded-2xl p-4 text-left cursor-pointer space-y-4">
                    <div class="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200/80 bg-slate-900">
                        <img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics Dashboard" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <span class="work-metric-badge spring-chip absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">+310% Engagement</span>
                    </div>
                    <div class="flex items-center justify-between px-1">
                        <div>
                            <div class="work-card-tags font-mono text-[10px] text-slate-500 uppercase tracking-wider">Web &bull; Data Viz &bull; Laravel</div>
                            <h3 class="work-card-title font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-[#0F172A] mt-0.5">PulseFin Analytics</h3>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>

                <button type="button" data-orbit-card="1" data-parallax-col data-reveal="media" class="lg:col-span-5 work-card project-card group clean-card rounded-2xl p-4 text-left cursor-pointer space-y-4 lg:mt-8">
                    <div class="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200/80 bg-slate-900">
                        <img src="/images/projects/project-cloud.jpg" alt="Aether Cloud Console" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <span class="work-metric-badge spring-chip absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">350ms Load Time</span>
                    </div>
                    <div class="flex items-center justify-between px-1">
                        <div>
                            <div class="work-card-tags font-mono text-[10px] text-slate-500 uppercase tracking-wider">Systems &bull; UI/UX &bull; API</div>
                            <h3 class="work-card-title font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] mt-0.5">Aether Cloud Console</h3>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>
            </div>

            <!-- Row 2: 5 + 7 Reversed Asymmetric Pair -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <button type="button" data-orbit-card="2" data-reveal="media" class="lg:col-span-5 work-card project-card group clean-card rounded-2xl p-4 text-left cursor-pointer space-y-4">
                    <div class="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200/80 bg-slate-900">
                        <img src="/images/projects/project-commerce.jpg" alt="Veloce Commerce Storefront" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <span class="work-metric-badge spring-chip absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">4.8% Checkout Rate</span>
                    </div>
                    <div class="flex items-center justify-between px-1">
                        <div>
                            <div class="work-card-tags font-mono text-[10px] text-slate-500 uppercase tracking-wider">E-Commerce &bull; Checkout &bull; SEO</div>
                            <h3 class="work-card-title font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] mt-0.5">Veloce Commerce</h3>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>

                <button type="button" data-orbit-card="3" data-parallax-col data-reveal="media" class="lg:col-span-7 work-card project-card group clean-card rounded-2xl p-4 text-left cursor-pointer space-y-4">
                    <div class="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200/80 bg-slate-900">
                        <img src="/images/projects/project-ai-ops.jpg" alt="Nexus AI Ops Workflow" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <span class="work-metric-badge spring-chip absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">-64% Manual Ops</span>
                    </div>
                    <div class="flex items-center justify-between px-1">
                        <div>
                            <div class="work-card-tags font-mono text-[10px] text-slate-500 uppercase tracking-wider">Automation &bull; Pipeline &bull; Full-Stack</div>
                            <h3 class="work-card-title font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-[#0F172A] mt-0.5">Nexus AI Ops</h3>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>
            </div>
        </div>
    </div>
</section>

<!-- 5. CUSTOM ADMIN SYSTEMS SHOWCASE (Centered Heading, White Canvas) -->
<section id="admin-showcase" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Back-Office Engineering</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Custom Admin Systems Built for Operators
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Beyond public storefronts, we engineer tailored back-office dashboards for live revenue telemetry, SKU inventory control, and customer lifecycle management.
            </p>
        </div>

        <div data-reveal="up" class="rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 overflow-hidden">
            <!-- Window Header & Interactive Module Tabs -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-200 bg-[#F8FAFC]">
                <div class="flex items-center gap-3">
                    <div class="flex items-center gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                    </div>
                    <span class="font-mono text-[11px] text-slate-500 tracking-wider uppercase">Info IGA &middot; Operations Suite</span>
                </div>

                <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" data-admin-tab="overview" data-active="true"
                        class="admin-tab-btn px-3.5 py-1.5 rounded-xl border border-[#2563EB] bg-[#2563EB] text-white font-mono text-[11px] transition-all cursor-pointer">
                        01 &middot; Store Overview
                    </button>
                    <button type="button" data-admin-tab="catalog" data-active="false"
                        class="admin-tab-btn px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-600 hover:text-[#0F172A] font-mono text-[11px] transition-all cursor-pointer">
                        02 &middot; Product Catalog
                    </button>
                    <button type="button" data-admin-tab="customers" data-active="false"
                        class="admin-tab-btn px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-600 hover:text-[#0F172A] font-mono text-[11px] transition-all cursor-pointer">
                        03 &middot; Customer Directory
                    </button>
                </div>
            </div>

            <!-- Scaled Desktop Viewport on Mobile so Whole Dashboard is Visible at Once -->
            <div id="admin-scale-viewport" class="relative w-full overflow-hidden bg-white">
                <div id="admin-scale-canvas" class="w-[820px] md:w-full origin-top-left">

                    <!-- Panel 1: Store Performance Overview -->
                    <div data-admin-panel="overview" class="p-6 sm:p-8 space-y-6">
                        <div class="flex items-center justify-between gap-4">
                            <div>
                                <div class="flex items-center gap-2.5">
                                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">Store Performance Overview</h3>
                                    <span class="shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-[10px] text-emerald-700">&bull; LIVE</span>
                                </div>
                                <p class="text-xs text-slate-500 mt-0.5">Monitor sales, fulfillment pipelines, inventory stock levels, and customer orders.</p>
                            </div>
                            <div class="flex items-center gap-2 font-mono text-[10px] shrink-0">
                                <span class="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-600">7 Days</span>
                                <span class="px-2.5 py-1 rounded-lg bg-[#2563EB] text-white">30 Days</span>
                                <span class="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700">Currency: INR (&#8377;)</span>
                            </div>
                        </div>

                        <!-- 4 KPI Telemetry Cards -->
                        <div class="grid grid-cols-4 gap-4">
                            <div class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                                <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <span>Total Store Revenue</span>
                                    <span class="w-6 h-6 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">$</span>
                                </div>
                                <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">&#8377;999.96</div>
                                <div class="font-mono text-[11px] text-emerald-600">+Active <span class="text-slate-500">lifetime captured</span></div>
                            </div>

                            <div class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                                <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <span>Period Sales (30d)</span>
                                    <span class="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">&#8599;</span>
                                </div>
                                <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-emerald-600">&#8377;0.00</div>
                                <div class="font-mono text-[11px] text-slate-500">0 orders in selected window</div>
                            </div>

                            <div class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                                <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <span>Total Orders</span>
                                    <span class="w-6 h-6 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">#</span>
                                </div>
                                <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">4</div>
                                <div class="font-mono text-[11px] text-[#2563EB]">0 <span class="text-slate-500">in pipeline</span></div>
                            </div>

                            <div class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                                <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <span>Average Order Value</span>
                                    <span class="w-6 h-6 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">&#10022;</span>
                                </div>
                                <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#2563EB]">&#8377;249.99</div>
                                <div class="font-mono text-[11px] text-slate-500">Avg customer spend</div>
                            </div>
                        </div>

                        <!-- Fulfillment Pipeline + Payment Channels -->
                        <div class="grid grid-cols-12 gap-4">
                            <div class="col-span-7 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                                <div class="flex items-center justify-between">
                                    <h4 class="font-[family-name:var(--font-display)] font-semibold text-sm text-[#0F172A]">Order Fulfillment Pipeline</h4>
                                    <span class="font-mono text-[11px] text-[#2563EB]">6 Stages Synced</span>
                                </div>
                                <div class="grid grid-cols-3 gap-3 font-mono">
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-slate-500 mt-0.5">UNPAID</div>
                                    </div>
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-[#2563EB] mt-0.5">PAID</div>
                                    </div>
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-slate-600 mt-0.5">PROCESSING</div>
                                    </div>
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-[#2563EB] mt-0.5">SHIPPED</div>
                                    </div>
                                    <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                                        <div class="text-base font-bold text-[#0F172A]">4</div>
                                        <div class="text-[10px] text-emerald-700 mt-0.5">DELIVERED</div>
                                    </div>
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-rose-600 mt-0.5">CANCELLED</div>
                                    </div>
                                </div>
                            </div>

                            <div class="col-span-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 flex flex-col justify-between space-y-4">
                                <div class="flex items-center justify-between">
                                    <h4 class="font-[family-name:var(--font-display)] font-semibold text-sm text-[#0F172A]">Payment Channels</h4>
                                    <span class="font-mono text-[11px] text-slate-500">By Share</span>
                                </div>
                                <div class="space-y-2.5 font-mono text-xs">
                                    <div class="flex items-center justify-between">
                                        <span class="text-slate-700">COD</span>
                                        <span class="text-[#2563EB] font-semibold">&#8377;999.96 (100%)</span>
                                    </div>
                                    <div class="h-2 rounded-full bg-slate-200 overflow-hidden">
                                        <div class="h-full w-full bg-[#2563EB] rounded-full"></div>
                                    </div>
                                    <p class="text-[11px] font-sans text-slate-500 pt-1">
                                        Supports Razorpay, Stripe, UPI, and Cash on Delivery telemetry out of the box.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Panel 2: Product & Inventory Catalog -->
                    <div data-admin-panel="catalog" class="hidden p-6 sm:p-8 space-y-5">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div class="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                                <span class="px-3 py-1 rounded-full bg-[#2563EB] text-white font-semibold">All Products 12</span>
                                <span class="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">&bull; Active Live</span>
                                <span class="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600">&bull; Drafts</span>
                                <span class="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500">Archived</span>
                            </div>
                            <span class="font-mono text-[11px] text-slate-500">SKU Search &bull; Bulk Status &bull; Multi-Currency</span>
                        </div>

                        <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                            <table class="w-full text-left border-collapse min-w-[640px]">
                                <thead>
                                    <tr class="border-b border-slate-200 bg-[#F8FAFC] font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                        <th class="py-3 px-4">Product Title &amp; SKU</th>
                                        <th class="py-3 px-4">Type</th>
                                        <th class="py-3 px-4">Pricing (INR)</th>
                                        <th class="py-3 px-4">Status</th>
                                        <th class="py-3 px-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100 text-xs">
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4">
                                            <div class="font-semibold text-[#0F172A]">High-Rise Pleated Tailored Black Pants</div>
                                            <div class="font-mono text-[10px] text-slate-500 mt-0.5">SKU: PRD-TY8WKEAQ &middot; <span class="text-[#2563EB]">Men's Collection</span></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]">SIMPLE</span></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;280.00</div><div class="text-[10px] text-slate-400 line-through">&#8377;240.00</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">Active</span></td>
                                        <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-500">Edit &middot; Clone</td>
                                    </tr>
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4">
                                            <div class="font-semibold text-[#0F172A]">Monogram Silk-Cotton Fitted Black Shirt</div>
                                            <div class="font-mono text-[10px] text-slate-500 mt-0.5">SKU: PRD-UEXIEFVJ &middot; <span class="text-[#2563EB]">Luxora Atelier</span></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]">SIMPLE</span></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;195.00</div><div class="text-[10px] text-slate-400 line-through">&#8377;160.00</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">Active</span></td>
                                        <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-500">Edit &middot; Clone</td>
                                    </tr>
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4">
                                            <div class="font-semibold text-[#0F172A]">Satin-Lapel Tailored Dinner Jacket</div>
                                            <div class="font-mono text-[10px] text-slate-500 mt-0.5">SKU: PRD-R6GGPZWI &middot; <span class="text-[#2563EB]">Men's Collection</span></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]">SIMPLE</span></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;750.00</div><div class="text-[10px] text-slate-400 line-through">&#8377;640.00</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">Active</span></td>
                                        <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-500">Edit &middot; Clone</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Panel 3: Customer Directory & Lifecycle -->
                    <div data-admin-panel="customers" class="hidden p-6 sm:p-8 space-y-5">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Customer Directory &amp; Access Control</h3>
                                <p class="text-xs text-slate-500 mt-0.5">Track lifetime spend, order history, and account status with instant profile drill-down.</p>
                            </div>
                            <span class="font-mono text-[11px] text-[#2563EB] font-semibold">RBAC + Audit Ready</span>
                        </div>

                        <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                            <table class="w-full text-left border-collapse min-w-[640px]">
                                <thead>
                                    <tr class="border-b border-slate-200 bg-[#F8FAFC] font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                        <th class="py-3 px-4">Customer Profile</th>
                                        <th class="py-3 px-4">Contact Information</th>
                                        <th class="py-3 px-4">Orders &amp; Spend</th>
                                        <th class="py-3 px-4">Account Status</th>
                                        <th class="py-3 px-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100 text-xs">
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4 flex items-center gap-3">
                                            <span class="w-8 h-8 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-semibold flex items-center justify-center shrink-0">E</span>
                                            <div><div class="font-semibold text-[#0F172A]">Emily Davis</div><div class="font-mono text-[10px] text-slate-500">ID: #4</div></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[11px] text-slate-700">emily.davis@example.com<div class="text-[10px] text-slate-400">+15550192837</div></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">&bull; ACTIVE ACCOUNT</span></td>
                                        <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-mono text-[10px]">View Profile</span></td>
                                    </tr>
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4 flex items-center gap-3">
                                            <span class="w-8 h-8 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-semibold flex items-center justify-center shrink-0">M</span>
                                            <div><div class="font-semibold text-[#0F172A]">Michael Brown</div><div class="font-mono text-[10px] text-slate-500">ID: #3</div></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[11px] text-slate-700">michael.b@example.com<div class="text-[10px] text-slate-400">+15550192836</div></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700">&bull; SUSPENDED</span></td>
                                        <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-mono text-[10px]">View Profile</span></td>
                                    </tr>
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4 flex items-center gap-3">
                                            <span class="w-8 h-8 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-semibold flex items-center justify-center shrink-0">S</span>
                                            <div><div class="font-semibold text-[#0F172A]">Sarah Jenkins</div><div class="font-mono text-[10px] text-slate-500">ID: #2</div></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[11px] text-slate-700">sarah.j@example.com<div class="text-[10px] text-slate-400">+15550192835</div></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">&bull; ACTIVE ACCOUNT</span></td>
                                        <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-mono text-[10px]">View Profile</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 6. INDUSTRIES WE SERVE (Left-to-Right Travelling Editorial Still Showcase) -->
<section id="industries" class="bg-[#F8FAFC] border-y border-slate-200 py-16 md:py-24 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 md:px-8 space-y-10">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Core Industry Expertise</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Industries We Build For
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Domain-tailored web platforms, customer portals, and commerce systems travelling across high-growth verticals.
            </p>
        </div>
    </div>

    <!-- Continuous Left-to-Right Travelling Stock & UI Gallery Track (Scroll-Driven + Auto) -->
    @php
        $industrySlides = [
            ['label' => 'SaaS & Startups', 'title' => 'MVPs & Telemetry Dashboards', 'metric' => 'Sub-400ms UI', 'href' => '/industries/startups', 'img' => '/images/industries/saas.jpg'],
            ['label' => 'E-Commerce & Retail', 'title' => 'Storefronts & Inventory Ops', 'metric' => '4.8% Checkout Lift', 'href' => '/industries/ecommerce', 'img' => '/images/industries/ecommerce.jpg'],
            ['label' => 'Healthcare', 'title' => 'Clinics & Patient Portals', 'metric' => 'Instant Booking', 'href' => '/industries/healthcare', 'img' => '/images/industries/healthcare.jpg'],
            ['label' => 'Finance & FinTech', 'title' => 'Trading & Client Portals', 'metric' => 'Audit-Ready RBAC', 'href' => '/industries/finance', 'img' => '/images/industries/fintech.jpg'],
            ['label' => 'Real Estate', 'title' => 'Property & Lead Engines', 'metric' => 'CRM Lead Sync', 'href' => '/industries/real-estate', 'img' => '/images/industries/realestate.jpg'],
            ['label' => 'Education & Learning', 'title' => 'Booking & Learning Hubs', 'metric' => 'High Retention UX', 'href' => '/industries/education', 'img' => '/images/industries/education.jpg'],
        ];
    @endphp
    <div data-reveal="media" id="industries-scroll-rail" class="marquee-ltr-viewport mt-10 py-3">
        <div class="marquee-ltr-track gap-6 pl-6">
            @for($pass = 0; $pass < 2; $pass++)
                @foreach($industrySlides as $slide)
                    <a href="{{ $slide['href'] }}" @if($pass === 1) aria-hidden="true" tabindex="-1" @endif
                        class="group clean-card rounded-2xl p-3.5 w-[290px] sm:w-[350px] shrink-0 flex flex-col justify-between space-y-3.5 hover:-translate-y-1.5 hover:shadow-xl hover:border-[#2563EB]/40 transition-all duration-300">
                        <div class="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                            <img src="{{ $slide['img'] }}" alt="{{ $slide['title'] }}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                            <span class="spring-chip absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/95 font-mono text-[10px] font-semibold text-[#2563EB] shadow-sm">{{ $slide['metric'] }}</span>
                        </div>
                        <div class="px-1 flex items-center justify-between gap-2">
                            <div>
                                <div class="font-mono text-[10px] text-[#2563EB] font-semibold uppercase tracking-wider">{{ $slide['label'] }}</div>
                                <h3 class="font-[family-name:var(--font-display)] font-bold text-base text-[#0F172A] mt-0.5">{{ $slide['title'] }}</h3>
                            </div>
                            <span class="text-[#2563EB] font-semibold text-sm group-hover:translate-x-1 transition-transform">&rarr;</span>
                        </div>
                    </a>
                @endforeach
            @endfor
        </div>
    </div>

    <!-- Clean Direct Industry Link Pills -->
    <div class="max-w-7xl mx-auto px-4 md:px-8 mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <a href="/industries/startups" class="spring-chip px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#2563EB] font-mono text-[11px] text-slate-700 hover:text-[#2563EB]">SaaS &amp; Startups</a>
        <a href="/industries/ecommerce" class="spring-chip px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#2563EB] font-mono text-[11px] text-slate-700 hover:text-[#2563EB]">E-Commerce</a>
        <a href="/industries/healthcare" class="spring-chip px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#2563EB] font-mono text-[11px] text-slate-700 hover:text-[#2563EB]">Healthcare</a>
        <a href="/industries/finance" class="spring-chip px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#2563EB] font-mono text-[11px] text-slate-700 hover:text-[#2563EB]">Finance &amp; FinTech</a>
        <a href="/industries/real-estate" class="spring-chip px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#2563EB] font-mono text-[11px] text-slate-700 hover:text-[#2563EB]">Real Estate</a>
        <a href="/industries/education" class="spring-chip px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#2563EB] font-mono text-[11px] text-slate-700 hover:text-[#2563EB]">Education &amp; Travel</a>
    </div>
</section>

<!-- 7. TECHNOLOGIES & STACK MATRIX (High-Contrast Deep Navy Band + Tactile Spring Pills) -->
<section id="technologies" class="relative bg-[#0F172A] text-white py-18 md:py-24 px-4 md:px-8 overflow-hidden">
    <div aria-hidden="true" class="absolute inset-0 opacity-20 pointer-events-none" style="background-image:radial-gradient(#334155 1px, transparent 1px); background-size:28px 28px;"></div>
    <div class="relative z-10 max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#60A5FA] font-semibold uppercase tracking-widest">Engineering Stack</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-white">
                Modern Technologies Behind Every Build
            </h2>
            <p class="text-slate-300 text-base leading-relaxed">
                Proven frameworks, databases, and cloud infrastructure engineered for speed, maintainability, and scale.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div data-reveal-item class="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
                <div class="flex items-center justify-between">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Frontend</h3>
                    <span class="font-mono text-[10px] text-[#60A5FA]">01</span>
                </div>
                <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-200">
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">React &amp; Next.js</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Tailwind v4</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">TypeScript</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Vite &amp; GSAP</span>
                </div>
            </div>

            <div data-reveal-item class="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
                <div class="flex items-center justify-between">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Backend</h3>
                    <span class="font-mono text-[10px] text-[#60A5FA]">02</span>
                </div>
                <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-200">
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Laravel 10 / 11</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">PHP 8.2+</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Node.js</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Python / FastAPI</span>
                </div>
            </div>

            <div data-reveal-item class="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
                <div class="flex items-center justify-between">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Data &amp; CMS</h3>
                    <span class="font-mono text-[10px] text-[#60A5FA]">03</span>
                </div>
                <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-200">
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">MySQL 8</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">PostgreSQL</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Redis Cache</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Shopify / Woo</span>
                </div>
            </div>

            <div data-reveal-item class="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
                <div class="flex items-center justify-between">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Cloud &amp; AI</h3>
                    <span class="font-mono text-[10px] text-[#60A5FA]">04</span>
                </div>
                <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-200">
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">AWS &amp; Cloudflare</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Docker &amp; CI/CD</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">OpenAI API</span>
                    <span class="spring-chip px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Stripe / Razorpay</span>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 8. HOW WE SHIP & GUARANTEES (Editorial Studio Photography Split + Milestones) -->
<section id="process" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Delivery Cadence</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                How We Ship
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                From initial scope to production launch, every build follows a clear, predictable cadence with 100% code ownership.
            </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <!-- Left: Editorial Still Frame Pair -->
            <div data-reveal="media" class="lg:col-span-5 relative pb-10 sm:pb-12">
                <div class="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100 aspect-[4/3]">
                    <img src="/images/office_meeting_bg.jpg" alt="Info IGA Architecture Strategy Session" class="w-full h-full object-cover" loading="lazy" />
                </div>
                <div data-parallax-col class="w-2/3 sm:w-3/5 rounded-2xl overflow-hidden border-2 border-white shadow-2xl shadow-slate-900/20 bg-slate-900 aspect-[16/10] ml-auto -mt-16 mr-3 relative z-10">
                    <img src="/images/process-deploy.jpg" alt="Engineering Code & Live Build Workstation" class="w-full h-full object-cover" loading="lazy" />
                </div>
            </div>

            <!-- Right: 4 Delivery Milestones -->
            <div data-reveal="stagger" class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-3">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="spring-chip px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] font-bold">01</span>
                        <span class="text-slate-400">DAY 1&ndash;2</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Discovery</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Align on goals, user flows, technical architecture, and an itemized launch roadmap.</p>
                </div>

                <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-3">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="spring-chip px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] font-bold">02</span>
                        <span class="text-slate-400">WEEK 1</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">UI/UX Design</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Craft responsive layouts, clean component systems, and intuitive product flows.</p>
                </div>

                <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-3">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="spring-chip px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] font-bold">03</span>
                        <span class="text-slate-400">WEEK 2&ndash;3</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Full-Stack Build</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Engineer clean Laravel routes, indexed queries, SEO structure, and automated tests.</p>
                </div>

                <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-3">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="spring-chip px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] font-bold">04</span>
                        <span class="text-slate-400">GO-LIVE</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Launch &amp; Care</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Zero-downtime deploy, automated backups, speed verification, and full Git handoff.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 9. DARK OBSIDIAN MOVING LINES SHOWCASE (Replaces Solid Blue Banner) -->
<section id="moving-lines" class="relative bg-[#070A12] text-white border-y border-slate-800/80 py-14 md:py-20 overflow-hidden">
    <!-- Horizontal Laser Stream Tracks -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 flex flex-col justify-between py-6 opacity-80">
        <div class="relative w-full h-px bg-slate-800/70 overflow-hidden"><div class="moving-line-beam"></div></div>
        <div class="relative w-full h-px bg-slate-800/50 overflow-hidden"><div class="moving-line-beam-rev" style="animation-delay:-1.8s"></div></div>
        <div class="relative w-full h-px bg-slate-800/50 overflow-hidden"><div class="moving-line-beam" style="animation-delay:-3.1s"></div></div>
        <div class="relative w-full h-px bg-slate-800/70 overflow-hidden"><div class="moving-line-beam-rev" style="animation-delay:-0.9s"></div></div>
    </div>

    <div class="relative z-10 space-y-6 md:space-y-8">
        <!-- Moving Line 1 (Left -> Right) -->
        <div class="overflow-hidden">
            <div class="marquee-ltr-track gap-12 items-center font-[family-name:var(--font-display)] font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-white">
                @for($l = 0; $l < 2; $l++)
                    <div class="flex items-center gap-12 shrink-0 pr-12" @if($l === 1) aria-hidden="true" @endif>
                        <span>CUSTOM WEB ENGINEERING</span>
                        <span class="w-3 h-3 rounded-full bg-[#2563EB]"></span>
                        <span class="outline-display-text">SUB-400MS PERFORMANCE</span>
                        <span class="w-3 h-3 rounded-full bg-[#38BDF8]"></span>
                        <span>100% CODE OWNERSHIP</span>
                        <span class="w-3 h-3 rounded-full bg-[#2563EB]"></span>
                    </div>
                @endfor
            </div>
        </div>

        <!-- Moving Line 2 (Right -> Left, Mixed Serif Italic Contrast) -->
        <div class="overflow-hidden">
            <div class="marquee-rtl-track gap-12 items-center text-3xl sm:text-5xl lg:text-6xl tracking-[-0.02em] text-slate-300">
                @for($l = 0; $l < 2; $l++)
                    <div class="flex items-center gap-12 shrink-0 pr-12" @if($l === 1) aria-hidden="true" @endif>
                        <span class="font-serif italic text-[#60A5FA]">Conversion Storefronts</span>
                        <span class="font-mono text-sm text-slate-600">//</span>
                        <span class="font-[family-name:var(--font-display)] font-bold text-white">Role-Gated Admin Systems</span>
                        <span class="font-mono text-sm text-slate-600">//</span>
                        <span class="font-serif italic text-slate-200">Scalable Laravel APIs</span>
                        <span class="font-mono text-sm text-slate-600">//</span>
                    </div>
                @endfor
            </div>
        </div>

        <!-- Moving Line 3 (Left -> Right) -->
        <div class="overflow-hidden">
            <div class="marquee-ltr-track gap-10 items-center font-mono text-xs sm:text-sm uppercase tracking-[0.24em] text-slate-400" style="animation-duration: 28s;">
                @for($l = 0; $l < 2; $l++)
                    <div class="flex items-center gap-10 shrink-0 pr-10" @if($l === 1) aria-hidden="true" @endif>
                        <span>24h Scope Response</span><span class="text-[#2563EB]">&bull;</span>
                        <span>Zero Lock-In Git Handoff</span><span class="text-[#2563EB]">&bull;</span>
                        <span>Audited Core Web Vitals</span><span class="text-[#2563EB]">&bull;</span>
                        <span>Built to Scale</span><span class="text-[#2563EB]">&bull;</span>
                    </div>
                @endfor
            </div>
        </div>
    </div>
</section>

<!-- 10. TESTIMONIALS (Soft Slate Canvas + Dark Centerpiece Card Contrast) -->
<section id="testimonials" class="bg-[#F8FAFC] border-b border-slate-200 py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Client Reviews</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Trusted by Teams Who <span class="font-serif italic font-normal text-[#2563EB]">Ship Fast</span>
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Measurable results from founders and product leads we have partnered with.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div data-reveal-item class="clean-card glass-spotlight rounded-2xl p-7 flex flex-col justify-between space-y-6">
                <div class="space-y-3">
                    <span class="spring-chip inline-block px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-blue-100 font-mono text-[11px] font-semibold text-[#2563EB]">3.2x Lead Volume</span>
                    <p class="text-sm text-[#334155] leading-relaxed">
                        &ldquo;Info IGA rebuilt our marketing site and enquiry pipeline in under three weeks. Load times dropped below 400ms and inbound demo requests tripled.&rdquo;
                    </p>
                </div>
                <div class="pt-4 border-t border-slate-100 flex items-center gap-3">
                    <span class="w-9 h-9 rounded-full bg-[#0F172A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">MV</span>
                    <div>
                        <div class="text-sm font-bold text-[#0F172A]">Marcus Vance</div>
                        <div class="font-mono text-[11px] text-slate-500">Founder, PulseFin</div>
                    </div>
                </div>
            </div>

            <!-- Dark Obsidian Centerpiece Card for Tonal Variety -->
            <div data-reveal-item class="rounded-2xl bg-[#0F172A] border border-slate-800 shadow-xl shadow-slate-900/15 p-7 flex flex-col justify-between space-y-6 text-white">
                <div class="space-y-3">
                    <span class="spring-chip inline-block px-2.5 py-1 rounded-full bg-[#2563EB]/25 border border-[#3B82F6]/40 font-mono text-[11px] font-semibold text-[#93C5FD]">4.8% Checkout Rate</span>
                    <p class="text-sm text-slate-200 leading-relaxed">
                        &ldquo;Replacing our sluggish multi-step checkout with a fast, single-page flow lifted mobile completions immediately. Zero bloat and rock-solid uptime.&rdquo;
                    </p>
                </div>
                <div class="pt-4 border-t border-slate-800 flex items-center gap-3">
                    <span class="w-9 h-9 rounded-full bg-[#2563EB] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">ER</span>
                    <div>
                        <div class="text-sm font-bold text-white">Elena Rostova</div>
                        <div class="font-mono text-[11px] text-slate-400">Head of Growth, Veloce</div>
                    </div>
                </div>
            </div>

            <div data-reveal-item class="clean-card glass-spotlight rounded-2xl p-7 flex flex-col justify-between space-y-6">
                <div class="space-y-3">
                    <span class="spring-chip inline-block px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-blue-100 font-mono text-[11px] font-semibold text-[#2563EB]">-64% Manual Ops</span>
                    <p class="text-sm text-[#334155] leading-relaxed">
                        &ldquo;Their engineering team delivered clean Laravel APIs, full code ownership, and an admin console our non-technical team actually loves using.&rdquo;
                    </p>
                </div>
                <div class="pt-4 border-t border-slate-100 flex items-center gap-3">
                    <span class="w-9 h-9 rounded-full bg-[#0F172A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">PN</span>
                    <div>
                        <div class="text-sm font-bold text-[#0F172A]">Priya Nair</div>
                        <div class="font-mono text-[11px] text-slate-500">VP of Operations</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 11. INTERACTIVE PROJECT SCOPE & TIMELINE ESTIMATOR (White Canvas) -->
<section id="scope-estimator" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Instant Planning</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Estimate Your Project Scope
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Configure your build type, motion level, and integrations to preview timeline and deliverables.
            </p>
        </div>

        <div data-reveal="up" class="clean-card rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Configurator Controls -->
            <div class="lg:col-span-7 space-y-6">
                <div class="space-y-2.5">
                    <span class="font-mono text-[11px] text-slate-500 uppercase tracking-wider block">1. Build Type</span>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <button type="button" data-scope-type="marketing" data-weeks="2" data-service="Website Development" data-active="true"
                            class="scope-btn px-4 py-3 rounded-xl border border-[#2563EB] bg-[#2563EB] text-white text-xs font-semibold text-left transition-all cursor-pointer">
                            Brand &amp; Marketing
                        </button>
                        <button type="button" data-scope-type="webapp" data-weeks="4" data-service="Custom Software / Web App" data-active="false"
                            class="scope-btn px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 text-xs font-semibold text-left transition-all cursor-pointer">
                            Custom Web App
                        </button>
                        <button type="button" data-scope-type="ecommerce" data-weeks="3" data-service="E-Commerce Website Development" data-active="false"
                            class="scope-btn px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 text-xs font-semibold text-left transition-all cursor-pointer">
                            E-Commerce Store
                        </button>
                    </div>
                </div>

                <div class="space-y-2.5">
                    <span class="font-mono text-[11px] text-slate-500 uppercase tracking-wider block">2. UI &amp; Interactivity Level</span>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <button type="button" data-scope-motion="minimal" data-extra-weeks="0" data-active="false"
                            class="scope-motion-btn px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 text-xs font-semibold text-left transition-all cursor-pointer">
                            Clean &amp; Fast
                        </button>
                        <button type="button" data-scope-motion="interactive" data-extra-weeks="1" data-active="true"
                            class="scope-motion-btn px-4 py-3 rounded-xl border border-[#2563EB] bg-[#2563EB] text-white text-xs font-semibold text-left transition-all cursor-pointer">
                            Interactive UI
                        </button>
                        <button type="button" data-scope-motion="webgl" data-extra-weeks="2" data-active="false"
                            class="scope-motion-btn px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 text-xs font-semibold text-left transition-all cursor-pointer">
                            Full Custom Portal
                        </button>
                    </div>
                </div>

                <div class="space-y-2.5">
                    <span class="font-mono text-[11px] text-slate-500 uppercase tracking-wider block">3. Optional Modules</span>
                    <div class="flex flex-wrap gap-2.5">
                        <button type="button" data-scope-addon="CMS & Blog" data-addon-weeks="0.5" data-active="false"
                            class="scope-addon-btn px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-mono transition-all cursor-pointer">
                            + CMS &amp; Blog
                        </button>
                        <button type="button" data-scope-addon="Admin & Auth" data-addon-weeks="1" data-active="false"
                            class="scope-addon-btn px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-mono transition-all cursor-pointer">
                            + Admin &amp; Auth
                        </button>
                        <button type="button" data-scope-addon="Payments" data-addon-weeks="0.5" data-active="false"
                            class="scope-addon-btn px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-mono transition-all cursor-pointer">
                            + Payments
                        </button>
                        <button type="button" data-scope-addon="Technical SEO" data-addon-weeks="0.5" data-active="true"
                            class="scope-addon-btn px-3.5 py-2 rounded-xl border border-[#2563EB] bg-[#2563EB] text-white text-xs font-mono transition-all cursor-pointer">
                            &#10003; Technical SEO
                        </button>
                    </div>
                </div>
            </div>

            <!-- Live Output Card -->
            <div class="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-5">
                <div class="flex items-center justify-between border-b border-slate-200 pb-4">
                    <div>
                        <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">Estimated Timeline</span>
                        <div id="scope-timeline-output" class="font-[family-name:var(--font-display)] font-bold text-3xl text-[#0F172A] mt-1">3&ndash;4 Weeks</div>
                    </div>
                    <span class="px-3 py-1 rounded-full bg-white border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB]">24h Quote</span>
                </div>

                <div class="space-y-2.5">
                    <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">Included Deliverables</span>
                    <ul id="scope-deliverables-output" class="space-y-2 text-xs text-slate-700">
                        <li class="flex items-center gap-2"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Tailwind v4 + Laravel architecture</span></li>
                        <li class="flex items-center gap-2"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Interactive UI components</span></li>
                        <li class="flex items-center gap-2"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Technical SEO &amp; speed optimization</span></li>
                    </ul>
                </div>

                <button type="button" id="apply-scope-btn"
                    class="w-full py-3.5 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs tracking-wider uppercase shadow-sm transition-all cursor-pointer">
                    Use This Scope &amp; Request Quote &rarr;
                </button>
            </div>
        </div>
    </div>
</section>

<!-- 12. LATEST INSIGHTS + FAQ (Soft Slate Canvas) -->
<section id="faq" class="bg-[#F8FAFC] border-y border-slate-200 py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-4xl mx-auto space-y-10">
        <div data-reveal="up" class="text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Answers</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#0F172A]">
                Frequently Asked Questions
            </h2>
            <p class="text-[#475569] text-sm sm:text-base">
                Straightforward answers on timelines, code ownership, and post-launch care.
            </p>
        </div>

        <div class="space-y-3">
            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-sm sm:text-base text-[#0F172A]">How long does a typical project take?</span>
                    <span data-faq-icon class="font-mono text-lg text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-slate-100 pt-4">
                    Marketing and interactive showcase sites typically launch in 2 to 4 weeks. Custom e-commerce storefronts and web applications take 4 to 8 weeks depending on integrations.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-sm sm:text-base text-[#0F172A]">Do we own 100% of the code and hosting?</span>
                    <span data-faq-icon class="font-mono text-lg text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-slate-100 pt-4">
                    Yes. You receive full ownership of the Git repository, database schema, and deployment pipeline with zero vendor lock-in.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-sm sm:text-base text-[#0F172A]">Can you migrate or speed up our existing website?</span>
                    <span data-faq-icon class="font-mono text-lg text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-slate-100 pt-4">
                    Yes. We regularly audit slow sites, eliminate render-blocking scripts, add query caching, and rebuild front-ends for sub-second loads while preserving SEO rankings.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-sm sm:text-base text-[#0F172A]">What ongoing support is included after launch?</span>
                    <span data-faq-icon class="font-mono text-lg text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-slate-100 pt-4">
                    Every launch includes a 30-day stabilization warranty, plus optional monthly care retainers for feature iterations, security patches, and performance monitoring.
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 13. QUICK ENQUIRY (White Canvas into Deep Navy Footer) -->
<section id="quick-enquiry" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div data-reveal="up" class="lg:col-span-6 space-y-5 text-center lg:text-left">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Start a Conversation</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A] leading-tight">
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
            <div class="clean-card rounded-3xl p-6 sm:p-8 space-y-5">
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
                            <input type="text" id="name" name="name" required placeholder="Alex Rivera" class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="email" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Email Address *</label>
                            <input type="email" id="email" name="email" required placeholder="alex@company.com" class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="phone" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Phone *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="service_select" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Service Needed</label>
                            <select id="service_select" name="service" class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB] transition-colors">
                                <option value="Website Development">Website Development</option>
                                <option value="E-Commerce Website Development">E-Commerce Website Development</option>
                                <option value="Website Maintenance">Website Maintenance &amp; Care</option>
                                <option value="Custom Software / Web App">Custom Software / Web App</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <label for="message" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Project Brief *</label>
                        <textarea id="message" name="message" rows="3" required placeholder="Tell us about your project goals, target launch, and key features..." class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors"></textarea>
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
