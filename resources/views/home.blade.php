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
<section id="hero-section" class="relative bg-white overflow-hidden pt-12 pb-12 md:pt-16 md:pb-16 px-4 md:px-8">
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
<section id="showreel" class="bg-[#F8FAFC] border-y border-slate-200 py-12 md:py-16 px-4 md:px-8">
    <div class="max-w-[90rem] mx-auto">
        <!-- Continuous Baunfire-Style Interactive Reel Frame (Click to Expand Fullscreen) -->
        <div class="w-full">
            <div id="showreel-frame" role="button" tabindex="0" aria-label="Expand full showreel" class="group relative aspect-video w-full rounded-2xl border border-slate-200 bg-[#050814] shadow-2xl shadow-slate-900/15 overflow-hidden cursor-pointer sm:cursor-none will-change-transform">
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

<!-- 3. SPECIALIZED DIGITAL SERVICES (Interactive 5-Pointer Selector + Fresh Visual Stage) -->
<section id="services" class="bg-white py-12 md:py-16 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Specialized Digital <span class="font-serif italic font-normal text-[#2563EB]">Capabilities</span>
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                End-to-end engineering, storefront builds, and managed care retainers built for measurable business growth.
            </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <!-- Left: Clean Editorial Capability List (No Boxed Cards) -->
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
                        <a href="/services/custom-web-apps" class="font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                        <button type="button" onclick="selectService('Custom Software / Web App')" class="text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                    </div>
                </div>

                <div data-service-item="3" data-active="false" role="button" tabindex="0"
                    class="service-editorial-row group border-l-2 border-transparent hover:border-slate-300 pl-5 pr-2 py-5 transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-slate-600 group-hover:text-[#0F172A] transition-colors">UI/UX &amp; Interactive Motion</h3>
                        <span class="service-row-arrow text-sm text-slate-400 transition-transform group-hover:translate-x-1">&rarr;</span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">Design systems, kinetic typography &amp; smooth scroll storytelling.</p>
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
                        <a href="/services/website-maintenance" class="font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                        <button type="button" onclick="selectService('Website Maintenance')" class="text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                    </div>
                </div>
            </div>

            <!-- Right: Pure Cross-Fading Photograph Stage (No Text Box Below) -->
            <div data-reveal="media" class="lg:col-span-7">
                <div class="relative aspect-[4/3] w-full rounded-2xl border border-slate-200 bg-slate-900 overflow-hidden shadow-xl shadow-slate-900/10">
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

<!-- 4. FEATURED WORK / CASE STUDIES (Baunfire-Style Infused Dark Color Change on Scroll) -->
<section id="work" class="relative bg-[#F4F5F7] border-y border-slate-200 py-12 md:py-16 px-4 md:px-8 overflow-hidden">
    <div aria-hidden="true" class="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-blue-600/15 blur-[120px] opacity-0 transition-opacity duration-700" id="work-infused-glow"></div>
    <div class="relative z-10 max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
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

<!-- 5. INDUSTRIES WE SERVE (Left-to-Right Travelling Editorial Still Showcase) -->
<section id="industries" class="bg-[#F8FAFC] border-y border-slate-200 py-12 md:py-16 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 md:px-8 space-y-10">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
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
    <div data-reveal="media" id="industries-scroll-rail" class="marquee-ltr-viewport mt-10 py-4">
        <div class="marquee-ltr-track gap-7 pl-7">
            @for($pass = 0; $pass < 2; $pass++)
                @foreach($industrySlides as $slide)
                    <a href="{{ $slide['href'] }}" @if($pass === 1) aria-hidden="true" tabindex="-1" @endif
                        class="group clean-card rounded-2xl p-4 sm:p-5 w-[330px] sm:w-[440px] lg:w-[480px] shrink-0 flex flex-col justify-between space-y-4 hover:-translate-y-1.5 hover:shadow-xl hover:border-[#2563EB]/40 transition-all duration-300">
                        <div class="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                            <img src="{{ $slide['img'] }}" alt="{{ $slide['title'] }}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        </div>
                        <div class="px-1 flex items-center justify-between gap-3">
                            <div>
                                <div class="font-mono text-[11px] text-[#2563EB] font-semibold uppercase tracking-wider">{{ $slide['label'] }}</div>
                                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A] mt-0.5">{{ $slide['title'] }}</h3>
                            </div>
                            <span class="text-[#2563EB] font-semibold text-base group-hover:translate-x-1 transition-transform">&rarr;</span>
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

<!-- 6. TECHNOLOGIES & STACK MATRIX (High-Contrast Deep Navy Band + Expanded Architecture Cards) -->
<section id="technologies" class="relative bg-[#0F172A] text-white py-12 md:py-16 px-4 md:px-8 overflow-hidden">
    <div aria-hidden="true" class="absolute inset-0 opacity-20 pointer-events-none" style="background-image:radial-gradient(#334155 1px, transparent 1px); background-size:28px 28px;"></div>
    <div class="relative z-10 max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-4">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-white">
                Modern Technologies Behind Every Build
            </h2>
            <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
                Proven frameworks, high-throughput databases, security hardening, and cloud infrastructure engineered for speed, maintainability, and long-term scale.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <div data-reveal-item class="rounded-3xl border border-slate-800 bg-slate-900/85 p-8 sm:p-9 space-y-5 flex flex-col justify-between">
                <div class="space-y-2.5">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-white">Frontend &amp; Interactive UI</h3>
                    <p class="text-sm text-slate-400 leading-relaxed">
                        Responsive interfaces, fluid motion choreography, and accessible component systems tuned for sub-second Core Web Vitals.
                    </p>
                </div>
                <div class="flex flex-wrap gap-2.5 font-mono text-xs text-slate-200 pt-2">
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">React &amp; Next.js</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Tailwind CSS v4</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">TypeScript</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Vite &amp; GSAP</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Blade Templates</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Alpine.js</span>
                </div>
            </div>

            <div data-reveal-item class="rounded-3xl border border-slate-800 bg-slate-900/85 p-8 sm:p-9 space-y-5 flex flex-col justify-between">
                <div class="space-y-2.5">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-white">Backend &amp; API Engineering</h3>
                    <p class="text-sm text-slate-400 leading-relaxed">
                        Modular server-side architectures, clean REST and GraphQL contracts, and async job queues built for high-concurrency workloads.
                    </p>
                </div>
                <div class="flex flex-wrap gap-2.5 font-mono text-xs text-slate-200 pt-2">
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Laravel 10 / 11</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">PHP 8.2+</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Node.js</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Python / FastAPI</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">REST &amp; GraphQL</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Queue Workers</span>
                </div>
            </div>

            <div data-reveal-item class="rounded-3xl border border-slate-800 bg-slate-900/85 p-8 sm:p-9 space-y-5 flex flex-col justify-between">
                <div class="space-y-2.5">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-white">Databases &amp; Commerce</h3>
                    <p class="text-sm text-slate-400 leading-relaxed">
                        Relational schemas, low-latency caching layers, full-text search, and headless commerce engines ready for rapid catalog growth.
                    </p>
                </div>
                <div class="flex flex-wrap gap-2.5 font-mono text-xs text-slate-200 pt-2">
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">MySQL 8</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">PostgreSQL</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Redis Cache</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Elasticsearch</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Shopify Headless</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">WooCommerce</span>
                </div>
            </div>

            <div data-reveal-item class="rounded-3xl border border-slate-800 bg-slate-900/85 p-8 sm:p-9 space-y-5 flex flex-col justify-between">
                <div class="space-y-2.5">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-white">Cloud, DevOps &amp; Edge</h3>
                    <p class="text-sm text-slate-400 leading-relaxed">
                        Containerized deployments, global edge caching, automated CI/CD pipelines, and zero-downtime release orchestration.
                    </p>
                </div>
                <div class="flex flex-wrap gap-2.5 font-mono text-xs text-slate-200 pt-2">
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">AWS EC2 / S3</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Cloudflare CDN</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Docker</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">GitHub Actions</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Nginx / Octane</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Zero-Downtime CI</span>
                </div>
            </div>

            <div data-reveal-item class="rounded-3xl border border-slate-800 bg-slate-900/85 p-8 sm:p-9 space-y-5 flex flex-col justify-between">
                <div class="space-y-2.5">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-white">Security &amp; Governance</h3>
                    <p class="text-sm text-slate-400 leading-relaxed">
                        Role-based access control, encrypted sessions, strict rate limiting, and audit-ready permission boundaries across every endpoint.
                    </p>
                </div>
                <div class="flex flex-wrap gap-2.5 font-mono text-xs text-slate-200 pt-2">
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Role-Based Access</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">OAuth 2.0 / Sanctum</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">CSRF &amp; Rate Limits</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Audit Logging</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Encrypted Backups</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">SSL / WAF</span>
                </div>
            </div>

            <div data-reveal-item class="rounded-3xl border border-slate-800 bg-slate-900/85 p-8 sm:p-9 space-y-5 flex flex-col justify-between">
                <div class="space-y-2.5">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl text-white">Payments &amp; AI Automation</h3>
                    <p class="text-sm text-slate-400 leading-relaxed">
                        Seamless checkout gateways, automated CRM sync, webhook pipelines, and practical AI workflows wired directly into operations.
                    </p>
                </div>
                <div class="flex flex-wrap gap-2.5 font-mono text-xs text-slate-200 pt-2">
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Stripe Billing</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Razorpay &amp; UPI</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">OpenAI API</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Webhooks &amp; Sync</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">CRM Integrations</span>
                    <span class="spring-chip px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 hover:border-[#3B82F6]">Custom Telemetry</span>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 8. HOW WE SHIP & GUARANTEES (Expanded Editorial Studio Photography Split + Milestones) -->
<section id="process" class="bg-white py-12 md:py-16 px-4 md:px-8">
    <div class="max-w-[88rem] mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                How We Ship
            </h2>
            <p class="text-[#475569] text-base sm:text-lg leading-relaxed">
                From initial scope to production launch, every build follows a clear, predictable cadence with 100% code ownership.
            </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <!-- Left: Larger Editorial Still Frame Pair -->
            <div data-reveal="media" class="lg:col-span-6 relative pb-12 sm:pb-16">
                <div class="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100 aspect-[4/3]">
                    <img src="/images/office_meeting_bg.jpg" alt="Info IGA Architecture Strategy Session" class="w-full h-full object-cover" loading="lazy" />
                </div>
                <div data-parallax-col class="w-3/4 sm:w-2/3 rounded-2xl overflow-hidden border-4 border-white shadow-2xl shadow-slate-900/20 bg-slate-900 aspect-[16/10] ml-auto -mt-20 sm:-mt-24 mr-4 relative z-10">
                    <img src="/images/process-deploy.jpg" alt="Engineering Code & Live Build Workstation" class="w-full h-full object-cover" loading="lazy" />
                </div>
            </div>

            <!-- Right: Expanded 6 Delivery Milestones -->
            <div data-reveal="stagger" class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div data-reveal-item class="clean-card rounded-2xl p-6 sm:p-7 space-y-3">
                    <span class="spring-chip inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-xs font-semibold">Day 1&ndash;2</span>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Discovery &amp; Scope</h3>
                    <p class="text-sm sm:text-base text-[#475569] leading-relaxed">Align on business goals, user flows, technical architecture, and an itemized fixed-scope launch roadmap.</p>
                </div>

                <div data-reveal-item class="clean-card rounded-2xl p-6 sm:p-7 space-y-3">
                    <span class="spring-chip inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-xs font-semibold">Week 1</span>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">UI/UX Architecture</h3>
                    <p class="text-sm sm:text-base text-[#475569] leading-relaxed">Craft responsive layouts, clean component systems, and conversion-focused interactive flows.</p>
                </div>

                <div data-reveal-item class="clean-card rounded-2xl p-6 sm:p-7 space-y-3">
                    <span class="spring-chip inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-xs font-semibold">Weeks 2&ndash;3</span>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Full-Stack Build</h3>
                    <p class="text-sm sm:text-base text-[#475569] leading-relaxed">Engineer clean Laravel routes, indexed database queries, role permissions, and payment or CRM integrations.</p>
                </div>

                <div data-reveal-item class="clean-card rounded-2xl p-6 sm:p-7 space-y-3">
                    <span class="spring-chip inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-xs font-semibold">Week 4</span>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">QA &amp; Speed Audit</h3>
                    <p class="text-sm sm:text-base text-[#475569] leading-relaxed">Automated end-to-end tests, mobile responsiveness checks, and Core Web Vitals tuning before go-live.</p>
                </div>

                <div data-reveal-item class="clean-card rounded-2xl p-6 sm:p-7 space-y-3">
                    <span class="spring-chip inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-xs font-semibold">Go-Live</span>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Zero-Downtime Launch</h3>
                    <p class="text-sm sm:text-base text-[#475569] leading-relaxed">SSL, edge caching, sitemap indexing, and full Git repository handoff with zero vendor lock-in.</p>
                </div>

                <div data-reveal-item class="clean-card rounded-2xl p-6 sm:p-7 space-y-3">
                    <span class="spring-chip inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-xs font-semibold">Post-Launch</span>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Warranty &amp; Care</h3>
                    <p class="text-sm sm:text-base text-[#475569] leading-relaxed">30-day stabilization warranty, automated backups, uptime monitoring, and ongoing feature iterations.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 8. DARK OBSIDIAN MOVING LINE TICKER (Single Compact Line) -->
<section id="moving-lines" class="relative bg-[#070A12] text-white border-y border-slate-800/80 py-5 md:py-7 overflow-hidden">
    <!-- Horizontal Laser Stream Tracks -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 flex flex-col justify-between py-1.5 opacity-80">
        <div class="relative w-full h-px bg-slate-800/70 overflow-hidden"><div class="moving-line-beam"></div></div>
        <div class="relative w-full h-px bg-slate-800/70 overflow-hidden"><div class="moving-line-beam-rev" style="animation-delay:-0.9s"></div></div>
    </div>

    <div class="relative z-10 overflow-hidden">
        <div class="marquee-ltr-track gap-12 items-center font-[family-name:var(--font-display)] font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.03em] text-white">
            @for($l = 0; $l < 2; $l++)
                <div class="flex items-center gap-12 shrink-0 pr-12" @if($l === 1) aria-hidden="true" @endif>
                    <span>CUSTOM WEB ENGINEERING</span>
                    <span class="w-2.5 h-2.5 rounded-full bg-[#2563EB]"></span>
                    <span class="outline-display-text">SUB-400MS PERFORMANCE</span>
                    <span class="w-2.5 h-2.5 rounded-full bg-[#38BDF8]"></span>
                    <span>100% CODE OWNERSHIP</span>
                    <span class="w-2.5 h-2.5 rounded-full bg-[#2563EB]"></span>
                    <span class="font-serif italic font-normal text-[#60A5FA]">Scalable Laravel APIs</span>
                    <span class="w-2.5 h-2.5 rounded-full bg-[#38BDF8]"></span>
                </div>
            @endfor
        </div>
    </div>
</section>

<!-- 9. TESTIMONIALS (Soft Slate Canvas + Expanded Cards) -->
<section id="testimonials" class="bg-[#F8FAFC] border-b border-slate-200 py-12 md:py-16 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-4">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#0F172A]">
                Trusted by Teams Who <span class="font-serif italic font-normal text-[#2563EB]">Ship Fast</span>
            </h2>
            <p class="text-[#475569] text-base sm:text-lg leading-relaxed">
                Measurable business outcomes from founders, engineering leaders, and growth teams we have partnered with.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-3 gap-7">
            <div data-reveal-item class="clean-card glass-spotlight rounded-3xl p-9 sm:p-11 flex flex-col justify-between space-y-8 min-h-[360px]">
                <div class="space-y-4">
                    <span class="spring-chip inline-block px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-blue-100 font-mono text-xs font-semibold text-[#2563EB]">3.2x Lead Volume</span>
                    <p class="text-base sm:text-lg text-[#334155] leading-relaxed">
                        &ldquo;Info IGA rebuilt our marketing site and enquiry pipeline in under three weeks. Load times dropped below 400ms and inbound demo requests tripled without touching our ad spend.&rdquo;
                    </p>
                </div>
                <div class="pt-6 border-t border-slate-100 flex items-center gap-4">
                    <span class="w-12 h-12 rounded-full bg-[#0F172A] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">MV</span>
                    <div>
                        <div class="text-base font-bold text-[#0F172A]">Marcus Vance</div>
                        <div class="font-mono text-xs text-slate-500">Founder, PulseFin</div>
                    </div>
                </div>
            </div>

            <!-- Dark Obsidian Centerpiece Card for Tonal Variety -->
            <div data-reveal-item class="rounded-3xl bg-[#0F172A] border border-slate-800 shadow-2xl shadow-slate-900/15 p-9 sm:p-11 flex flex-col justify-between space-y-8 min-h-[360px] text-white">
                <div class="space-y-4">
                    <span class="spring-chip inline-block px-3.5 py-1.5 rounded-full bg-[#2563EB]/25 border border-[#3B82F6]/40 font-mono text-xs font-semibold text-[#93C5FD]">4.8% Checkout Rate</span>
                    <p class="text-base sm:text-lg text-slate-200 leading-relaxed">
                        &ldquo;Replacing our sluggish multi-step checkout with a fast, single-page flow lifted mobile completions immediately. Zero bloat, clean code handoff, and rock-solid uptime during peak traffic.&rdquo;
                    </p>
                </div>
                <div class="pt-6 border-t border-slate-800 flex items-center gap-4">
                    <span class="w-12 h-12 rounded-full bg-[#2563EB] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">ER</span>
                    <div>
                        <div class="text-base font-bold text-white">Elena Rostova</div>
                        <div class="font-mono text-xs text-slate-400">Head of Growth, Veloce</div>
                    </div>
                </div>
            </div>

            <div data-reveal-item class="clean-card glass-spotlight rounded-3xl p-9 sm:p-11 flex flex-col justify-between space-y-8 min-h-[360px]">
                <div class="space-y-4">
                    <span class="spring-chip inline-block px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-blue-100 font-mono text-xs font-semibold text-[#2563EB]">-64% Manual Ops</span>
                    <p class="text-base sm:text-lg text-[#334155] leading-relaxed">
                        &ldquo;Their engineering team delivered clean Laravel APIs, full Git repository ownership, and an operations console our non-technical staff actually enjoys using every day.&rdquo;
                    </p>
                </div>
                <div class="pt-6 border-t border-slate-100 flex items-center gap-4">
                    <span class="w-12 h-12 rounded-full bg-[#0F172A] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">PN</span>
                    <div>
                        <div class="text-base font-bold text-[#0F172A]">Priya Nair</div>
                        <div class="font-mono text-xs text-slate-500">VP of Operations</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 10. FAQ (White Canvas) -->
<section id="faq" class="bg-white py-12 md:py-16 px-4 md:px-8">
    <div class="max-w-5xl mx-auto space-y-10">
        <div data-reveal="up" class="text-center space-y-4">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#0F172A]">
                Frequently Asked Questions
            </h2>
            <p class="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto">
                Straightforward answers on delivery timelines, code ownership, security, and post-launch care.
            </p>
        </div>

        <div class="space-y-4">
            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-7 sm:px-8 py-6 sm:py-7 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-base sm:text-lg text-[#0F172A]">How long does a typical project take?</span>
                    <span data-faq-icon class="font-mono text-2xl text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-7 sm:px-8 pb-7 text-base text-[#475569] leading-relaxed border-t border-slate-100 pt-5">
                    Marketing and interactive showcase sites typically launch in 2 to 4 weeks. Custom e-commerce storefronts and web applications take 4 to 8 weeks depending on integrations.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-7 sm:px-8 py-6 sm:py-7 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-base sm:text-lg text-[#0F172A]">Do we own 100% of the code and hosting?</span>
                    <span data-faq-icon class="font-mono text-2xl text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-7 sm:px-8 pb-7 text-base text-[#475569] leading-relaxed border-t border-slate-100 pt-5">
                    Yes. You receive full ownership of the Git repository, database schema, and deployment pipeline with zero vendor lock-in.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-7 sm:px-8 py-6 sm:py-7 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-base sm:text-lg text-[#0F172A]">Can you migrate or speed up our existing website?</span>
                    <span data-faq-icon class="font-mono text-2xl text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-7 sm:px-8 pb-7 text-base text-[#475569] leading-relaxed border-t border-slate-100 pt-5">
                    Yes. We regularly audit slow sites, eliminate render-blocking scripts, add query caching, and rebuild front-ends for sub-second loads while preserving SEO rankings.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-7 sm:px-8 py-6 sm:py-7 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-base sm:text-lg text-[#0F172A]">How do you handle security, roles, and admin permissions?</span>
                    <span data-faq-icon class="font-mono text-2xl text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-7 sm:px-8 pb-7 text-base text-[#475569] leading-relaxed border-t border-slate-100 pt-5">
                    Every custom backend ships with role-based access control, CSRF protection, rate limiting, encrypted sessions, and clean permission boundaries tailored to your team.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-7 sm:px-8 py-6 sm:py-7 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-base sm:text-lg text-[#0F172A]">How do pricing and milestone payments work?</span>
                    <span data-faq-icon class="font-mono text-2xl text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-7 sm:px-8 pb-7 text-base text-[#475569] leading-relaxed border-t border-slate-100 pt-5">
                    We work on fixed-scope milestones with clear deliverables—split across kickoff, staging review, and production launch so there are never surprise hourly bills.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-7 sm:px-8 py-6 sm:py-7 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-base sm:text-lg text-[#0F172A]">What ongoing support is included after launch?</span>
                    <span data-faq-icon class="font-mono text-2xl text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-7 sm:px-8 pb-7 text-base text-[#475569] leading-relaxed border-t border-slate-100 pt-5">
                    Every launch includes a 30-day stabilization warranty, plus optional monthly care retainers for feature iterations, security patches, and performance monitoring.
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 12. QUICK ENQUIRY (Soft Slate Canvas into Deep Navy Footer) -->
<section id="quick-enquiry" class="bg-[#F8FAFC] border-t border-slate-200 py-12 md:py-16 px-4 md:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div data-reveal="up" class="lg:col-span-6 space-y-5 text-center lg:text-left">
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
