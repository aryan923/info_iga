@extends('layouts.app')

@section('title', 'Fast, Interactive Web Engineering')

@section('content')
<!-- Fixed Viewport Cosmic Black Hole Canvas (Hero Horizon -> Scroll Zoom -> Orbital Work Stage) -->
<canvas id="cosmic-blackhole" class="fixed inset-0 w-full h-full pointer-events-none z-0 block"></canvas>

<div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

    <!-- 1. HERO SECTION (Independent Full-Viewport Section — Never Overlapped by Work) -->
    <section id="hero-section" class="relative z-20 -mt-24 md:-mt-28 min-h-svh flex flex-col justify-between gap-8 pt-24 md:pt-28 pb-6">
        <div class="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            <!-- Left Copy -->
            <div id="hero-copy-wrap" class="lg:col-span-6 space-y-5 lg:-mt-4">
                <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.04] tracking-[-0.035em] text-gradient-hero">
                    Websites built to explain, move, and convert.
                </h1>

                <p data-reveal="hero" class="text-[#A1A8B8] text-base sm:text-lg max-w-lg leading-relaxed">
                    We build fast web applications, interactive interfaces, and custom digital products designed for measurable growth.
                </p>

                <div data-reveal="hero" class="flex flex-wrap items-center gap-4 pt-2">
                    <a href="/contact" class="px-5 py-3 rounded-[14px] bg-neon-indigo hover:bg-indigo-500 text-white text-sm font-semibold tracking-tight shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
                        Start a Project
                    </a>
                    <a href="#work" class="glass-pill px-5 py-3 rounded-[14px] text-sm font-semibold text-white inline-flex items-center gap-2">
                        <span>Explore Work</span>
                        <span class="text-slate-400">&rarr;</span>
                    </a>
                </div>
            </div>

            <!-- Right Interactive Anchor for Fixed Black Hole Shader -->
            <div data-reveal="hero" class="lg:col-span-6 relative lg:-mt-4">
                <div id="hero-blackhole-anchor" aria-label="Interactive black hole visual" class="relative w-full h-[270px] sm:h-[380px] lg:h-[490px] cursor-grab select-none flex items-center justify-center">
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
    <div id="space-transition" aria-hidden="true" class="hidden md:block relative z-10 h-[75vh] pointer-events-none"></div>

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
        <section id="process" class="horizon-section relative py-20 md:py-24 space-y-12">
            <div class="horizon-band-glow -mt-20 md:-mt-24 mb-20 md:mb-24" aria-hidden="true"></div>
            <div class="horizon-section-wash" aria-hidden="true"></div>

            <div data-reveal="up" class="max-w-2xl mx-auto text-center space-y-4">
                <div class="resend-emblem-wrap mx-auto">
                    <div class="resend-emblem-aura bg-sky-500/30"></div>
                    <div class="resend-emblem" style="--emblem-glow: rgba(56, 189, 248, 0.44); --emblem-rim: rgba(56, 189, 248, 0.55); --emblem-shadow: rgba(56, 189, 248, 0.35);">
                        <!-- 3D-lit Stacked Kinetic Glass Planes -->
                        <svg class="relative z-10 w-16 h-16" viewBox="0 0 64 64" fill="none">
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
                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft rounded-3xl p-6 flex flex-col justify-between space-y-5">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="text-sky-300">01</span>
                        <span class="text-slate-500">DAY 1&ndash;2</span>
                    </div>
                    <div class="space-y-2">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Discovery</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            Align on goals, user flows, technical architecture, and an itemized launch roadmap.
                        </p>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay rounded-3xl p-6 flex flex-col justify-between space-y-5">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="text-sky-300">02</span>
                        <span class="text-slate-500">WEEK 1</span>
                    </div>
                    <div class="space-y-2">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Design &amp; Motion</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            Craft responsive layouts, glassmorphic interfaces, and smooth scroll choreography.
                        </p>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft border-beam-delay-2 rounded-3xl p-6 flex flex-col justify-between space-y-5">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="text-sky-300">03</span>
                        <span class="text-slate-500">WEEK 2&ndash;3</span>
                    </div>
                    <div class="space-y-2">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Full-Stack Build</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            Engineer clean Laravel routes, fast queries, SEO structure, and interactive components.
                        </p>
                    </div>
                </div>

                <div data-reveal-item class="glass-panel glass-spotlight border-beam border-beam-soft rounded-3xl p-6 flex flex-col justify-between space-y-5">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="text-sky-300">04</span>
                        <span class="text-slate-500">GO-LIVE</span>
                    </div>
                    <div class="space-y-2">
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Launch &amp; Care</h3>
                        <p class="text-sm text-[#A1A8B8] leading-relaxed">
                            Zero-downtime deploy, automated backups, speed verification, and full code ownership.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- 5. SPECIALIZED DIGITAL SERVICES -->
        <section id="services" class="horizon-section relative py-20 md:py-24 space-y-12">
            <div class="horizon-band-glow -mt-20 md:-mt-24 mb-20 md:mb-24" aria-hidden="true"></div>
            <div class="horizon-section-wash" aria-hidden="true"></div>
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

        <!-- 6. CLIENT TESTIMONIALS (Centered Resend-style Neon Emblem + Heading) -->
        <section id="testimonials" class="horizon-section relative py-20 md:py-24 space-y-12">
            <div class="horizon-band-glow -mt-20 md:-mt-24 mb-20 md:mb-24" aria-hidden="true"></div>
            <div class="horizon-section-wash" aria-hidden="true"></div>

            <div data-reveal="up" class="max-w-2xl mx-auto text-center space-y-4">
                <div class="resend-emblem-wrap mx-auto">
                    <div class="resend-emblem-aura bg-emerald-500/26"></div>
                    <div class="resend-emblem" style="--emblem-glow: rgba(16, 185, 129, 0.40); --emblem-rim: rgba(52, 211, 153, 0.55); --emblem-shadow: rgba(16, 185, 129, 0.34);">
                        <!-- 3D-lit Faceted Dark Chrome Sphere / Orb (zero checkmark icon) -->
                        <svg class="relative z-10 w-16 h-16" viewBox="0 0 64 64" fill="none">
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

        <!-- 7. INTERACTIVE PROJECT SCOPE & TIMELINE ESTIMATOR (Centered Neon Emblem + Interactive Card) -->
        <section id="scope-estimator" class="horizon-section relative py-20 md:py-24 space-y-12">
            <div class="horizon-band-glow -mt-20 md:-mt-24 mb-20 md:mb-24" aria-hidden="true"></div>
            <div class="horizon-section-wash" aria-hidden="true"></div>

            <div data-reveal="up" class="max-w-2xl mx-auto text-center space-y-4">
                <div class="resend-emblem-wrap mx-auto">
                    <div class="resend-emblem-aura bg-indigo-500/32"></div>
                    <div class="resend-emblem" style="--emblem-glow: rgba(99, 102, 241, 0.48); --emblem-rim: rgba(129, 140, 248, 0.60); --emblem-shadow: rgba(99, 102, 241, 0.38);">
                        <!-- 3D-lit Isometric Prism / Architectural Cube -->
                        <svg class="relative z-10 w-16 h-16" viewBox="0 0 64 64" fill="none">
                            <defs>
                                <linearGradient id="cube-top" x1="16" y1="12" x2="48" y2="32" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#475569" />
                                    <stop offset="100%" stop-color="#1E293B" />
                                </linearGradient>
                                <linearGradient id="cube-left" x1="14" y1="24" x2="32" y2="52" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#1E293B" />
                                    <stop offset="100%" stop-color="#312E81" />
                                </linearGradient>
                                <linearGradient id="cube-right" x1="48" y1="24" x2="32" y2="52" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#0F172A" />
                                    <stop offset="100%" stop-color="#4F46E5" stop-opacity="0.85" />
                                </linearGradient>
                            </defs>
                            <path d="M32 12L50 22.5L32 33L14 22.5L32 12Z" fill="url(#cube-top)" stroke="rgba(255,255,255,0.38)" stroke-width="1.15" />
                            <path d="M14 22.5L32 33V52L14 41.5V22.5Z" fill="url(#cube-left)" stroke="rgba(165,180,252,0.42)" stroke-width="1.15" />
                            <path d="M50 22.5L32 33V52L50 41.5V22.5Z" fill="url(#cube-right)" stroke="#818CF8" stroke-opacity="0.7" stroke-width="1.15" />
                            <path d="M23 47L32 52L41 47" stroke="#A5B4FC" stroke-width="1.8" stroke-linecap="round" />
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
                        class="w-full py-3 px-5 rounded-xl bg-neon-indigo hover:bg-indigo-500 text-white font-semibold text-xs tracking-wider uppercase shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 cursor-pointer">
                        Use This Scope &amp; Request Quote &rarr;
                    </button>
                </div>
            </div>
        </section>

        <!-- 8. FREQUENTLY ASKED QUESTIONS -->
        <section id="faq" class="horizon-section relative py-20 md:py-24">
            <div class="horizon-band-glow -mt-20 md:-mt-24 mb-20 md:mb-24" aria-hidden="true"></div>
            <div class="horizon-section-wash" aria-hidden="true"></div>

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

    <!-- 6. QUICK ENQUIRY SECTION (Blue Horizon Finale) -->
    <section id="quick-enquiry" class="horizon-section relative z-10 w-full bg-transparent overflow-hidden mt-8">
        <div class="horizon-band-glow" aria-hidden="true"></div>
        <div class="horizon-section-wash" aria-hidden="true"></div>
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_62%_65%_at_25%_50%,rgba(56,189,248,0.11),transparent_72%),radial-gradient(ellipse_52%_55%_at_78%_35%,rgba(99,102,241,0.13),transparent_68%)] pointer-events-none"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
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

                    <button type="submit" class="w-full py-3 px-5 rounded-xl bg-neon-indigo hover:bg-indigo-500 text-white font-semibold text-xs tracking-wider uppercase shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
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

                <a href="/case-studies" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neon-indigo hover:bg-indigo-500 text-white text-xs font-semibold tracking-wide shadow-neon-indigo transition-all">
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
