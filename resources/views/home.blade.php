@extends('layouts.app')

@section('title', 'Fast, Interactive Web Engineering')
@section('meta_description', 'Custom websites, interactive WebGL & scroll experiences, Laravel back-office admin dashboards, and high-converting e-commerce platforms built for speed.')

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
<!-- Fixed Viewport Cosmic Black Hole Canvas (Hero Horizon -> Scroll Zoom -> Orbital Work Stage) -->
<canvas id="cosmic-blackhole" class="fixed inset-0 w-full h-full pointer-events-none z-0 block"></canvas>

<div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

    <!-- 1. HERO SECTION (Independent Full-Viewport Section — Never Overlapped by Work) -->
    <section id="hero-section" class="relative z-20 -mt-24 md:-mt-28 min-h-svh flex flex-col justify-between gap-5 lg:gap-8 pt-20 md:pt-28 pb-5 md:pb-6">
        <div class="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
            <!-- Left Copy (Centered Below Black Hole on Mobile, Left-Aligned on Desktop) -->
            <div id="hero-copy-wrap" class="order-2 lg:order-1 lg:col-span-6 space-y-4 lg:space-y-5 lg:-mt-4 text-center lg:text-left">
                <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-[2.15rem] sm:text-5xl lg:text-[3.75rem] leading-[1.04] tracking-[-0.035em] text-gradient-hero">
                    Websites built to explain, move, and convert.
                </h1>

                <p data-reveal="hero" class="text-[#A1A8B8] text-sm sm:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
                    We build fast web applications, interactive interfaces, and custom digital products designed for measurable growth.
                </p>

                <div data-reveal="hero" class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1 sm:pt-2 max-w-xs sm:max-w-none mx-auto lg:mx-0">
                    <a href="/contact" class="w-full sm:w-auto text-center px-5 py-3 rounded-[14px] bg-neon-indigo hover:bg-sky-500 text-white text-sm font-semibold tracking-tight shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
                        Start a Project
                    </a>
                    <a href="#work" class="glass-pill w-full sm:w-auto justify-center px-5 py-3 rounded-[14px] text-sm font-semibold text-white inline-flex items-center gap-2">
                        <span>Explore Work</span>
                        <span class="text-slate-400">&rarr;</span>
                    </a>
                </div>
            </div>

            <!-- Interactive Anchor for Fixed Black Hole Shader (Above Copy on Mobile, Right on Desktop) -->
            <div data-reveal="hero" class="order-1 lg:order-2 lg:col-span-6 relative lg:-mt-4">
                <div id="hero-blackhole-anchor" aria-label="Interactive black hole visual" class="relative w-full h-[220px] sm:h-[340px] lg:h-[490px] cursor-grab select-none flex items-center justify-center">
                    <div class="w-3/4 h-3/4 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08)_0%,rgba(99,102,241,0.05)_48%,transparent_72%)] blur-2xl pointer-events-none"></div>
                </div>
            </div>
        </div>

        <!-- Integrated Core Stack Footer inside Hero Viewport -->
        <div id="hero-stack-wrap" class="relative py-5 border-t border-white/[0.07]">
            <span class="hidden md:block absolute -top-2.5 left-0 font-mono text-xs text-slate-600 select-none">+</span>
            <span class="hidden md:block absolute -top-2.5 right-0 font-mono text-xs text-slate-600 select-none">+</span>
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <span class="text-xs text-slate-500 uppercase tracking-widest shrink-0">
                    Built with modern tools
                </span>
                <div class="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs font-mono text-slate-400">
                    <span class="hover:text-white transition-colors">LARAVEL 10</span>
                    <span class="hover:text-white transition-colors">TAILWIND V4</span>
                    <span class="hover:text-white transition-colors">VITE</span>
                    <span class="hover:text-white transition-colors">THREE.JS</span>
                    <span class="hover:text-white transition-colors">GSAP + LENIS</span>
                    <span class="hover:text-white transition-colors">MYSQL 8</span>
                </div>
            </div>
        </div>
    </section>

    <!-- 2. EMPTY COSMIC SPACE TRANSITION (Zero Text — Black Hole Glides & Levels Edge-On Here) -->
    <div id="space-transition" aria-hidden="true" class="block relative z-10 h-[34vh] md:h-[75vh] pointer-events-none"></div>

    <!-- 3. FEATURED WORK (Separate Full-Viewport Section — Autonomous Horizon Orbit, No Extra Pin Runway) -->
    <section id="work" class="relative z-20 pt-12 md:pt-0 pb-20 md:pb-12">
        <div id="work-pin-stage" class="relative">

            <!-- Minimal Floating Header -->
            <div id="work-header" class="relative z-40 flex items-center justify-between gap-4 mb-8 md:mb-0 pointer-events-none">
                <div class="flex items-center gap-3 pointer-events-auto">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] text-gradient-hero">
                        Featured Work
                    </h2>
                    <span id="orbit-counter-badge" class="hidden items-center px-2.5 py-0.5 rounded-full border border-white/[0.12] bg-black/75 font-mono text-xs text-sky-300">
                        <span id="orbit-active-index">01</span>&nbsp;/&nbsp;04
                    </span>
                </div>

                <a href="/case-studies" class="pointer-events-auto inline-flex items-center gap-2 text-xs font-mono text-white hover:text-neon-cyan transition-colors uppercase tracking-wider px-2.5 py-1.5 rounded-full bg-black/45 border border-white/[0.08] backdrop-blur-sm shrink-0">
                    <span>All cases</span>
                    <span>&rarr;</span>
                </a>
            </div>

            <!-- Default 2-Col Grid (Mobile / No-JS Fallback) -> Switches to Wide Perimeter Orbit around Grand Black Hole -->
            <div id="work-orbital-stage" class="grid grid-cols-1 md:grid-cols-2 gap-8">

                <!-- Project 1: PulseFin Analytics -->
                <button type="button" data-orbit-card="0" data-cursor-label="EXPAND"
                   class="orbital-card project-card group block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded-[16px]">
                    <div data-orbit-frame class="orbital-frame rounded-[16px] border border-white/[0.12] bg-[#06070D]/88 backdrop-blur-md p-2 transition-[border-color,box-shadow,transform] duration-300 shadow-[0_24px_60px_rgba(0,0,0,0.92)] group-hover:border-sky-400/55 space-y-2.5">
                        <div class="relative aspect-video rounded-[11px] overflow-hidden border border-white/[0.08] bg-[#070709]">
                            <img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics Dashboard" class="project-card-media w-full h-full object-cover" loading="lazy" />
                            <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent pointer-events-none"></div>
                            <span class="orbital-card-index hidden absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 border border-white/[0.10] font-mono text-[9px] text-sky-300">01</span>
                            <div class="orbital-card-metric absolute top-2.5 right-2.5 glass-pill px-2.5 py-0.5 rounded-full font-mono text-[10px] text-emerald-300">
                                +310% Engagement
                            </div>
                        </div>
                        <div class="space-y-1 px-1.5 pb-0.5">
                            <div class="orbital-card-tags font-mono text-[10px] text-slate-400 uppercase tracking-[0.14em]">
                                Web &bull; Data Viz &bull; Laravel &bull; Motion
                            </div>
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="orbital-card-title font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-white group-hover:text-neon-cyan transition-colors truncate">
                                    PulseFin Analytics
                                </h3>
                                <span class="project-card-arrow text-slate-400 group-hover:text-neon-cyan text-sm shrink-0">&#8599;</span>
                            </div>
                        </div>
                    </div>
                </button>

                <!-- Project 2: Aether Cloud Console -->
                <button type="button" data-orbit-card="1" data-cursor-label="EXPAND"
                   class="orbital-card project-card group block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded-[16px]">
                    <div data-orbit-frame class="orbital-frame rounded-[16px] border border-white/[0.12] bg-[#06070D]/88 backdrop-blur-md p-2 transition-[border-color,box-shadow,transform] duration-300 shadow-[0_24px_60px_rgba(0,0,0,0.92)] group-hover:border-sky-400/55 space-y-2.5">
                        <div class="relative aspect-video rounded-[11px] overflow-hidden border border-white/[0.08] bg-[#070709]">
                            <img src="/images/projects/project-cloud.jpg" alt="Aether Cloud Console Architecture" class="project-card-media w-full h-full object-cover" loading="lazy" />
                            <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent pointer-events-none"></div>
                            <span class="orbital-card-index hidden absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 border border-white/[0.10] font-mono text-[9px] text-sky-300">02</span>
                            <div class="orbital-card-metric absolute top-2.5 right-2.5 glass-pill px-2.5 py-0.5 rounded-full font-mono text-[10px] text-cyan-300">
                                350ms Load Time
                            </div>
                        </div>
                        <div class="space-y-1 px-1.5 pb-0.5">
                            <div class="orbital-card-tags font-mono text-[10px] text-slate-400 uppercase tracking-[0.14em]">
                                Systems &bull; UI/UX &bull; Architecture &bull; API
                            </div>
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="orbital-card-title font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-white group-hover:text-neon-cyan transition-colors truncate">
                                    Aether Cloud Console
                                </h3>
                                <span class="project-card-arrow text-slate-400 group-hover:text-neon-cyan text-sm shrink-0">&#8599;</span>
                            </div>
                        </div>
                    </div>
                </button>

                <!-- Project 3: Veloce Commerce -->
                <button type="button" data-orbit-card="2" data-cursor-label="EXPAND"
                   class="orbital-card project-card group block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded-[16px]">
                    <div data-orbit-frame class="orbital-frame rounded-[16px] border border-white/[0.12] bg-[#06070D]/88 backdrop-blur-md p-2 transition-[border-color,box-shadow,transform] duration-300 shadow-[0_24px_60px_rgba(0,0,0,0.92)] group-hover:border-sky-400/55 space-y-2.5">
                        <div class="relative aspect-video rounded-[11px] overflow-hidden border border-white/[0.08] bg-[#070709]">
                            <img src="/images/projects/project-commerce.jpg" alt="Veloce Commerce Storefront" class="project-card-media w-full h-full object-cover" loading="lazy" />
                            <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent pointer-events-none"></div>
                            <span class="orbital-card-index hidden absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 border border-white/[0.10] font-mono text-[9px] text-sky-300">03</span>
                            <div class="orbital-card-metric absolute top-2.5 right-2.5 glass-pill px-2.5 py-0.5 rounded-full font-mono text-[10px] text-amber-300">
                                4.8% Checkout Rate
                            </div>
                        </div>
                        <div class="space-y-1 px-1.5 pb-0.5">
                            <div class="orbital-card-tags font-mono text-[10px] text-slate-400 uppercase tracking-[0.14em]">
                                E-Commerce &bull; Checkout &bull; Speed &bull; SEO
                            </div>
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="orbital-card-title font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-white group-hover:text-neon-amber transition-colors truncate">
                                    Veloce Commerce
                                </h3>
                                <span class="project-card-arrow text-slate-400 group-hover:text-neon-amber text-sm shrink-0">&#8599;</span>
                            </div>
                        </div>
                    </div>
                </button>

                <!-- Project 4: Nexus AI Ops -->
                <button type="button" data-orbit-card="3" data-cursor-label="EXPAND"
                   class="orbital-card project-card group block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded-[16px]">
                    <div data-orbit-frame class="orbital-frame rounded-[16px] border border-white/[0.12] bg-[#06070D]/88 backdrop-blur-md p-2 transition-[border-color,box-shadow,transform] duration-300 shadow-[0_24px_60px_rgba(0,0,0,0.92)] group-hover:border-sky-400/55 space-y-2.5">
                        <div class="relative aspect-video rounded-[11px] overflow-hidden border border-white/[0.08] bg-[#070709]">
                            <img src="/images/projects/project-ai-ops.jpg" alt="Nexus AI Operations Pipeline" class="project-card-media w-full h-full object-cover" loading="lazy" />
                            <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent pointer-events-none"></div>
                            <span class="orbital-card-index hidden absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 border border-white/[0.10] font-mono text-[9px] text-sky-300">04</span>
                            <div class="orbital-card-metric absolute top-2.5 right-2.5 glass-pill px-2.5 py-0.5 rounded-full font-mono text-[10px] text-indigo-300">
                                -64% Manual Ops
                            </div>
                        </div>
                        <div class="space-y-1 px-1.5 pb-0.5">
                            <div class="orbital-card-tags font-mono text-[10px] text-slate-400 uppercase tracking-[0.14em]">
                                Automation &bull; Pipeline &bull; Full-Stack
                            </div>
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="orbital-card-title font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-white group-hover:text-neon-indigo transition-colors truncate">
                                    Nexus AI Ops
                                </h3>
                                <span class="project-card-arrow text-slate-400 group-hover:text-neon-indigo text-sm shrink-0">&#8599;</span>
                            </div>
                        </div>
                    </div>
                </button>

            </div>
        </div>
    </section>

</div>

<!-- Lower Sections Wrapper with Scroll-Lit Horizon Bands & Card Border Beams -->
<div id="horizon-flow-wrap" class="relative w-full overflow-x-clip">

    <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

        <!-- 4. HOW WE SHIP (Centered Resend-style Neon Emblem + Heading) -->
        <section id="process" class="horizon-section relative py-16 md:py-36 space-y-10 md:space-y-14">

            <div data-reveal="up" class="max-w-2xl mx-auto text-center space-y-4">
                <div class="resend-emblem-wrap mx-auto">
                    <div class="resend-emblem-aura bg-sky-500/30"></div>
                    <div class="resend-emblem" style="--emblem-glow: rgba(56, 189, 248, 0.44); --emblem-rim: rgba(56, 189, 248, 0.55); --emblem-shadow: rgba(56, 189, 248, 0.35);">
                        <!-- 3D-lit Stacked Kinetic Glass Planes -->
                        <svg class="relative z-10 w-20 h-20 md:w-24 md:h-24" viewBox="0 0 64 64" fill="none">
                            <defs>
                                <linearGradient id="proc-top" x1="12" y1="10" x2="52" y2="38" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#334155" />
                                    <stop offset="55%" stop-color="#1E293B" />
                                    <stop offset="100%" stop-color="#0B1120" />
                                </linearGradient>
                                <linearGradient id="proc-rim" x1="32" y1="14" x2="32" y2="54" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="rgba(255,255,255,0.45)" />
                                    <stop offset="60%" stop-color="rgba(56,189,248,0.6)" />
                                    <stop offset="100%" stop-color="#7DD3FC" />
                                </linearGradient>
                            </defs>
                            <!-- Bottom lit layer -->
                            <path d="M32 49L12 38L32 27L52 38L32 49Z" fill="#0B1324" stroke="#38BDF8" stroke-opacity="0.7" stroke-width="1.2" />
                            <!-- Middle layer -->
                            <path d="M32 41L12 30L32 19L52 30L32 41Z" fill="#131B2E" stroke="rgba(186,230,253,0.45)" stroke-width="1.1" />
                            <!-- Top 3D plane -->
                            <path d="M32 33L12 22L32 11L52 22L32 33Z" fill="url(#proc-top)" stroke="url(#proc-rim)" stroke-width="1.25" />
                            <ellipse cx="32" cy="49" rx="14" ry="3.5" fill="#38BDF8" fill-opacity="0.32" />
                        </svg>
                    </div>
                </div>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    How We Ship
                </h2>
                <p class="text-[#A1A8B8] text-base leading-relaxed">
                    From initial scope to production launch, every build follows a clear, predictable cadence.
                </p>
            </div>

            <div data-reveal="stagger" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-5">
                        <div class="flex items-center justify-between font-mono text-xs">
                            <span class="text-sky-300">01</span>
                            <span class="text-slate-500">DAY 1&ndash;2</span>
                        </div>
                        <div class="space-y-2.5">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Discovery</h3>
                            <p class="text-sm text-[#A1A8B8] leading-relaxed">
                                Align on goals, user flows, technical architecture, and an itemized launch roadmap with clear milestones.
                            </p>
                        </div>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Output: <span class="text-sky-300">Scope &amp; Architecture</span>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-5">
                        <div class="flex items-center justify-between font-mono text-xs">
                            <span class="text-sky-300">02</span>
                            <span class="text-slate-500">WEEK 1</span>
                        </div>
                        <div class="space-y-2.5">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Design &amp; Motion</h3>
                            <p class="text-sm text-[#A1A8B8] leading-relaxed">
                                Craft responsive layouts, glassmorphic interfaces, and smooth scroll choreography tuned for desktop and mobile.
                            </p>
                        </div>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Output: <span class="text-sky-300">Interactive Prototype</span>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay-2 rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-5">
                        <div class="flex items-center justify-between font-mono text-xs">
                            <span class="text-sky-300">03</span>
                            <span class="text-slate-500">WEEK 2&ndash;3</span>
                        </div>
                        <div class="space-y-2.5">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Full-Stack Build</h3>
                            <p class="text-sm text-[#A1A8B8] leading-relaxed">
                                Engineer clean Laravel routes, fast queries, SEO structure, and interactive components with automated testing.
                            </p>
                        </div>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Output: <span class="text-sky-300">Staging &amp; E2E Verified</span>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-5">
                        <div class="flex items-center justify-between font-mono text-xs">
                            <span class="text-sky-300">04</span>
                            <span class="text-slate-500">GO-LIVE</span>
                        </div>
                        <div class="space-y-2.5">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Launch &amp; Care</h3>
                            <p class="text-sm text-[#A1A8B8] leading-relaxed">
                                Zero-downtime deploy, automated backups, speed verification, and full Git repository ownership from day one.
                            </p>
                        </div>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Output: <span class="text-sky-300">Production + Handoff</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- 5. SPECIALIZED DIGITAL SERVICES -->
        <section id="services" class="horizon-section relative py-14 md:py-28 space-y-8 md:space-y-12">
        <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="space-y-3 max-w-2xl">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Specialized Digital Services
                </h2>
                <p class="text-[#A1A8B8] text-base leading-relaxed">
                    End-to-end engineering, UI/UX design, and optimization focused on traffic and conversion.
                </p>
            </div>
            <a href="/solutions" class="glass-pill px-4 py-2.5 rounded-xl text-xs font-mono text-white uppercase tracking-wider shrink-0 self-start md:self-auto">
                View Pricing Plans &rarr;
            </a>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Service 1 -->
            <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-indigo/10 border border-neon-indigo/25 flex items-center justify-center text-neon-indigo">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Website Development</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Custom, fast websites built with Laravel 10 and Tailwind CSS, tuned for responsiveness and SEO visibility.
                    </p>
                </div>
                <button type="button" onclick="selectService('Website Development')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-indigo border border-white/[0.08] hover:border-neon-indigo text-slate-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all">
                    Enquire For Web Dev &rarr;
                </button>
            </div>

            <!-- Service 2 -->
            <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-cyan/10 border border-neon-cyan/25 flex items-center justify-center text-neon-cyan">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">App Development</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Native and cross-platform iOS &amp; Android apps powered by clean REST APIs and real-time notifications.
                    </p>
                </div>
                <button type="button" onclick="selectService('App Development')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-cyan border border-white/[0.08] hover:border-neon-cyan text-slate-200 hover:text-[#000000] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For App Dev &rarr;
                </button>
            </div>

            <!-- Service 3 -->
            <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay-2 rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-amber/10 border border-neon-amber/25 flex items-center justify-center text-neon-amber">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">UI/UX &amp; Motion Design</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Interactive prototypes, glassmorphic design systems, and smooth scroll animations tailored for clarity.
                    </p>
                </div>
                <button type="button" onclick="selectService('UI/UX Design')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-amber border border-white/[0.08] hover:border-neon-amber text-slate-200 hover:text-[#000000] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For UI/UX &rarr;
                </button>
            </div>

            <!-- Service 4 -->
            <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-indigo/10 border border-neon-indigo/25 flex items-center justify-center text-neon-indigo">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">E-Commerce Systems</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        High-converting storefronts with streamlined one-page checkouts, payment gateways, and inventory syncing.
                    </p>
                </div>
                <button type="button" onclick="selectService('E-Commerce Website Development')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-indigo border border-white/[0.08] hover:border-neon-indigo text-slate-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all">
                    Enquire For E-Commerce &rarr;
                </button>
            </div>

            <!-- Service 5 -->
            <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay-2 rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-cyan/10 border border-neon-cyan/25 flex items-center justify-center text-neon-cyan">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Brand &amp; Visual Systems</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Vector brand marks, custom product mockups, and cohesive visual identity systems for digital clarity.
                    </p>
                </div>
                <button type="button" onclick="selectService('Logo and Graphic Design')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-cyan border border-white/[0.08] hover:border-neon-cyan text-slate-200 hover:text-[#000000] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For Branding &rarr;
                </button>
            </div>

            <!-- Service 6 -->
            <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-amber/10 border border-neon-amber/25 flex items-center justify-center text-neon-amber">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">SEO &amp; Conversion Growth</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Technical SEO audits, Core Web Vitals optimization, and funnel tracking that turn visits into leads.
                    </p>
                </div>
                <button type="button" onclick="selectService('SEO & Digital Marketing')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-amber border border-white/[0.08] hover:border-neon-amber text-slate-200 hover:text-[#000000] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For SEO &rarr;
                </button>
            </div>

            <!-- Service 7 Full Width Managed Care -->
            <div data-reveal-item class="lg:col-span-3 glass-panel glass-spotlight border-beam rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div class="space-y-3 max-w-2xl">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">Website Maintenance &amp; Managed Support</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Continuous uptime monitoring, automated database backups, security patching, and speed tuning so your site stays fast and reliable.
                    </p>
                </div>
                <button type="button" onclick="selectService('Website Maintenance')" class="glass-pill px-6 py-3 rounded-xl text-xs font-mono font-semibold text-white uppercase tracking-wider whitespace-nowrap self-start md:self-center">
                    Enquire For Care Plan &rarr;
                </button>
            </div>
        </div>
    </section>

        <!-- 6. CUSTOM ADMIN SYSTEMS SHOWCASE (Centered 3D Emblem + 3-Tab Interactive Command Center) -->
        <section id="admin-showcase" class="horizon-section relative py-14 md:py-28 space-y-8 md:space-y-12">
            <div data-reveal="up" class="max-w-2xl mx-auto text-center space-y-4">
                <div class="resend-emblem-wrap mx-auto">
                    <div class="resend-emblem-aura bg-sky-500/28"></div>
                    <div class="resend-emblem" style="--emblem-glow: rgba(56, 189, 248, 0.44); --emblem-rim: rgba(56, 189, 248, 0.55); --emblem-shadow: rgba(56, 189, 248, 0.35);">
                        <!-- 3D-lit Command Center Grid Sculpture -->
                        <svg class="relative z-10 w-20 h-20 md:w-24 md:h-24" viewBox="0 0 64 64" fill="none">
                            <defs>
                                <linearGradient id="cmd-panel" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#334155" />
                                    <stop offset="55%" stop-color="#111827" />
                                    <stop offset="100%" stop-color="#090D16" />
                                </linearGradient>
                            </defs>
                            <rect x="11" y="13" width="42" height="38" rx="7" fill="url(#cmd-panel)" stroke="rgba(255,255,255,0.28)" stroke-width="1.2" />
                            <rect x="16" y="19" width="14" height="11" rx="2.5" fill="#0F172A" stroke="#38BDF8" stroke-opacity="0.65" stroke-width="1" />
                            <rect x="34" y="19" width="14" height="11" rx="2.5" fill="#0F172A" stroke="rgba(255,255,255,0.22)" stroke-width="1" />
                            <rect x="16" y="34" width="32" height="11" rx="2.5" fill="#0B1220" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1" />
                            <path d="M21 40L26 37L31 41L38 36L43 38" stroke="#7DD3FC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>
                </div>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Custom Admin Systems Built for Operators
                </h2>
                <p class="text-[#A1A8B8] text-base leading-relaxed">
                    Beyond public storefronts, we engineer tailored back-office dashboards for live revenue telemetry, SKU inventory control, and customer lifecycle management.
                </p>
            </div>

            <div data-reveal="up" class="glass-panel border-beam rounded-3xl overflow-hidden">
                <!-- Window Header & Interactive Module Tabs -->
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/[0.08] bg-[#040508]/90">
                    <div class="flex items-center gap-3">
                        <div class="flex items-center gap-1.5">
                            <span class="w-2.5 h-2.5 rounded-full bg-white/15"></span>
                            <span class="w-2.5 h-2.5 rounded-full bg-white/15"></span>
                            <span class="w-2.5 h-2.5 rounded-full bg-white/15"></span>
                        </div>
                        <span class="font-mono text-[11px] text-slate-400 tracking-wider uppercase">Info IGA · Operations Suite</span>
                    </div>

                    <div class="flex flex-wrap items-center gap-1.5">
                        <button type="button" data-admin-tab="overview" data-active="true"
                            class="admin-tab-btn px-3.5 py-1.5 rounded-xl border border-sky-400/50 bg-sky-500/15 text-white font-mono text-[11px] transition-all cursor-pointer">
                            01 &middot; Store Overview
                        </button>
                        <button type="button" data-admin-tab="catalog" data-active="false"
                            class="admin-tab-btn px-3.5 py-1.5 rounded-xl border border-white/[0.09] bg-white/[0.03] text-slate-400 hover:text-white font-mono text-[11px] transition-all cursor-pointer">
                            02 &middot; Product Catalog
                        </button>
                        <button type="button" data-admin-tab="customers" data-active="false"
                            class="admin-tab-btn px-3.5 py-1.5 rounded-xl border border-white/[0.09] bg-white/[0.03] text-slate-400 hover:text-white font-mono text-[11px] transition-all cursor-pointer">
                            03 &middot; Customer Directory
                        </button>
                    </div>
                </div>

                <!-- Scaled Desktop Viewport on Mobile so Whole Dashboard is Visible at Once -->
                <div id="admin-scale-viewport" class="relative w-full overflow-hidden">
                    <div id="admin-scale-canvas" class="w-[820px] md:w-full origin-top-left">

                        <!-- Panel 1: Store Performance Overview -->
                        <div data-admin-panel="overview" class="p-6 sm:p-8 space-y-6">
                            <div class="flex items-center justify-between gap-4">
                                <div>
                                    <div class="flex items-center gap-2.5">
                                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-white">Store Performance Overview</h3>
                                        <span class="shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 font-mono text-[10px] text-emerald-300">&bull; LIVE</span>
                                    </div>
                                    <p class="text-xs text-slate-400 mt-0.5">Monitor sales, fulfillment pipelines, inventory stock levels, and customer orders.</p>
                                </div>
                                <div class="flex items-center gap-2 font-mono text-[10px] shrink-0">
                                    <span class="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-400">7 Days</span>
                                    <span class="px-2.5 py-1 rounded-lg bg-neon-indigo/25 border border-neon-indigo/50 text-white">30 Days</span>
                                    <span class="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300">Currency: INR (&#8377;)</span>
                                </div>
                            </div>

                            <!-- 4 KPI Telemetry Cards -->
                            <div class="grid grid-cols-4 gap-4">
                        <div class="rounded-2xl border border-white/[0.08] bg-[#040509]/90 p-4 space-y-2">
                            <div class="flex items-center justify-between font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                                <span>Total Store Revenue</span>
                                <span class="w-6 h-6 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 flex items-center justify-center">$</span>
                            </div>
                            <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">&#8377;999.96</div>
                            <div class="font-mono text-[11px] text-emerald-400">+Active <span class="text-slate-500">lifetime captured</span></div>
                        </div>

                        <div class="rounded-2xl border border-white/[0.08] bg-[#040509]/90 p-4 space-y-2">
                            <div class="flex items-center justify-between font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                                <span>Period Sales (30d)</span>
                                <span class="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center">&#8599;</span>
                            </div>
                            <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-emerald-300">&#8377;0.00</div>
                            <div class="font-mono text-[11px] text-slate-400">0 orders in selected window</div>
                        </div>

                        <div class="rounded-2xl border border-white/[0.08] bg-[#040509]/90 p-4 space-y-2">
                            <div class="flex items-center justify-between font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                                <span>Total Orders</span>
                                <span class="w-6 h-6 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-300 flex items-center justify-center">#</span>
                            </div>
                            <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">4</div>
                            <div class="font-mono text-[11px] text-sky-300">0 <span class="text-slate-500">in pipeline</span></div>
                        </div>

                        <div class="rounded-2xl border border-white/[0.08] bg-[#040509]/90 p-4 space-y-2">
                            <div class="flex items-center justify-between font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                                <span>Average Order Value</span>
                                <span class="w-6 h-6 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-300 flex items-center justify-center">&#10022;</span>
                            </div>
                            <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-indigo-300">&#8377;249.99</div>
                            <div class="font-mono text-[11px] text-slate-500">Avg customer spend</div>
                        </div>
                    </div>

                    <!-- Fulfillment Pipeline + Payment Channels -->
                    <div class="grid grid-cols-12 gap-4">
                        <div class="col-span-7 rounded-2xl border border-white/[0.08] bg-[#040509]/90 p-5 space-y-4">
                            <div class="flex items-center justify-between">
                                <h4 class="font-[family-name:var(--font-display)] font-semibold text-sm text-white">Order Fulfillment Pipeline</h4>
                                <span class="font-mono text-[11px] text-indigo-300">6 Stages Synced</span>
                            </div>
                            <div class="grid grid-cols-3 gap-3 font-mono">
                                <div class="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                                    <div class="text-base font-bold text-white">0</div>
                                    <div class="text-[10px] text-amber-400 mt-0.5">UNPAID</div>
                                </div>
                                <div class="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                                    <div class="text-base font-bold text-white">0</div>
                                    <div class="text-[10px] text-indigo-300 mt-0.5">PAID</div>
                                </div>
                                <div class="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                                    <div class="text-base font-bold text-white">0</div>
                                    <div class="text-[10px] text-violet-300 mt-0.5">PROCESSING</div>
                                </div>
                                <div class="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                                    <div class="text-base font-bold text-white">0</div>
                                    <div class="text-[10px] text-sky-300 mt-0.5">SHIPPED</div>
                                </div>
                                <div class="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3">
                                    <div class="text-base font-bold text-white">4</div>
                                    <div class="text-[10px] text-emerald-400 mt-0.5">DELIVERED</div>
                                </div>
                                <div class="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                                    <div class="text-base font-bold text-white">0</div>
                                    <div class="text-[10px] text-rose-400 mt-0.5">CANCELLED</div>
                                </div>
                            </div>
                        </div>

                        <div class="col-span-5 rounded-2xl border border-white/[0.08] bg-[#040509]/90 p-5 flex flex-col justify-between space-y-4">
                            <div class="flex items-center justify-between">
                                <h4 class="font-[family-name:var(--font-display)] font-semibold text-sm text-white">Payment Channels</h4>
                                <span class="font-mono text-[11px] text-slate-400">By Share</span>
                            </div>
                            <div class="space-y-2.5 font-mono text-xs">
                                <div class="flex items-center justify-between">
                                    <span class="text-slate-300">COD</span>
                                    <span class="text-sky-300">&#8377;999.96 (100%)</span>
                                </div>
                                <div class="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                                    <div class="h-full w-full bg-gradient-to-r from-neon-indigo to-neon-cyan rounded-full"></div>
                                </div>
                                <p class="text-[11px] font-sans text-slate-400 pt-1">
                                    Supports Razorpay, Stripe, UPI, and Cash on Delivery telemetry out of the box.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Panel 2: Product & Inventory Catalog -->
                <div data-admin-panel="catalog" class="hidden p-5 sm:p-8 space-y-5">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                            <span class="px-3 py-1 rounded-full bg-neon-indigo text-white font-semibold">All Products 12</span>
                            <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-emerald-300">&bull; Active Live</span>
                            <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-amber-300">&bull; Drafts</span>
                            <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-400">Archived</span>
                        </div>
                        <span class="font-mono text-[11px] text-slate-400">SKU Search &bull; Bulk Status &bull; Multi-Currency</span>
                    </div>

                    <div class="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#040509]/90">
                        <table class="w-full text-left border-collapse min-w-[640px]">
                            <thead>
                                <tr class="border-b border-white/[0.07] font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <th class="py-3 px-4">Product Title &amp; SKU</th>
                                    <th class="py-3 px-4">Type</th>
                                    <th class="py-3 px-4">Pricing (INR)</th>
                                    <th class="py-3 px-4">Status</th>
                                    <th class="py-3 px-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-white/[0.06] text-xs">
                                <tr class="hover:bg-white/[0.02]">
                                    <td class="py-3.5 px-4">
                                        <div class="font-semibold text-white">High-Rise Pleated Tailored Black Pants</div>
                                        <div class="font-mono text-[10px] text-slate-400 mt-0.5">SKU: PRD-TY8WKEAQ &middot; <span class="text-indigo-300">Men's Collection</span></div>
                                    </td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">SIMPLE</span></td>
                                    <td class="py-3.5 px-4 font-mono"><div class="text-white font-semibold">&#8377;280.00</div><div class="text-[10px] text-slate-500 line-through">&#8377;240.00</div></td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">Active</span></td>
                                    <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-400">Edit &middot; Clone</td>
                                </tr>
                                <tr class="hover:bg-white/[0.02]">
                                    <td class="py-3.5 px-4">
                                        <div class="font-semibold text-white">Monogram Silk-Cotton Fitted Black Shirt</div>
                                        <div class="font-mono text-[10px] text-slate-400 mt-0.5">SKU: PRD-UEXIEFVJ &middot; <span class="text-indigo-300">Luxora Atelier</span></div>
                                    </td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">SIMPLE</span></td>
                                    <td class="py-3.5 px-4 font-mono"><div class="text-white font-semibold">&#8377;195.00</div><div class="text-[10px] text-slate-500 line-through">&#8377;160.00</div></td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">Active</span></td>
                                    <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-400">Edit &middot; Clone</td>
                                </tr>
                                <tr class="hover:bg-white/[0.02]">
                                    <td class="py-3.5 px-4">
                                        <div class="font-semibold text-white">Satin-Lapel Tailored Dinner Jacket</div>
                                        <div class="font-mono text-[10px] text-slate-400 mt-0.5">SKU: PRD-R6GGPZWI &middot; <span class="text-indigo-300">Men's Collection</span></div>
                                    </td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">SIMPLE</span></td>
                                    <td class="py-3.5 px-4 font-mono"><div class="text-white font-semibold">&#8377;750.00</div><div class="text-[10px] text-slate-500 line-through">&#8377;640.00</div></td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">Active</span></td>
                                    <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-400">Edit &middot; Clone</td>
                                </tr>
                                <tr class="hover:bg-white/[0.02]">
                                    <td class="py-3.5 px-4">
                                        <div class="font-semibold text-white">Diamond Pendant Necklace</div>
                                        <div class="font-mono text-[10px] text-slate-400 mt-0.5">SKU: PRD-PF6RUQ05 &middot; <span class="text-indigo-300">Fine Jewelry</span></div>
                                    </td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">SIMPLE</span></td>
                                    <td class="py-3.5 px-4 font-mono"><div class="text-white font-semibold">&#8377;1,400.00</div><div class="text-[10px] text-slate-500 line-through">&#8377;1,250.00</div></td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">Active</span></td>
                                    <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-400">Edit &middot; Clone</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Panel 3: Customer Directory & Lifecycle -->
                <div data-admin-panel="customers" class="hidden p-5 sm:p-8 space-y-5">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Customer Directory &amp; Access Control</h3>
                            <p class="text-xs text-slate-400 mt-0.5">Track lifetime spend, order history, and account status with instant profile drill-down.</p>
                        </div>
                        <span class="font-mono text-[11px] text-sky-300">RBAC + Audit Ready</span>
                    </div>

                    <div class="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#040509]/90">
                        <table class="w-full text-left border-collapse min-w-[640px]">
                            <thead>
                                <tr class="border-b border-white/[0.07] font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <th class="py-3 px-4">Customer Profile</th>
                                    <th class="py-3 px-4">Contact Information</th>
                                    <th class="py-3 px-4">Orders &amp; Spend</th>
                                    <th class="py-3 px-4">Account Status</th>
                                    <th class="py-3 px-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-white/[0.06] text-xs">
                                <tr class="hover:bg-white/[0.02]">
                                    <td class="py-3.5 px-4 flex items-center gap-3">
                                        <span class="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/35 text-indigo-300 font-semibold flex items-center justify-center shrink-0">E</span>
                                        <div><div class="font-semibold text-white">Emily Davis</div><div class="font-mono text-[10px] text-slate-500">ID: #4</div></div>
                                    </td>
                                    <td class="py-3.5 px-4 font-mono text-[11px] text-slate-300">emily.davis@example.com<div class="text-[10px] text-slate-500">+15550192837</div></td>
                                    <td class="py-3.5 px-4 font-mono"><div class="text-white font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">&bull; ACTIVE ACCOUNT</span></td>
                                    <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-neon-indigo/25 border border-neon-indigo/40 text-indigo-200 font-mono text-[10px]">View Profile</span></td>
                                </tr>
                                <tr class="hover:bg-white/[0.02]">
                                    <td class="py-3.5 px-4 flex items-center gap-3">
                                        <span class="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/35 text-indigo-300 font-semibold flex items-center justify-center shrink-0">M</span>
                                        <div><div class="font-semibold text-white">Michael Brown</div><div class="font-mono text-[10px] text-slate-500">ID: #3</div></div>
                                    </td>
                                    <td class="py-3.5 px-4 font-mono text-[11px] text-slate-300">michael.b@example.com<div class="text-[10px] text-slate-500">+15550192836</div></td>
                                    <td class="py-3.5 px-4 font-mono"><div class="text-white font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300">&bull; SUSPENDED</span></td>
                                    <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-neon-indigo/25 border border-neon-indigo/40 text-indigo-200 font-mono text-[10px]">View Profile</span></td>
                                </tr>
                                <tr class="hover:bg-white/[0.02]">
                                    <td class="py-3.5 px-4 flex items-center gap-3">
                                        <span class="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/35 text-indigo-300 font-semibold flex items-center justify-center shrink-0">S</span>
                                        <div><div class="font-semibold text-white">Sarah Jenkins</div><div class="font-mono text-[10px] text-slate-500">ID: #2</div></div>
                                    </td>
                                    <td class="py-3.5 px-4 font-mono text-[11px] text-slate-300">sarah.j@example.com<div class="text-[10px] text-slate-500">+15550192835</div></td>
                                    <td class="py-3.5 px-4 font-mono"><div class="text-white font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">&bull; ACTIVE ACCOUNT</span></td>
                                    <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-neon-indigo/25 border border-neon-indigo/40 text-indigo-200 font-mono text-[10px]">View Profile</span></td>
                                </tr>
                                <tr class="hover:bg-white/[0.02]">
                                    <td class="py-3.5 px-4 flex items-center gap-3">
                                        <span class="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/35 text-indigo-300 font-semibold flex items-center justify-center shrink-0">J</span>
                                        <div><div class="font-semibold text-white">John Doe</div><div class="font-mono text-[10px] text-slate-500">ID: #1</div></div>
                                    </td>
                                    <td class="py-3.5 px-4 font-mono text-[11px] text-slate-300">john.doe@example.com<div class="text-[10px] text-slate-500">+15550192834</div></td>
                                    <td class="py-3.5 px-4 font-mono"><div class="text-white font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                    <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">&bull; ACTIVE ACCOUNT</span></td>
                                    <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-neon-indigo/25 border border-neon-indigo/40 text-indigo-200 font-mono text-[10px]">View Profile</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 7. TECHNOLOGIES & STACK MATRIX (Left-Aligned) -->
        <section id="technologies" class="horizon-section relative py-16 md:py-36 space-y-10 md:space-y-14">
            <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div class="space-y-3 max-w-2xl">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                        Modern Technologies Behind Every Build
                    </h2>
                    <p class="text-[#A1A8B8] text-base leading-relaxed">
                        Proven frameworks, databases, and cloud infrastructure engineered for speed, maintainability, and scale.
                    </p>
                </div>
                <a href="/solutions" class="inline-flex items-center gap-2 text-xs font-mono text-sky-400 hover:text-white transition-colors uppercase tracking-wider shrink-0">
                    <span>Explore Architecture</span>
                    <span>&rarr;</span>
                </a>
            </div>

            <div data-reveal="stagger" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <!-- Frontend -->
                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Frontend</h3>
                            <span class="font-mono text-[10px] text-sky-400 uppercase tracking-widest">01</span>
                        </div>
                        <p class="text-xs text-[#A1A8B8] leading-relaxed">
                            Responsive interfaces, WebGL scenes, and GPU-composited scroll motion built for instant interaction.
                        </p>
                        <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-300 pt-1">
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">React &amp; Next.js</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Tailwind v4</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Three.js / WebGL</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">GSAP + Lenis</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">TypeScript</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Vite</span>
                        </div>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Target: <span class="text-sky-300">60 FPS &middot; Sub-400ms FCP</span>
                    </div>
                </div>

                <!-- Backend -->
                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Backend</h3>
                            <span class="font-mono text-[10px] text-sky-400 uppercase tracking-widest">02</span>
                        </div>
                        <p class="text-xs text-[#A1A8B8] leading-relaxed">
                            Modular server architectures, clean REST APIs, role-based access, and queued background jobs.
                        </p>
                        <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-300 pt-1">
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Laravel 10 / 11</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">PHP 8.2+</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Node.js &amp; NestJS</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Python / FastAPI</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">REST &amp; Webhooks</span>
                        </div>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Security: <span class="text-sky-300">RBAC &middot; Hardened APIs</span>
                    </div>
                </div>

                <!-- Data & CMS -->
                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Data &amp; CMS</h3>
                            <span class="font-mono text-[10px] text-sky-400 uppercase tracking-widest">03</span>
                        </div>
                        <p class="text-xs text-[#A1A8B8] leading-relaxed">
                            Indexed relational databases, in-memory caching, and flexible storefront or content engines.
                        </p>
                        <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-300 pt-1">
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">MySQL 8</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">PostgreSQL</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Redis Cache</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Shopify</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">WooCommerce</span>
                        </div>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Storage: <span class="text-sky-300">Indexed &middot; Query-Tuned</span>
                    </div>
                </div>

                <!-- Cloud & AI -->
                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Cloud &amp; AI</h3>
                            <span class="font-mono text-[10px] text-sky-400 uppercase tracking-widest">04</span>
                        </div>
                        <p class="text-xs text-[#A1A8B8] leading-relaxed">
                            Automated CI/CD pipelines, edge CDN delivery, payment gateways, and AI workflow automation.
                        </p>
                        <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-300 pt-1">
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">AWS &amp; Cloudflare</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Docker &amp; CI/CD</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">OpenAI API</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">Stripe &amp; Razorpay</span>
                            <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08]">GitHub Actions</span>
                        </div>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Deploy: <span class="text-sky-300">Zero-Downtime &middot; Automated</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- 8. WHY BUILD WITH US / GUARANTEES (Centered 3D Emblem + Heading) -->
        <section id="why-us" class="horizon-section relative py-16 md:py-36 space-y-10 md:space-y-14">
            <div data-reveal="up" class="max-w-2xl mx-auto text-center space-y-4">
                <div class="resend-emblem-wrap mx-auto">
                    <div class="resend-emblem-aura bg-sky-500/30"></div>
                    <div class="resend-emblem" style="--emblem-glow: rgba(56, 189, 248, 0.46); --emblem-rim: rgba(125, 211, 252, 0.65); --emblem-shadow: rgba(14, 165, 233, 0.38);">
                        <!-- 3D-lit Obsidian Precision Shield Sculpture -->
                        <svg class="relative z-10 w-20 h-20 md:w-24 md:h-24" viewBox="0 0 64 64" fill="none">
                            <defs>
                                <linearGradient id="shield-face" x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#475569" />
                                    <stop offset="48%" stop-color="#1E293B" />
                                    <stop offset="100%" stop-color="#0B1324" />
                                </linearGradient>
                                <linearGradient id="shield-core" x1="32" y1="20" x2="32" y2="44" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#7DD3FC" />
                                    <stop offset="100%" stop-color="#0284C7" />
                                </linearGradient>
                            </defs>
                            <path d="M32 10L50 17.5V31.5C50 42.5 42.2 50.8 32 54C21.8 50.8 14 42.5 14 31.5V17.5L32 10Z" fill="url(#shield-face)" stroke="rgba(186,230,253,0.45)" stroke-width="1.2" />
                            <path d="M32 17L43 21.5V31C43 38.2 38.2 43.8 32 46.2C25.8 43.8 21 38.2 21 31V21.5L32 17Z" fill="#090F1D" stroke="#38BDF8" stroke-opacity="0.65" stroke-width="1.1" />
                            <circle cx="32" cy="31" r="5" fill="url(#shield-core)" />
                            <circle cx="32" cy="31" r="9.5" stroke="#7DD3FC" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2.5 2.5" />
                        </svg>
                    </div>
                </div>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Built for Speed, Security &amp; Ownership
                </h2>
                <p class="text-[#A1A8B8] text-base leading-relaxed">
                    Every engagement includes clean architecture, transparent milestones, and full source-code ownership from day one.
                </p>
            </div>

            <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <span class="font-mono text-xs text-sky-400 block">01 &middot; PERFORMANCE</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Fast &amp; SEO-Ready</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            Engineered for sub-second loads, clean semantic HTML, and Core Web Vitals so your site ranks higher and converts more visitors.
                        </p>
                    </div>
                    <ul class="space-y-2 pt-4 border-t border-white/[0.06] text-xs text-slate-300 font-mono">
                        <li class="flex items-center gap-2"><span class="text-sky-400">&bull;</span><span>Route &amp; asset pre-bundling</span></li>
                        <li class="flex items-center gap-2"><span class="text-sky-400">&bull;</span><span>Structured metadata &amp; sitemaps</span></li>
                    </ul>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <span class="font-mono text-xs text-sky-400 block">02 &middot; ARCHITECTURE</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Secure &amp; Scalable</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            Hardened Laravel &amp; cloud foundations with role-based access, indexed queries, and clean APIs ready to scale with traffic.
                        </p>
                    </div>
                    <ul class="space-y-2 pt-4 border-t border-white/[0.06] text-xs text-slate-300 font-mono">
                        <li class="flex items-center gap-2"><span class="text-sky-400">&bull;</span><span>CSRF, validation &amp; RBAC guards</span></li>
                        <li class="flex items-center gap-2"><span class="text-sky-400">&bull;</span><span>Playwright E2E verified flows</span></li>
                    </ul>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <span class="font-mono text-xs text-sky-400 block">03 &middot; PARTNERSHIP</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">100% Code Ownership</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            Clear weekly demos, zero vendor lock-in, full Git repository handoff, and optional post-launch care retainers.
                        </p>
                    </div>
                    <ul class="space-y-2 pt-4 border-t border-white/[0.06] text-xs text-slate-300 font-mono">
                        <li class="flex items-center gap-2"><span class="text-sky-400">&bull;</span><span>Direct GitHub repo &amp; docs handoff</span></li>
                        <li class="flex items-center gap-2"><span class="text-sky-400">&bull;</span><span>24h direct engineering support</span></li>
                    </ul>
                </div>
            </div>
        </section>

        <!-- 9. INDUSTRIES WE SERVE (Left-Aligned) -->
        <section id="industries" class="horizon-section relative py-16 md:py-36 space-y-10 md:space-y-14">
            <div data-reveal="up" class="max-w-2xl space-y-3">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Industries We Build For
                </h2>
                <p class="text-[#A1A8B8] text-base leading-relaxed">
                    Domain-tailored web platforms, customer portals, and commerce systems across high-growth verticals.
                </p>
            </div>

            <div data-reveal="stagger" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 md:p-7 flex flex-col justify-between space-y-5">
                    <div class="space-y-2.5">
                        <div class="font-mono text-[11px] text-sky-400 uppercase tracking-wider">SaaS &amp; Startups</div>
                        <h3 class="font-[family-name:var(--font-display)] font-semibold text-lg text-white">MVPs &amp; Product Dashboards</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">Interactive marketing sites, onboarding flows, and multi-tenant web applications engineered to launch fast.</p>
                    </div>
                    <div class="pt-3 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Builds: <span class="text-slate-200">SaaS Portals &middot; Waitlists &middot; Billing</span>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 md:p-7 flex flex-col justify-between space-y-5">
                    <div class="space-y-2.5">
                        <div class="font-mono text-[11px] text-sky-400 uppercase tracking-wider">E-Commerce &amp; Retail</div>
                        <h3 class="font-[family-name:var(--font-display)] font-semibold text-lg text-white">Storefronts &amp; Inventory Ops</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">High-converting catalogs, one-page checkouts, and custom back-office admin panels for live SKU control.</p>
                    </div>
                    <div class="pt-3 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Builds: <span class="text-slate-200">D2C Stores &middot; Checkout &middot; Order Ops</span>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 md:p-7 flex flex-col justify-between space-y-5">
                    <div class="space-y-2.5">
                        <div class="font-mono text-[11px] text-sky-400 uppercase tracking-wider">Healthcare</div>
                        <h3 class="font-[family-name:var(--font-display)] font-semibold text-lg text-white">Clinics &amp; Patient Portals</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">Appointment booking workflows, doctor directories, and structured patient intake with clear accessibility.</p>
                    </div>
                    <div class="pt-3 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Builds: <span class="text-slate-200">Booking Flows &middot; Clinic Portals</span>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 md:p-7 flex flex-col justify-between space-y-5">
                    <div class="space-y-2.5">
                        <div class="font-mono text-[11px] text-sky-400 uppercase tracking-wider">Finance &amp; FinTech</div>
                        <h3 class="font-[family-name:var(--font-display)] font-semibold text-lg text-white">Telemetry &amp; Client Portals</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">Real-time reporting dashboards, interactive ROI calculators, and audit-ready role controls.</p>
                    </div>
                    <div class="pt-3 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Builds: <span class="text-slate-200">Analytics UI &middot; Audit Dashboards</span>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 md:p-7 flex flex-col justify-between space-y-5">
                    <div class="space-y-2.5">
                        <div class="font-mono text-[11px] text-sky-400 uppercase tracking-wider">Real Estate</div>
                        <h3 class="font-[family-name:var(--font-display)] font-semibold text-lg text-white">Property &amp; Lead Engines</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">Filterable listing portals, interactive project showcases, and CRM-connected lead capture funnels.</p>
                    </div>
                    <div class="pt-3 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Builds: <span class="text-slate-200">Listing Search &middot; Lead Routing</span>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 md:p-7 flex flex-col justify-between space-y-5">
                    <div class="space-y-2.5">
                        <div class="font-mono text-[11px] text-sky-400 uppercase tracking-wider">Education &amp; Travel</div>
                        <h3 class="font-[family-name:var(--font-display)] font-semibold text-lg text-white">Booking &amp; Learning Systems</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">Course hubs, reservation engines, and automated payment &amp; notification pipelines.</p>
                    </div>
                    <div class="pt-3 border-t border-white/[0.06] font-mono text-[11px] text-slate-400">
                        Builds: <span class="text-slate-200">LMS Hubs &middot; Reservation Flows</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- 10. CLIENT TESTIMONIALS (Centered Resend-style Neon Emblem + Heading) -->
        <section id="testimonials" class="horizon-section relative py-14 md:py-28 space-y-8 md:space-y-12">

            <div data-reveal="up" class="max-w-2xl mx-auto text-center space-y-4">
                <div class="resend-emblem-wrap mx-auto">
                    <div class="resend-emblem-aura bg-emerald-500/26"></div>
                    <div class="resend-emblem" style="--emblem-glow: rgba(16, 185, 129, 0.40); --emblem-rim: rgba(52, 211, 153, 0.55); --emblem-shadow: rgba(16, 185, 129, 0.34);">
                        <!-- 3D-lit Faceted Dark Chrome Sphere / Orb (zero checkmark icon) -->
                        <svg class="relative z-10 w-20 h-20 md:w-24 md:h-24" viewBox="0 0 64 64" fill="none">
                            <defs>
                                <radialGradient id="orb-body" cx="38%" cy="28%" r="68%">
                                    <stop offset="0%" stop-color="#475569" />
                                    <stop offset="42%" stop-color="#1E293B" />
                                    <stop offset="82%" stop-color="#090D16" />
                                    <stop offset="100%" stop-color="#10B981" stop-opacity="0.65" />
                                </radialGradient>
                            </defs>
                            <circle cx="32" cy="31" r="19" fill="url(#orb-body)" stroke="rgba(255,255,255,0.22)" stroke-width="1.1" />
                            <ellipse cx="32" cy="31" rx="19" ry="7.5" transform="rotate(-18 32 31)" stroke="rgba(167,243,208,0.45)" stroke-width="1" />
                            <ellipse cx="32" cy="31" rx="19" ry="7.5" transform="rotate(24 32 31)" stroke="rgba(255,255,255,0.20)" stroke-width="0.9" />
                            <path d="M19 44C23 48.5 41 48.5 45 44" stroke="#34D399" stroke-width="2" stroke-linecap="round" stroke-opacity="0.8" />
                        </svg>
                    </div>
                </div>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Trusted by Teams Who Ship Fast
                </h2>
                <p class="text-[#A1A8B8] text-base leading-relaxed">
                    Measurable results from founders and product leads we have partnered with.
                </p>
            </div>

            <div data-reveal="stagger" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft rounded-3xl p-6 md:p-7 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between font-mono text-[11px]">
                            <span class="text-slate-400 uppercase tracking-wider">PulseFin Analytics</span>
                            <span class="glass-pill px-2.5 py-0.5 rounded-full text-emerald-300">+310% Engagement</span>
                        </div>
                        <p class="text-sm sm:text-base text-[#D7DCE7] leading-relaxed">
                            &ldquo;Info IGA rebuilt our heavy dashboard from scratch. Queries dropped under 120ms and users actually explore our live analytics now.&rdquo;
                        </p>
                    </div>
                    <div class="pt-4 border-t border-white/[0.07]">
                        <div class="text-sm font-semibold text-white">Elena Vance</div>
                        <div class="font-mono text-[11px] text-slate-500">Head of Product</div>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay rounded-3xl p-6 md:p-7 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between font-mono text-[11px]">
                            <span class="text-slate-400 uppercase tracking-wider">Veloce Commerce</span>
                            <span class="glass-pill px-2.5 py-0.5 rounded-full text-amber-300">4.8% Checkout Rate</span>
                        </div>
                        <p class="text-sm sm:text-base text-[#D7DCE7] leading-relaxed">
                            &ldquo;Our previous store felt sluggish on mobile. Their custom checkout flow and motion polish paid for the project within the first month.&rdquo;
                        </p>
                    </div>
                    <div class="pt-4 border-t border-white/[0.07]">
                        <div class="text-sm font-semibold text-white">Marcus Thorne</div>
                        <div class="font-mono text-[11px] text-slate-500">Co-Founder</div>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay-2 rounded-3xl p-6 md:p-7 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between font-mono text-[11px]">
                            <span class="text-slate-400 uppercase tracking-wider">Nexus AI Ops</span>
                            <span class="glass-pill px-2.5 py-0.5 rounded-full text-cyan-300">-64% Manual Ops</span>
                        </div>
                        <p class="text-sm sm:text-base text-[#D7DCE7] leading-relaxed">
                            &ldquo;Clean code, zero hand-holding, and clear weekly milestones. They turned a messy internal workflow into a calm, fast product.&rdquo;
                        </p>
                    </div>
                    <div class="pt-4 border-t border-white/[0.07]">
                        <div class="text-sm font-semibold text-white">Priya Nair</div>
                        <div class="font-mono text-[11px] text-slate-500">VP of Operations</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 11. LATEST ENGINEERING INSIGHTS (Left-Aligned) -->
        <section id="insights" class="horizon-section relative py-16 md:py-36 space-y-10 md:space-y-14">
            <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div class="space-y-3 max-w-2xl">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                        Latest Engineering Insights
                    </h2>
                    <p class="text-[#A1A8B8] text-base leading-relaxed">
                        Practical architecture notes, performance benchmarks, and UI motion breakdowns from our studio.
                    </p>
                </div>
                <a href="/blog" class="inline-flex items-center gap-2 text-xs font-mono text-sky-400 hover:text-white transition-colors uppercase tracking-wider shrink-0">
                    <span>View All Articles</span>
                    <span>&rarr;</span>
                </a>
            </div>

            <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <a href="/blog" data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6 group">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                            <span class="text-sky-400">Architecture</span>
                            <span>5 min read</span>
                        </div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white group-hover:text-sky-300 transition-colors">
                            Building Sub-400ms Laravel + Vite Experiences
                        </h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            How asset pre-bundling, route caching, and lightweight GSAP motion replace bloated front-end stacks with near-instant responsiveness.
                        </p>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-sky-400">
                        <span>Read Note &rarr;</span>
                        <span class="text-slate-500">Laravel + Vite</span>
                    </div>
                </a>

                <a href="/blog" data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6 group">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                            <span class="text-sky-400">Performance</span>
                            <span>4 min read</span>
                        </div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white group-hover:text-sky-300 transition-colors">
                            Making Websites Load Instantly with Edge Caching
                        </h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            Practical caching strategies, database query indexing, and asset compression techniques that hold speed under traffic spikes.
                        </p>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-sky-400">
                        <span>Read Note &rarr;</span>
                        <span class="text-slate-500">MySQL + CDN</span>
                    </div>
                </a>

                <a href="/blog" data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 md:p-8 flex flex-col justify-between space-y-6 group">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                            <span class="text-sky-400">Motion UX</span>
                            <span>4 min read</span>
                        </div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white group-hover:text-sky-300 transition-colors">
                            Restrained Scroll Choreography with GSAP + Lenis
                        </h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            Why GPU-composited scroll reveals feel crisp and executive without turning a business site into a sluggish art project.
                        </p>
                    </div>
                    <div class="pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-sky-400">
                        <span>Read Note &rarr;</span>
                        <span class="text-slate-500">60 FPS Motion</span>
                    </div>
                </a>
            </div>
        </section>

        <!-- 12. INTERACTIVE PROJECT SCOPE & TIMELINE ESTIMATOR (Centered Neon Emblem + Interactive Card) -->
        <section id="scope-estimator" class="horizon-section relative py-14 md:py-28 space-y-8 md:space-y-12">

            <div data-reveal="up" class="max-w-2xl mx-auto text-center space-y-4">
                <div class="resend-emblem-wrap mx-auto">
                    <div class="resend-emblem-aura bg-sky-500/32"></div>
                    <div class="resend-emblem" style="--emblem-glow: rgba(56, 189, 248, 0.48); --emblem-rim: rgba(125, 211, 252, 0.65); --emblem-shadow: rgba(14, 165, 233, 0.40); --emblem-accent: rgba(56, 189, 248, 0.24);">
                        <!-- 3D-lit Isometric Prism / Architectural Cube -->
                        <svg class="relative z-10 w-20 h-20 md:w-24 md:h-24" viewBox="0 0 64 64" fill="none">
                            <defs>
                                <linearGradient id="cube-top" x1="16" y1="12" x2="48" y2="32" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#64748B" />
                                    <stop offset="100%" stop-color="#1E293B" />
                                </linearGradient>
                                <linearGradient id="cube-left" x1="14" y1="24" x2="32" y2="52" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#1E293B" />
                                    <stop offset="100%" stop-color="#0C4A6E" />
                                </linearGradient>
                                <linearGradient id="cube-right" x1="48" y1="24" x2="32" y2="52" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#0F172A" />
                                    <stop offset="100%" stop-color="#0284C7" stop-opacity="0.88" />
                                </linearGradient>
                            </defs>
                            <path d="M32 12L50 22.5L32 33L14 22.5L32 12Z" fill="url(#cube-top)" stroke="rgba(255,255,255,0.42)" stroke-width="1.15" />
                            <path d="M14 22.5L32 33V52L14 41.5V22.5Z" fill="url(#cube-left)" stroke="rgba(125,211,252,0.45)" stroke-width="1.15" />
                            <path d="M50 22.5L32 33V52L50 41.5V22.5Z" fill="url(#cube-right)" stroke="#38BDF8" stroke-opacity="0.75" stroke-width="1.15" />
                            <path d="M23 47L32 52L41 47" stroke="#7DD3FC" stroke-width="1.8" stroke-linecap="round" />
                        </svg>
                    </div>
                </div>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Estimate Your Project Scope
                </h2>
                <p class="text-[#A1A8B8] text-base leading-relaxed">
                    Configure your build type, motion level, and integrations to preview timeline and deliverables.
                </p>
            </div>

            <div data-reveal="up" class="glass-panel border-beam rounded-3xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <!-- Left Controls -->
                <div class="lg:col-span-7 space-y-6">
                    <div class="space-y-2.5">
                        <div class="font-mono text-[11px] uppercase tracking-wider text-slate-400">1. Build Type</div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <button type="button" data-scope-type="marketing" data-weeks="2" data-service="Website Development"
                                class="scope-btn px-3.5 py-2.5 rounded-xl border border-sky-400/50 bg-sky-500/15 text-white text-xs font-medium text-left transition-all cursor-pointer">
                                Brand &amp; Marketing
                            </button>
                            <button type="button" data-scope-type="webapp" data-weeks="4" data-service="Website Development"
                                class="scope-btn px-3.5 py-2.5 rounded-xl border border-white/[0.09] bg-white/[0.03] text-slate-300 hover:text-white text-xs font-medium text-left transition-all cursor-pointer">
                                Custom Web App
                            </button>
                            <button type="button" data-scope-type="ecommerce" data-weeks="4" data-service="E-Commerce Website Development"
                                class="scope-btn px-3.5 py-2.5 rounded-xl border border-white/[0.09] bg-white/[0.03] text-slate-300 hover:text-white text-xs font-medium text-left transition-all cursor-pointer">
                                E-Commerce Store
                            </button>
                        </div>
                    </div>

                    <div class="space-y-2.5">
                        <div class="font-mono text-[11px] uppercase tracking-wider text-slate-400">2. Motion &amp; 3D Craft</div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <button type="button" data-scope-motion="clean" data-extra-weeks="0"
                                class="scope-motion-btn px-3.5 py-2.5 rounded-xl border border-white/[0.09] bg-white/[0.03] text-slate-300 hover:text-white text-xs font-medium text-left transition-all cursor-pointer">
                                Clean &amp; Fast
                            </button>
                            <button type="button" data-scope-motion="scroll" data-extra-weeks="1"
                                class="scope-motion-btn px-3.5 py-2.5 rounded-xl border border-sky-400/50 bg-sky-500/15 text-white text-xs font-medium text-left transition-all cursor-pointer">
                                Interactive Scroll
                            </button>
                            <button type="button" data-scope-motion="webgl" data-extra-weeks="2"
                                class="scope-motion-btn px-3.5 py-2.5 rounded-xl border border-white/[0.09] bg-white/[0.03] text-slate-300 hover:text-white text-xs font-medium text-left transition-all cursor-pointer">
                                Full 3D / WebGL
                            </button>
                        </div>
                    </div>

                    <div class="space-y-2.5">
                        <div class="font-mono text-[11px] uppercase tracking-wider text-slate-400">3. Optional Modules</div>
                        <div class="flex flex-wrap gap-2">
                            <button type="button" data-scope-addon="CMS &amp; Blog" data-addon-weeks="0.5"
                                class="scope-addon-btn px-3 py-1.5 rounded-full border border-white/[0.10] bg-white/[0.03] text-slate-300 hover:text-white font-mono text-[11px] transition-all cursor-pointer">
                                + CMS &amp; Blog
                            </button>
                            <button type="button" data-scope-addon="Admin &amp; Auth" data-addon-weeks="1"
                                class="scope-addon-btn px-3 py-1.5 rounded-full border border-white/[0.10] bg-white/[0.03] text-slate-300 hover:text-white font-mono text-[11px] transition-all cursor-pointer">
                                + Admin &amp; Auth
                            </button>
                            <button type="button" data-scope-addon="Payment Gateway" data-addon-weeks="1"
                                class="scope-addon-btn px-3 py-1.5 rounded-full border border-white/[0.10] bg-white/[0.03] text-slate-300 hover:text-white font-mono text-[11px] transition-all cursor-pointer">
                                + Payments
                            </button>
                            <button type="button" data-scope-addon="Technical SEO" data-addon-weeks="0.5"
                                class="scope-addon-btn px-3 py-1.5 rounded-full border border-sky-400/50 bg-sky-500/15 text-white font-mono text-[11px] transition-all cursor-pointer">
                                &#10003; Technical SEO
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Right Live Summary -->
                <div class="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#040509]/90 p-6 flex flex-col justify-between space-y-6">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between border-b border-white/[0.07] pb-4">
                            <div>
                                <div class="font-mono text-[10px] uppercase tracking-wider text-slate-500">Estimated Timeline</div>
                                <div id="scope-timeline-output" class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white mt-0.5">3&ndash;4 Weeks</div>
                            </div>
                            <span class="glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-sky-300">24h Quote</span>
                        </div>

                        <div class="space-y-2">
                            <div class="font-mono text-[10px] uppercase tracking-wider text-slate-500">Included Deliverables</div>
                            <ul id="scope-deliverables-list" class="space-y-1.5 text-xs text-[#A1A8B8]">
                                <li class="flex items-center gap-2"><span class="text-emerald-400">&#10003;</span><span>Custom Tailwind v4 &amp; Laravel build</span></li>
                                <li class="flex items-center gap-2"><span class="text-emerald-400">&#10003;</span><span>Interactive Scroll choreography</span></li>
                                <li class="flex items-center gap-2"><span class="text-emerald-400">&#10003;</span><span>Technical SEO &amp; speed tuning</span></li>
                            </ul>
                        </div>
                    </div>

                    <button type="button" id="scope-apply-btn"
                        class="w-full py-3 px-5 rounded-xl bg-neon-indigo hover:bg-sky-500 text-white font-semibold text-xs tracking-wider uppercase shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 cursor-pointer">
                        Use This Scope &amp; Request Quote &rarr;
                    </button>
                </div>
            </div>
        </section>

        <!-- 8. FREQUENTLY ASKED QUESTIONS -->
        <section id="faq" class="horizon-section relative py-14 md:py-28">

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div data-reveal="up" class="lg:col-span-4 space-y-4">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-gradient-hero">
                        Common Questions
                    </h2>
                    <p class="text-sm sm:text-base text-[#A1A8B8] leading-relaxed">
                        Straight answers on timelines, ownership, hosting, and post-launch support.
                    </p>
                    <a href="#quick-enquiry" class="inline-flex items-center gap-2 text-xs font-mono text-sky-300 hover:text-white transition-colors uppercase tracking-wider pt-1">
                        <span>Ask something specific</span>
                        <span>&rarr;</span>
                    </a>
                </div>

                <div data-reveal="stagger" class="lg:col-span-8 space-y-3">
                    <div data-reveal-item class="faq-item glass-panel rounded-2xl overflow-hidden">
                        <button type="button" data-faq-toggle aria-expanded="true" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                            <span class="font-[family-name:var(--font-display)] font-semibold text-base sm:text-lg text-white">How long does a typical website or web app take?</span>
                            <span data-faq-icon class="font-mono text-lg text-sky-300 shrink-0 transition-transform duration-200 rotate-45">+</span>
                        </button>
                        <div data-faq-panel class="px-6 pb-5 text-sm text-[#A1A8B8] leading-relaxed">
                            Marketing and interactive brand sites typically ship in 2 to 3 weeks. Custom Laravel platforms, client portals, or e-commerce systems take 4 to 6 weeks depending on integrations.
                        </div>
                    </div>

                    <div data-reveal-item class="faq-item glass-panel rounded-2xl overflow-hidden">
                        <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                            <span class="font-[family-name:var(--font-display)] font-semibold text-base sm:text-lg text-white">Do we own 100% of the source code and design assets?</span>
                            <span data-faq-icon class="font-mono text-lg text-slate-400 shrink-0 transition-transform duration-200">+</span>
                        </button>
                        <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#A1A8B8] leading-relaxed">
                            Yes. Once launched, you receive full ownership of the Git repository, custom UI components, database schema, and visual assets with zero recurring platform lock-in.
                        </div>
                    </div>

                    <div data-reveal-item class="faq-item glass-panel rounded-2xl overflow-hidden">
                        <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                            <span class="font-[family-name:var(--font-display)] font-semibold text-base sm:text-lg text-white">Can you deploy onto our existing hosting or VPS?</span>
                            <span data-faq-icon class="font-mono text-lg text-slate-400 shrink-0 transition-transform duration-200">+</span>
                        </button>
                        <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#A1A8B8] leading-relaxed">
                            Yes. We configure automated Git deployments for Hostinger, AWS, DigitalOcean, or your own VPS, including SSL, environment setup, and database migrations.
                        </div>
                    </div>

                    <div data-reveal-item class="faq-item glass-panel rounded-2xl overflow-hidden">
                        <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                            <span class="font-[family-name:var(--font-display)] font-semibold text-base sm:text-lg text-white">How do revisions and progress updates work?</span>
                            <span data-faq-icon class="font-mono text-lg text-slate-400 shrink-0 transition-transform duration-200">+</span>
                        </button>
                        <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#A1A8B8] leading-relaxed">
                            You get a live staging preview from week one so you can test animations, copy, and mobile layouts directly in your browser with fast iteration loops.
                        </div>
                    </div>

                    <div data-reveal-item class="faq-item glass-panel rounded-2xl overflow-hidden">
                        <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                            <span class="font-[family-name:var(--font-display)] font-semibold text-base sm:text-lg text-white">Do you offer ongoing maintenance after launch?</span>
                            <span data-faq-icon class="font-mono text-lg text-slate-400 shrink-0 transition-transform duration-200">+</span>
                        </button>
                        <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#A1A8B8] leading-relaxed">
                            Every build includes post-launch stabilization support, and you can opt into a managed care plan for uptime monitoring, security patches, backups, and feature updates.
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </div>

    <!-- 9. QUICK ENQUIRY SECTION (Seamless Pure-Black Finale) -->
    <section id="quick-enquiry" class="horizon-section relative z-10 w-full bg-transparent overflow-hidden">
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_76%_50%,rgba(99,102,241,0.08),transparent_72%),radial-gradient(ellipse_45%_45%_at_28%_45%,rgba(56,189,248,0.06),transparent_70%)] pointer-events-none"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Left Copy -->
        <div data-reveal="up" class="lg:col-span-6 space-y-6">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero leading-tight">
                Let's build something fast and unforgettable.
            </h2>
            <p class="text-[#A1A8B8] text-base leading-relaxed max-w-lg">
                Share your product goals and timeline. Our team will reply within 24 hours with a clear technical roadmap and scope.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 max-w-lg">
                <div class="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-4 space-y-1">
                    <div class="font-mono text-xs text-white font-semibold">24h Turnaround</div>
                    <div class="text-xs text-[#A1A8B8]">Itemized roadmap &amp; timeline</div>
                </div>
                <div class="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-4 space-y-1">
                    <div class="font-mono text-xs text-white font-semibold">Direct Contact</div>
                    <div class="text-xs text-[#A1A8B8]">{{ \App\Models\Setting::getValue('contact_email', 'admin@infoiga.com') }}</div>
                </div>
            </div>
        </div>

        <!-- Right Minimal Glass Form -->
        <div data-reveal="up" class="lg:col-span-6">
            <div class="glass-panel border-beam border-beam-strong rounded-3xl p-6 md:p-8 space-y-5">
                <div class="border-b border-white/[0.07] pb-4">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Request a Project Quote</h3>
                    <p class="text-xs text-[#A1A8B8] mt-0.5">Select any service above or fill in your requirements below.</p>
                </div>

                <form action="{{ route('enquiry.store') }}" method="POST" class="space-y-4">
                    @csrf
                    <input type="hidden" name="source" value="homepage_quick_enquiry">

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="name" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Full Name *</label>
                            <input type="text" id="name" name="name" required placeholder="Alex Rivera" class="w-full px-3.5 py-2.5 bg-[#000000]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="email" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Email Address *</label>
                            <input type="email" id="email" name="email" required placeholder="alex@company.com" class="w-full px-3.5 py-2.5 bg-[#000000]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors" />
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="phone" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Phone Number *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full px-3.5 py-2.5 bg-[#000000]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="service_select" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Interested Service *</label>
                            <select id="service_select" name="service" class="w-full px-3.5 py-2.5 bg-[#000000] border border-white/[0.09] rounded-xl text-white text-xs focus:outline-none focus:border-neon-indigo transition-colors">
                                <option value="Website Development">Website Development</option>
                                <option value="App Development">App Development</option>
                                <option value="UI/UX Design">UI/UX Design</option>
                                <option value="E-Commerce Website Development">E-Commerce Website Development</option>
                                <option value="Logo and Graphic Design">Logo and Graphic Design</option>
                                <option value="SEO & Digital Marketing">SEO &amp; Digital Marketing</option>
                                <option value="Website Maintenance">Website Maintenance</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <label for="message" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Project Details *</label>
                        <textarea id="message" name="message" rows="3" required placeholder="Tell us about your project goals, target launch, and key features..." class="w-full px-3.5 py-2.5 bg-[#000000]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors"></textarea>
                    </div>

                    <button type="submit" class="w-full py-3 px-5 rounded-xl bg-neon-indigo hover:bg-sky-500 text-white font-semibold text-xs tracking-wider uppercase shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
                        Submit Project Enquiry &rarr;
                    </button>
                </form>
            </div>
        </div>
    </div>
    </section>
</div>

<!-- Expanded Project Modal (portaled to document.body for razor-sharp top-layer compositing) -->
<div id="project-expand-modal" data-lenis-prevent class="hidden fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="project-modal-title">
    <div id="project-modal-backdrop" class="absolute inset-0 backdrop-blur-2xl" style="opacity: 1; background: rgba(0, 0, 0, 0.84);"></div>

    <div id="project-modal-card" class="relative z-10 w-full max-w-3xl rounded-3xl border border-white/[0.16] shadow-[0_40px_120px_rgba(0,0,0,0.96),0_0_54px_rgba(56,189,248,0.14)] overflow-hidden" style="opacity: 1; transform: translateY(0) scale(1); background: rgba(7, 8, 15, 0.97);">
        <div class="relative aspect-[16/9] max-h-[380px] w-full overflow-hidden border-b border-white/[0.08] bg-[#050507]">
            <img id="project-modal-image" src="/images/projects/project-fintech.jpg" alt="" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#06070E] via-[#06070E]/20 to-transparent pointer-events-none"></div>

            <div class="absolute top-4 left-4 flex items-center gap-2">
                <span id="project-modal-index" class="px-2.5 py-1 rounded-full border border-white/[0.14] bg-black/75 font-mono text-[11px] text-sky-300">01 / 04</span>
                <span id="project-modal-metric" class="glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-emerald-300">+310% Engagement</span>
            </div>

            <button type="button" id="project-modal-close" aria-label="Close project preview"
                class="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/[0.16] bg-black/70 hover:bg-white/15 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer">
                <span class="text-lg leading-none">&times;</span>
            </button>
        </div>

        <div class="p-6 sm:p-8 space-y-5">
            <div class="space-y-1.5">
                <div id="project-modal-tags" class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]"></div>
                <h3 id="project-modal-title" class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-white"></h3>
            </div>

            <p id="project-modal-summary" class="text-sm sm:text-base text-[#A1A8B8] leading-relaxed max-w-2xl"></p>

            <div id="project-modal-highlights" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>

            <div class="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/[0.08]">
                <div class="flex items-center gap-2">
                    <button type="button" id="project-modal-prev" class="px-3.5 py-2 rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.10] text-xs font-mono text-slate-200 transition-colors cursor-pointer">&larr; Prev</button>
                    <button type="button" id="project-modal-next" class="px-3.5 py-2 rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.10] text-xs font-mono text-slate-200 transition-colors cursor-pointer">Next &rarr;</button>
                </div>

                <a href="/case-studies" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neon-indigo hover:bg-sky-500 text-white text-xs font-semibold tracking-wide shadow-neon-indigo transition-all">
                    <span>View Case Studies</span>
                    <span>&rarr;</span>
                </a>
            </div>
        </div>
    </div>
</div>

<script>
    function selectService(serviceName) {
        const select = document.getElementById('service_select');
        const message = document.getElementById('message');
        const enquirySection = document.getElementById('quick-enquiry');

        if (select) {
            for (let option of select.options) {
                if (option.value.toLowerCase().includes(serviceName.toLowerCase()) || serviceName.toLowerCase().includes(option.value.toLowerCase())) {
                    option.selected = true;
                    break;
                }
            }
        }

        if (message && !message.value) {
            message.value = `Hi, I am interested in your ${serviceName} service. Please get back to me with pricing and timeline details.`;
        }

        if (enquirySection) {
            enquirySection.scrollIntoView({ behavior: 'smooth' });
        }
    }
</script>
@endsection
