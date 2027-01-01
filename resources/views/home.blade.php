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

<!-- 1 + 2. CONTINUOUS OPENING STAGE: ANIMATED SOFT MESH + BLUEPRINT HERO + BROWSER SHOWREEL -->
<div class="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#F4F8FF] to-white border-b border-slate-200/80">
    <!-- Continuous Full-Bleed Animated Soft Mesh Waves -->
    <div aria-hidden="true" class="absolute inset-0 pointer-events-none overflow-hidden">
        <div class="hero-mesh-orb-1 absolute -top-24 -left-24 w-[62vw] max-w-[820px] h-[520px] rounded-full bg-gradient-to-br from-[#DBEAFE]/75 via-[#E0F2FE]/65 to-transparent blur-[110px]"></div>
        <div class="hero-mesh-orb-2 absolute top-16 -right-24 w-[58vw] max-w-[780px] h-[500px] rounded-full bg-gradient-to-bl from-[#E0E7FF]/70 via-[#DBEAFE]/55 to-transparent blur-[110px]"></div>
        <div class="absolute bottom-12 left-1/2 -translate-x-1/2 w-[75vw] max-w-[960px] h-[340px] rounded-full bg-[#E0F2FE]/55 blur-[120px]"></div>
    </div>

    <!-- 1. HERO -->
    <section id="hero-section" class="relative w-full pt-16 pb-10 md:pt-24 md:pb-14 px-4 sm:px-6 lg:px-8">
        <!-- Edge-to-Edge Blueprint Grid + Cursor-Tracking Illuminated Grid + Soft Wash -->
        <div aria-hidden="true" class="hero-blueprint-base absolute inset-0 pointer-events-none"></div>
        <div aria-hidden="true" id="hero-blueprint-glow" class="hero-blueprint-glow absolute inset-0 pointer-events-none"></div>
        <div aria-hidden="true" id="hero-cursor-wash" class="hero-cursor-wash absolute inset-0 pointer-events-none"></div>

        <div class="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-[3.65rem] leading-[1.1] tracking-[-0.035em] text-[#0F172A]">
                Websites and web apps <span class="sm:whitespace-nowrap">built to <span id="hero-typed-wrap" class="hero-typed-wrap text-[#2563EB]"><span id="hero-typed-word">perform</span><span class="hero-caret" aria-hidden="true"></span>.<span class="hero-typed-underline" aria-hidden="true"></span></span></span>
            </h1>

            <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                We design and build fast business websites, custom web portals, and conversion-focused online stores tailored to how your team works.
            </p>

            <div data-reveal="hero" class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 max-w-xs sm:max-w-none mx-auto">
                <a href="/contact" class="btn-slide px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm shadow-blue-600/20 transition-colors text-center">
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

            <div data-reveal="hero" class="pt-6 mt-4 border-t border-slate-200/75 max-w-xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span>Custom Web &amp; SaaS</span>
                <span class="text-slate-300">&bull;</span>
                <span>100% Source Code Ownership</span>
                <span class="text-slate-300">&bull;</span>
                <span>Dedicated Post-Launch Support</span>
            </div>
        </div>
    </section>

    <!-- 2. SEAMLESS BROWSER-FRAMED SHOWREEL STAGE -->
    <section id="showreel" class="relative z-10 pt-4 pb-16 md:pt-6 md:pb-22 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto">
            <div class="rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-md shadow-[0_28px_72px_-18px_rgba(15,23,42,0.18)] overflow-hidden">
                <!-- Clean Browser Top Chrome -->
                <div class="px-4 sm:px-5 py-3 border-b border-slate-200/80 bg-[#F8FAFC] flex items-center justify-between gap-4">
                    <div class="flex items-center gap-1.5 shrink-0">
                        <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                    </div>
                    <div class="px-4 py-1 rounded-md bg-white border border-slate-200/80 text-[11px] font-mono text-slate-500 truncate">
                        infoiga.com / showcase
                    </div>
                    <div class="hidden sm:block text-[11px] font-mono text-slate-400 shrink-0">
                        Showreel Preview
                    </div>
                </div>

                <!-- Interactive Video Canvas -->
                <div id="showreel-frame" role="button" tabindex="0" aria-label="Expand full showreel" class="group relative aspect-video w-full bg-[#050814] overflow-hidden cursor-pointer">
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
</div>

<!-- 3. SPECIALIZED DIGITAL CAPABILITIES (5/7 Hairline Selector + Image Stage) -->
<section id="services" class="bg-white py-14 md:py-18 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-10">

        <div data-reveal="up" class="max-w-2xl space-y-2.5 text-left">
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

            <div data-reveal="media" class="lg:col-span-7 relative pb-8 sm:pb-10">
                <div class="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-lg shadow-slate-900/8">
                    <div class="px-4 py-2.5 border-b border-slate-200/80 bg-[#F8FAFC] flex items-center justify-between gap-4">
                        <div class="flex items-center gap-1.5 shrink-0">
                            <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                            <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                            <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                        </div>
                        <span id="services-preview-domain" class="font-mono text-[11px] text-slate-500 truncate">web.infoiga.com</span>
                        <span class="text-[10px] font-mono text-slate-400 shrink-0">Preview</span>
                    </div>
                    <div class="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden">
                        <img data-service-media="0" data-domain="web.infoiga.com" src="/images/services/web.jpg" alt="Website Development Engineering" class="absolute inset-0 w-full h-full object-cover opacity-100 scale-100 transition-all duration-500" />
                        <img data-service-media="1" data-domain="shop.infoiga.com" src="/images/services/ecom.jpg" alt="E-Commerce Checkout & Storefronts" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />
                        <img data-service-media="2" data-domain="app.infoiga.com" src="/images/services/saas.jpg" alt="Custom SaaS & Admin Portals" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />
                        <img data-service-media="3" data-domain="ui.infoiga.com" src="/images/services/design.jpg" alt="UI/UX Design Systems & Motion" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />
                        <img data-service-media="4" data-domain="care.infoiga.com" src="/images/services/care.jpg" alt="Cloud Infrastructure & Care Plans" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500" />
                    </div>
                </div>
                <div data-parallax-col class="hidden sm:block w-52 lg:w-60 rounded-xl overflow-hidden border-4 border-white shadow-xl shadow-slate-900/15 bg-slate-900 aspect-[16/10] ml-auto -mt-14 mr-4 relative z-10">
                    <img src="/images/laptop_mockup.jpg" alt="Production Analytics Console Preview" class="w-full h-full object-cover" loading="lazy" />
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 4. FEATURED WORK (Cool Stone Canvas + Browser Window Frames Matching Hero Showreel) -->
<section id="work" class="relative bg-[#F4F5F7] border-y border-slate-200 py-14 md:py-18 px-4 sm:px-6 lg:px-8">
    <span aria-hidden="true" class="section-node-anchor"></span>
    <div aria-hidden="true" class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#DBEAFE]/45 blur-[120px]"></div>
    </div>
    <div class="relative z-10 max-w-7xl mx-auto space-y-10">

        <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="max-w-2xl space-y-2 text-left">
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
            <!-- Row 1: Aligned 7 + 5 Horizontal Pair -->
            <div data-reveal="stagger" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <button type="button" data-orbit-card="0" data-reveal-item class="lg:col-span-7 work-card project-card group text-left cursor-pointer space-y-3.5">
                    <div class="w-full rounded-2xl overflow-hidden border border-slate-200 group-hover:border-blue-300 bg-white shadow-sm group-hover:shadow-lg group-hover:shadow-blue-900/5 transition-all duration-300">
                        <div class="px-3.5 py-2 border-b border-slate-200/80 bg-[#F8FAFC] flex items-center justify-between">
                            <div class="flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-blue-400 transition-colors"></span>
                                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                            </div>
                            <span class="font-mono text-[10px] text-slate-400">pulsefin.app</span>
                        </div>
                        <div class="relative h-[220px] sm:h-[290px] lg:h-[330px] w-full bg-slate-900 overflow-hidden">
                            <img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics Dashboard" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        </div>
                    </div>
                    <div class="flex items-center justify-between px-0.5">
                        <div>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors">PulseFin Analytics</h3>
                            <p class="text-sm text-[#475569] mt-0.5">Financial web application &amp; reporting dashboard</p>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>

                <button type="button" data-orbit-card="1" data-reveal-item class="lg:col-span-5 work-card project-card group text-left cursor-pointer space-y-3.5">
                    <div class="w-full rounded-2xl overflow-hidden border border-slate-200 group-hover:border-blue-300 bg-white shadow-sm group-hover:shadow-lg group-hover:shadow-blue-900/5 transition-all duration-300">
                        <div class="px-3.5 py-2 border-b border-slate-200/80 bg-[#F8FAFC] flex items-center justify-between">
                            <div class="flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-blue-400 transition-colors"></span>
                                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                            </div>
                            <span class="font-mono text-[10px] text-slate-400">console.aether.io</span>
                        </div>
                        <div class="relative h-[220px] sm:h-[290px] lg:h-[330px] w-full bg-slate-900 overflow-hidden">
                            <img src="/images/projects/project-cloud.jpg" alt="Aether Cloud Console" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        </div>
                    </div>
                    <div class="flex items-center justify-between px-0.5">
                        <div>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors">Aether Cloud Console</h3>
                            <p class="text-sm text-[#475569] mt-0.5">Cloud operations &amp; workspace portal</p>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>
            </div>

            <!-- Row 2: Aligned 5 + 7 Horizontal Pair -->
            <div data-reveal="stagger" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <button type="button" data-orbit-card="2" data-reveal-item class="lg:col-span-5 work-card project-card group text-left cursor-pointer space-y-3.5">
                    <div class="w-full rounded-2xl overflow-hidden border border-slate-200 group-hover:border-blue-300 bg-white shadow-sm group-hover:shadow-lg group-hover:shadow-blue-900/5 transition-all duration-300">
                        <div class="px-3.5 py-2 border-b border-slate-200/80 bg-[#F8FAFC] flex items-center justify-between">
                            <div class="flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-blue-400 transition-colors"></span>
                                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                            </div>
                            <span class="font-mono text-[10px] text-slate-400">veloce.store</span>
                        </div>
                        <div class="relative h-[220px] sm:h-[290px] lg:h-[330px] w-full bg-slate-900 overflow-hidden">
                            <img src="/images/projects/project-commerce.jpg" alt="Veloce Commerce Storefront" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        </div>
                    </div>
                    <div class="flex items-center justify-between px-0.5">
                        <div>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors">Veloce Commerce</h3>
                            <p class="text-sm text-[#475569] mt-0.5">Custom D2C storefront &amp; checkout flow</p>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>

                <button type="button" data-orbit-card="3" data-reveal-item class="lg:col-span-7 work-card project-card group text-left cursor-pointer space-y-3.5">
                    <div class="w-full rounded-2xl overflow-hidden border border-slate-200 group-hover:border-blue-300 bg-white shadow-sm group-hover:shadow-lg group-hover:shadow-blue-900/5 transition-all duration-300">
                        <div class="px-3.5 py-2 border-b border-slate-200/80 bg-[#F8FAFC] flex items-center justify-between">
                            <div class="flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-blue-400 transition-colors"></span>
                                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                                <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                            </div>
                            <span class="font-mono text-[10px] text-slate-400">nexusops.ai</span>
                        </div>
                        <div class="relative h-[220px] sm:h-[290px] lg:h-[330px] w-full bg-slate-900 overflow-hidden">
                            <img src="/images/projects/project-ai-ops.jpg" alt="Nexus AI Ops Workflow" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        </div>
                    </div>
                    <div class="flex items-center justify-between px-0.5">
                        <div>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors">Nexus AI Ops</h3>
                            <p class="text-sm text-[#475569] mt-0.5">Automated operations &amp; lead pipeline</p>
                        </div>
                        <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                    </div>
                </button>
            </div>
        </div>
    </div>
</section>

<!-- 5. INDUSTRIES WE BUILD FOR (Option A: Clean 3x2 Icon Grid + Synced Dual-Track Dynamic Collage) -->
@php
    $industryGrid = [
        [
            'key' => 'saas',
            'label' => 'SaaS & Startups',
            'summary' => 'Investor-ready MVPs, multi-tenant customer portals, and sub-second analytics dashboards.',
            'href' => '/industries/startups',
            'icon' => '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm4 4h8m-8 4h5" />',
        ],
        [
            'key' => 'ecommerce',
            'label' => 'E-Commerce & Retail',
            'summary' => 'Single-page mobile checkouts, payment integrations, and real-time SKU inventory management.',
            'href' => '/industries/ecommerce',
            'icon' => '<path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />',
        ],
        [
            'key' => 'healthcare',
            'label' => 'Healthcare & Clinics',
            'summary' => 'Frictionless patient appointment scheduling, intake forms, and encrypted record workflows.',
            'href' => '/industries/healthcare',
            'icon' => '<path stroke-linecap="round" stroke-linejoin="round" d="M12 8v8m-4-4h8m5 0a9 9 0 11-18 0 9 9 0 0118 0z" />',
        ],
        [
            'key' => 'fintech',
            'label' => 'Finance & FinTech',
            'summary' => 'Audit-ready client portals, granular RBAC permissions, and clean financial reporting views.',
            'href' => '/industries/finance',
            'icon' => '<path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />',
        ],
        [
            'key' => 'realestate',
            'label' => 'Real Estate',
            'summary' => 'Fast searchable property catalogs paired with instant CRM buyer enquiry routing.',
            'href' => '/industries/real-estate',
            'icon' => '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />',
        ],
        [
            'key' => 'education',
            'label' => 'Education & Learning',
            'summary' => 'Cohort booking hubs, student dashboards, and structured searchable learning libraries.',
            'href' => '/industries/education',
            'icon' => '<path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />',
        ],
    ];

    $collageRowTop = [
        ['key' => 'saas', 'title' => 'SaaS Product Portals', 'img' => '/images/industries/saas.jpg', 'href' => '/industries/startups'],
        ['key' => 'ecommerce', 'title' => 'Headless Retail & Checkout', 'img' => '/images/industries/ecommerce.jpg', 'href' => '/industries/ecommerce'],
        ['key' => 'healthcare', 'title' => 'Digital Health & Patient Booking', 'img' => '/images/editorial/industry-medical.jpg', 'href' => '/industries/healthcare'],
        ['key' => 'saas', 'title' => 'Multi-Screen UI Suites', 'img' => '/images/editorial/industry-collage.jpg', 'href' => '/industries/startups'],
    ];

    $collageRowBottom = [
        ['key' => 'fintech', 'title' => 'Real-Time Financial Views', 'img' => '/images/industries/fintech.jpg', 'href' => '/industries/finance'],
        ['key' => 'realestate', 'title' => 'Property Search Catalogs', 'img' => '/images/industries/realestate.jpg', 'href' => '/industries/real-estate'],
        ['key' => 'education', 'title' => 'Interactive Learning Hubs', 'img' => '/images/industries/education.jpg', 'href' => '/industries/education'],
        ['key' => 'healthcare', 'title' => 'Wellness & Care Platforms', 'img' => '/images/editorial/industry-wellness.jpg', 'href' => '/industries/healthcare'],
    ];
@endphp

<section id="industries" class="bg-white py-14 md:py-18 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div data-reveal="up" class="max-w-2xl space-y-2.5 text-left">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A]">
                Industries We Build For
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Domain-tailored web platforms, customer portals, and commerce systems engineered across six core verticals.
            </p>
        </div>

        <div id="industries-grid" data-reveal="stagger" class="industries-grid-wrap p-px rounded-2xl overflow-hidden">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px rounded-[15px] overflow-hidden">
                @foreach($industryGrid as $ind)
                    <a href="{{ $ind['href'] }}" data-industry-card="{{ $ind['key'] }}" data-reveal-item class="group relative bg-white hover:bg-[#F8FAFC] p-7 sm:p-8 flex flex-col justify-between space-y-6 transition-colors">
                        <div class="space-y-4">
                            <span class="w-10 h-10 rounded-xl bg-[#F8FAFC] group-hover:bg-white border border-slate-200 group-hover:border-blue-200 text-[#2563EB] flex items-center justify-center shrink-0 transition-colors">
                                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6">{!! $ind['icon'] !!}</svg>
                            </span>

                            <div class="space-y-1.5">
                                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                                    {{ $ind['label'] }}
                                </h3>
                                <p class="text-sm text-[#475569] leading-relaxed">
                                    {{ $ind['summary'] }}
                                </p>
                            </div>
                        </div>

                        <div class="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2563EB]">
                            <span>Explore</span>
                            <span class="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                        </div>
                    </a>
                @endforeach
            </div>
        </div>
    </div>

    <!-- Dual-Track Dynamic Industry Collage Strip (Synced with Grid Hover & Scroll Scrub) -->
    <div id="industries-collage" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-4 overflow-hidden">
        <div data-collage-track="left" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            @foreach($collageRowTop as $tile)
                <a href="{{ $tile['href'] }}" data-industry-tile="{{ $tile['key'] }}" class="industry-collage-tile group relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm block">
                    <img src="{{ $tile['img'] }}" alt="{{ $tile['title'] }}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    <div class="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-slate-900/80 via-slate-900/35 to-transparent flex items-end justify-between">
                        <span class="text-xs font-semibold text-white tracking-tight">{{ $tile['title'] }}</span>
                        <span class="text-white/80 text-xs transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
                    </div>
                </a>
            @endforeach
        </div>
        <div data-collage-track="right" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            @foreach($collageRowBottom as $tile)
                <a href="{{ $tile['href'] }}" data-industry-tile="{{ $tile['key'] }}" class="industry-collage-tile group relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm block">
                    <img src="{{ $tile['img'] }}" alt="{{ $tile['title'] }}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    <div class="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-slate-900/80 via-slate-900/35 to-transparent flex items-end justify-between">
                        <span class="text-xs font-semibold text-white tracking-tight">{{ $tile['title'] }}</span>
                        <span class="text-white/80 text-xs transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
                    </div>
                </a>
            @endforeach
        </div>
    </div>
</section>

<!-- MID-PAGE PARALLAX STUDIO BANNER (Bridging Light Industries into Dark Technologies) -->
<section aria-label="Studio Craft Banner" class="bg-white pb-14 md:pb-18 px-4 sm:px-6 lg:px-8">
    <div data-reveal="media" class="max-w-7xl mx-auto">
        <div class="relative h-64 sm:h-76 lg:h-[330px] rounded-2xl border border-slate-200 overflow-hidden shadow-lg shadow-slate-900/8 bg-slate-900">
            <img
                data-parallax-banner
                src="/images/hero-studio.jpg"
                alt="Info IGA Design & Engineering Studio Desk"
                class="absolute inset-x-0 -top-[10%] w-full h-[122%] object-cover object-center"
                loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-r from-[#0F172A]/92 via-[#0F172A]/72 to-[#0F172A]/15"></div>
            <div class="relative z-10 h-full p-7 sm:p-10 lg:p-12 flex flex-col justify-between max-w-2xl">
                <div class="space-y-3">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.025em] text-white leading-tight">
                        Engineered in-house from first wireframe to production deploy.
                    </h2>
                    <p class="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                        Clean UI architecture paired with fast Laravel APIs, tested end-to-end before every launch.
                    </p>
                </div>
                <div>
                    <a href="/contact" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#EFF6FF] text-[#0F172A] text-xs font-semibold shadow-sm transition-colors">
                        <span>Start a Conversation</span>
                        <span class="text-[#2563EB]">&rarr;</span>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 6. SINGLE DARK ANCHOR BAND: CONNECTED BLUEPRINT TECHNOLOGIES (#0F172A) -->
<section id="technologies" class="relative overflow-hidden bg-[#0F172A] text-white py-14 md:py-20 px-4 sm:px-6 lg:px-8">
    <div aria-hidden="true" class="tech-blueprint-base absolute inset-0 pointer-events-none"></div>
    <div aria-hidden="true" id="tech-blueprint-glow" class="tech-blueprint-glow absolute inset-0 pointer-events-none"></div>
    <img aria-hidden="true" src="/images/editorial/prism-break.jpg" alt="" class="hidden lg:block absolute -right-12 top-0 h-full w-1/2 object-cover opacity-20 mix-blend-screen pointer-events-none select-none" loading="lazy" />
    <div class="relative z-10 max-w-7xl mx-auto space-y-10">

        <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="max-w-2xl space-y-2.5 text-left">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-white">
                    Modern Technologies Behind Every Build
                </h2>
            </div>
            <p class="text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
                Battle-tested frameworks, indexed databases, and hardened deployments built for speed and clean handover.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-800 rounded-2xl overflow-hidden bg-slate-900/60 backdrop-blur-xs">
            <div data-reveal-item class="border-r border-b border-slate-800 p-6 sm:p-7 space-y-4 hover:bg-slate-900/80 transition-colors">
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

            <div data-reveal-item class="border-r border-b border-slate-800 p-6 sm:p-7 space-y-4 hover:bg-slate-900/80 transition-colors">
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

            <div data-reveal-item class="border-r border-b border-slate-800 p-6 sm:p-7 space-y-4 hover:bg-slate-900/80 transition-colors">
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

            <div data-reveal-item class="border-r border-b border-slate-800 p-6 sm:p-7 space-y-4 hover:bg-slate-900/80 transition-colors">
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

        <!-- Compact Dark Architectural Visual Pair -->
        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div data-reveal-item class="md:col-span-7 relative h-48 sm:h-56 rounded-2xl border border-slate-800 overflow-hidden bg-slate-950 group">
                <img src="/images/laptop_mockup.jpg" alt="Analytics Workstation & Telemetry UI" class="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/25 to-transparent"></div>
                <div class="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                        <h3 class="font-[family-name:var(--font-display)] font-semibold text-base sm:text-lg text-white">Real-Time Analytics &amp; Operations Consoles</h3>
                        <p class="text-xs text-slate-300 mt-0.5">Indexed SQL queries and live telemetry built cleanly in Laravel &amp; Tailwind.</p>
                    </div>
                </div>
            </div>
            <div data-reveal-item class="md:col-span-5 relative h-48 sm:h-56 rounded-2xl border border-slate-800 overflow-hidden bg-slate-950 group">
                <img src="/images/editorial/prism-break.jpg" alt="Refractive Glass Engineering Architecture" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/25 to-transparent"></div>
                <div class="absolute bottom-4 left-5 right-5">
                    <h3 class="font-[family-name:var(--font-display)] font-semibold text-base sm:text-lg text-white">Hardened Modular Delivery</h3>
                    <p class="text-xs text-slate-300 mt-0.5">RBAC security boundaries, automated backups &amp; 100% repo handover.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 7. HOW WE SHIP (Soft Ice-Blue Wash + Scroll-Driven Blueprint Progress Spine) -->
<section id="process" class="relative bg-[#F3F7FF] border-b border-slate-200 py-14 md:py-18 px-4 sm:px-6 lg:px-8">
    <span aria-hidden="true" class="section-node-anchor"></span>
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

            <div data-reveal="stagger" class="lg:col-span-7 relative pl-6 sm:pl-8 divide-y divide-slate-200/90 border-y border-slate-200/90">
                <!-- Scroll-Drawn Blueprint Spine -->
                <div aria-hidden="true" class="absolute left-0 top-0 bottom-0 w-0.5 bg-slate-200/90">
                    <div data-process-progress class="w-full h-full bg-gradient-to-b from-[#2563EB] to-[#38BDF8] origin-top"></div>
                </div>

                <div data-reveal-item class="relative py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <span aria-hidden="true" class="absolute -left-[29px] sm:-left-[37px] top-7 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#2563EB]"></span>
                    <span class="sm:col-span-2 font-mono text-sm font-semibold text-[#2563EB]">01</span>
                    <div class="sm:col-span-10 space-y-1">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">Discovery &amp; Architecture</h3>
                        <p class="text-sm text-[#475569] leading-relaxed">Align on business goals, user journeys, database schema, and a fixed-scope milestone plan.</p>
                    </div>
                </div>

                <div data-reveal-item class="relative py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <span aria-hidden="true" class="absolute -left-[29px] sm:-left-[37px] top-7 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#2563EB]"></span>
                    <span class="sm:col-span-2 font-mono text-sm font-semibold text-[#2563EB]">02</span>
                    <div class="sm:col-span-10 space-y-1">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">UI/UX &amp; Prototyping</h3>
                        <p class="text-sm text-[#475569] leading-relaxed">Design responsive layouts, cohesive component systems, and clean interactive flows before heavy coding.</p>
                    </div>
                </div>

                <div data-reveal-item class="relative py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <span aria-hidden="true" class="absolute -left-[29px] sm:-left-[37px] top-7 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#2563EB]"></span>
                    <span class="sm:col-span-2 font-mono text-sm font-semibold text-[#2563EB]">03</span>
                    <div class="sm:col-span-10 space-y-1">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">Full-Stack Engineering</h3>
                        <p class="text-sm text-[#475569] leading-relaxed">Build clean Laravel routes, indexed queries, RBAC security, and payment or CRM integrations.</p>
                    </div>
                </div>

                <div data-reveal-item class="relative py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <span aria-hidden="true" class="absolute -left-[29px] sm:-left-[37px] top-7 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#2563EB]"></span>
                    <span class="sm:col-span-2 font-mono text-sm font-semibold text-[#2563EB]">04</span>
                    <div class="sm:col-span-10 space-y-1">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">QA, Launch &amp; 30-Day Warranty</h3>
                        <p class="text-sm text-[#475569] leading-relaxed">Automated end-to-end checks, speed verification, zero-downtime deployment, and full Git handoff.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 8. TESTIMONIALS (Pure White Canvas + Interactive Quote Switcher) -->
<section id="testimonials" class="relative overflow-hidden bg-white py-14 md:py-18 px-4 sm:px-6 lg:px-8">
    <div aria-hidden="true" class="absolute -bottom-24 left-0 w-[420px] h-[420px] rounded-full bg-[#EFF6FF]/75 blur-[110px] pointer-events-none"></div>
    <div class="relative z-10 max-w-7xl mx-auto space-y-10">

        <div data-reveal="up" class="max-w-2xl space-y-2 text-left">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A]">
                Trusted by Teams Who Ship Fast
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Measurable outcomes from founders and engineering leads we have partnered with. Click any quote to spotlight it.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div id="testimonial-spotlight" data-reveal-item class="lg:col-span-7 rounded-2xl bg-[#F4F5F7] border border-slate-200 p-7 sm:p-9 flex flex-col justify-between space-y-6">
                <!-- Linked Project Preview Banner Strip -->
                <div class="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
                    <div class="px-3.5 py-2 border-b border-slate-200/80 bg-[#F8FAFC] flex items-center justify-between gap-3">
                        <div class="flex items-center gap-1.5 shrink-0">
                            <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                            <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                            <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                        </div>
                        <span data-spot-project-domain class="font-mono text-[10px] text-slate-500 truncate">pulsefin.app</span>
                        <span data-spot-project-label class="font-mono text-[10px] font-semibold text-[#2563EB] truncate">PulseFin Analytics</span>
                    </div>
                    <div class="h-32 sm:h-40 w-full bg-slate-900 overflow-hidden">
                        <img data-spot-project-img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics" class="w-full h-full object-cover transition-all duration-300" loading="lazy" />
                    </div>
                </div>

                <blockquote data-spot-quote class="font-[family-name:var(--font-display)] font-semibold text-xl sm:text-2xl text-[#0F172A] leading-snug tracking-[-0.015em]">
                    &ldquo;Info IGA rebuilt our website and enquiry pipeline in under three weeks. The whole experience feels noticeably faster and our inbound demo requests grew steadily right after launch.&rdquo;
                </blockquote>
                <div class="pt-5 border-t border-slate-200 flex items-center gap-3.5">
                    <span data-spot-initials class="w-11 h-11 rounded-full bg-[#0F172A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">MV</span>
                    <div>
                        <div data-spot-name class="text-sm font-bold text-[#0F172A]">Marcus Vance</div>
                        <div data-spot-role class="text-xs text-slate-500">Founder, PulseFin</div>
                    </div>
                </div>
            </div>

            <div class="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200 flex flex-col justify-between">
                <button type="button" data-quote-switch
                    data-project-img="/images/projects/project-commerce.jpg"
                    data-project-domain="veloce.store"
                    data-project-label="Veloce Commerce"
                    data-reveal-item class="group py-6 space-y-4 text-left cursor-pointer hover:bg-slate-50/70 px-2 -mx-2 rounded-xl transition-colors">
                    <p data-item-quote class="text-sm sm:text-base text-[#334155] leading-relaxed">
                        &ldquo;Replacing our multi-step checkout with a fast, single-page flow lifted mobile completions immediately. Clean code handoff and rock-solid uptime during peak traffic.&rdquo;
                    </p>
                    <div class="flex items-center justify-between gap-3 pt-1">
                        <div class="flex items-center gap-3">
                            <span data-item-initials class="w-9 h-9 rounded-full bg-[#2563EB] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">ER</span>
                            <div>
                                <div data-item-name class="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">Elena Rostova</div>
                                <div data-item-role class="text-xs text-slate-500">Head of Growth, Veloce Commerce</div>
                            </div>
                        </div>
                        <span class="font-mono text-xs text-slate-400 group-hover:text-[#2563EB] transition-colors">&larr; View</span>
                    </div>
                </button>

                <button type="button" data-quote-switch
                    data-project-img="/images/projects/project-cloud.jpg"
                    data-project-domain="console.aether.io"
                    data-project-label="Aether Cloud Console"
                    data-reveal-item class="group py-6 space-y-4 text-left cursor-pointer hover:bg-slate-50/70 px-2 -mx-2 rounded-xl transition-colors">
                    <p data-item-quote class="text-sm sm:text-base text-[#334155] leading-relaxed">
                        &ldquo;Their team delivered clean Laravel APIs, full Git repository ownership, and an operations console our non-technical staff genuinely enjoys using every day.&rdquo;
                    </p>
                    <div class="flex items-center justify-between gap-3 pt-1">
                        <div class="flex items-center gap-3">
                            <span data-item-initials class="w-9 h-9 rounded-full bg-[#0F172A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">PN</span>
                            <div>
                                <div data-item-name class="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">Priya Nair</div>
                                <div data-item-role class="text-xs text-slate-500">VP of Operations, Kestrel Logistics</div>
                            </div>
                        </div>
                        <span class="font-mono text-xs text-slate-400 group-hover:text-[#2563EB] transition-colors">&larr; View</span>
                    </div>
                </button>
            </div>
        </div>
    </div>
</section>

<!-- 9. FAQ (Cool Stone Canvas — 5/7 Sticky Split Layout) -->
<section id="faq" class="relative bg-[#F4F5F7] border-y border-slate-200 py-14 md:py-18 px-4 sm:px-6 lg:px-8">
    <span aria-hidden="true" class="section-node-anchor"></span>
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

<!-- 10. QUICK ENQUIRY (White Canvas into Deep Navy Footer, Aligned Left) -->
<section id="quick-enquiry" class="bg-white py-14 md:py-18 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div data-reveal="up" class="lg:col-span-6 space-y-5 text-left">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.03em] text-[#0F172A] leading-tight">
                Ready to ship a faster, higher-converting website?
            </h2>
            <p class="text-[#475569] text-base max-w-lg leading-relaxed">
                Tell us what you are building. Our engineering team will reply within 24 hours with a clear architecture plan and quote.
            </p>
            <div class="flex flex-wrap items-center gap-6 pt-1 text-xs font-mono text-slate-600">
                <a href="mailto:{{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}" class="text-[#2563EB] hover:underline">
                    {{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}
                </a>
                <span class="text-slate-300">&bull;</span>
                <span>{{ \App\Models\Setting::getValue('contact_phone', '+1 (555) 019-2834') }}</span>
            </div>

            <!-- Studio Workspace Banner -->
            <div class="pt-2">
                <div class="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                    <img src="/images/studio-team.jpg" alt="Info IGA Engineering & Design Team" class="w-full h-full object-cover object-center" loading="lazy" />
                    <div class="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent">
                        <p class="text-xs font-semibold text-white">Direct collaboration with our design &amp; engineering leads.</p>
                    </div>
                </div>
            </div>
        </div>

        <div data-reveal="up" class="lg:col-span-6">
            <div id="enquiry-card" class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 space-y-5 transition-all duration-300">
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
                            <label for="name" class="text-xs font-medium text-slate-600 block">Your Name *</label>
                            <input type="text" id="name" name="name" required placeholder="Alex Rivera" class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="email" class="text-xs font-medium text-slate-600 block">Email Address *</label>
                            <input type="email" id="email" name="email" required placeholder="alex@company.com" class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="phone" class="text-xs font-medium text-slate-600 block">Phone *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="service_select" class="text-xs font-medium text-slate-600 block">Service Needed</label>
                            <select id="service_select" name="service" class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB] transition-colors">
                                <option value="Website Development">Website Development</option>
                                <option value="E-Commerce Website Development">E-Commerce Website Development</option>
                                <option value="Website Maintenance">Website Maintenance &amp; Care</option>
                                <option value="Custom Software / Web App">Custom Software / Web App</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <label for="message" class="text-xs font-medium text-slate-600 block">Project Brief *</label>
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
                <div class="flex flex-wrap items-center gap-3">
                    <button type="button" id="project-modal-quote" class="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0F172A] text-xs font-semibold transition-all cursor-pointer">
                        Request Similar Build
                    </button>
                    <a href="/case-studies" class="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-all">
                        Full Case Study &rarr;
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
