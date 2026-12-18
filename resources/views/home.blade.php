@extends('layouts.app')

@section('title', 'Fast, Interactive Web Engineering')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8">

    <!-- 1. HERO SECTION (Resend Restraint + Option 1 Isometric Glass Architecture Stack) -->
    <section class="py-10 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <!-- Left Copy -->
        <div class="lg:col-span-6 space-y-6">
            <div data-reveal="hero" class="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.09] text-[11px] font-mono text-slate-300 tracking-wider uppercase">
                <span class="relative flex h-2 w-2">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
                </span>
                <span>Interactive Web &amp; Systems Studio</span>
            </div>

            <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.05] tracking-[-0.035em] text-gradient-hero">
                Websites engineered to explain, move, and convert.
            </h1>

            <p data-reveal="hero" class="text-[#A1A8B8] text-base sm:text-lg max-w-xl leading-relaxed">
                We replace static brochure pages with fast Laravel architectures, frosted glass interfaces, and interactive visual systems built for measurable business growth.
            </p>

            <div data-reveal="hero" class="flex flex-wrap items-center gap-4 pt-2">
                <a href="/contact" class="px-5 py-3 rounded-[14px] bg-neon-indigo hover:bg-indigo-500 text-white text-sm font-semibold tracking-tight shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
                    Launch ROI Estimator
                </a>
                <a href="#work" class="glass-pill px-5 py-3 rounded-[14px] text-sm font-semibold text-white inline-flex items-center gap-2">
                    <span>Explore Featured Work</span>
                    <span class="text-slate-400">&rarr;</span>
                </a>
            </div>

            <!-- Quiet Proof Telemetry -->
            <div data-reveal="hero" class="grid grid-cols-3 gap-6 pt-6 border-t border-white/[0.07] max-w-lg">
                <div>
                    <div class="font-mono text-lg sm:text-xl font-semibold text-white">&lt; 380ms</div>
                    <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">Avg Page Load</div>
                </div>
                <div>
                    <div class="font-mono text-lg sm:text-xl font-semibold text-neon-cyan">+45%</div>
                    <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">Conversion Lift</div>
                </div>
                <div>
                    <div class="font-mono text-lg sm:text-xl font-semibold text-white">99.98%</div>
                    <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">Production Uptime</div>
                </div>
            </div>
        </div>

        <!-- Right Visual: Option 1 — 3D Isometric Glass Architecture Stack -->
        <div data-reveal="hero" class="lg:col-span-6">
            <div id="hero-iso-stage" class="iso-stage relative glass-panel rounded-3xl p-6 md:p-8 overflow-hidden">
                <!-- Subtle radial spotlight behind stack -->
                <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-neon-indigo/15 rounded-full blur-[90px] pointer-events-none"></div>
                <div class="absolute -bottom-24 right-4 w-64 h-64 bg-neon-cyan/12 rounded-full blur-[80px] pointer-events-none"></div>

                <!-- Stack Header -->
                <div class="relative z-10 flex items-center justify-between pb-5 border-b border-white/[0.07]">
                    <div class="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                        <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span>ARCHITECTURE_STACK // INTERACTIVE</span>
                    </div>
                    <span class="font-mono text-[10px] text-neon-cyan uppercase tracking-widest">Click or Hover Layer</span>
                </div>

                <!-- 3 Isometric Frosted Layers -->
                <div id="hero-iso-stack" class="iso-stack relative z-10 py-8 px-2 sm:px-6 space-y-4">
                    <!-- Animated SVG Pulse Connectors -->
                    <svg class="absolute right-8 top-10 bottom-10 w-10 h-[calc(100%-5rem)] pointer-events-none hidden sm:block" viewBox="0 0 40 220" fill="none">
                        <path d="M20 12 L20 208" class="stroke-white/10 stroke-[1.5]" />
                        <path d="M20 12 L20 208" class="stroke-neon-cyan/70 stroke-[1.5] animate-cyber-flow" />
                        <circle cx="20" cy="24" r="3.5" class="fill-neon-indigo" />
                        <circle cx="20" cy="110" r="3.5" class="fill-neon-cyan" />
                        <circle cx="20" cy="196" r="3.5" class="fill-neon-amber" />
                    </svg>

                    <!-- Layer 01: Visual Interface -->
                    <button type="button"
                        data-iso-layer
                        data-title="01 / Visual Interface &amp; Infographics"
                        data-metric="99 Lighthouse"
                        data-desc="Tailwind v4 glassmorphic surfaces, interactive SVG diagrams, and crisp Retina micro-UI built for clarity."
                        class="iso-layer is-active w-full text-left rounded-2xl p-4 sm:p-5 bg-white/[0.04] backdrop-blur-xl border border-white/[0.12] hover:border-neon-indigo/50 cursor-pointer flex items-center justify-between gap-4 transform sm:-rotate-1 sm:-translate-x-2">
                        <div class="flex items-center gap-3.5">
                            <div class="w-10 h-10 rounded-xl bg-neon-indigo/15 border border-neon-indigo/30 flex items-center justify-center text-neon-indigo shrink-0">
                                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                                </svg>
                            </div>
                            <div>
                                <div class="font-mono text-[10px] text-neon-indigo uppercase tracking-widest">Layer 01 // Frontend</div>
                                <div class="font-[family-name:var(--font-display)] font-semibold text-sm sm:text-base text-white">Visual Interface &amp; Diagrams</div>
                            </div>
                        </div>
                        <span class="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-neon-indigo/15 border border-neon-indigo/30 text-indigo-300 shrink-0">UI / SVG</span>
                    </button>

                    <!-- Layer 02: Interactive Motion & Logic -->
                    <button type="button"
                        data-iso-layer
                        data-title="02 / Scroll Motion &amp; App Logic"
                        data-metric="60 FPS Smooth"
                        data-desc="GSAP ScrollTrigger timelines paired with Lenis momentum scrolling and clean Laravel 10 controllers."
                        class="iso-layer w-full text-left rounded-2xl p-4 sm:p-5 bg-white/[0.03] backdrop-blur-xl border border-white/[0.09] hover:border-neon-cyan/50 cursor-pointer flex items-center justify-between gap-4 transform sm:translate-x-2">
                        <div class="flex items-center gap-3.5">
                            <div class="w-10 h-10 rounded-xl bg-neon-cyan/15 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan shrink-0">
                                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div>
                                <div class="font-mono text-[10px] text-neon-cyan uppercase tracking-widest">Layer 02 // Choreography</div>
                                <div class="font-[family-name:var(--font-display)] font-semibold text-sm sm:text-base text-white">Motion Engine &amp; Laravel Core</div>
                            </div>
                        </div>
                        <span class="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-neon-cyan/15 border border-neon-cyan/30 text-cyan-300 shrink-0">GSAP + PHP</span>
                    </button>

                    <!-- Layer 03: Cloud & Data Persistence -->
                    <button type="button"
                        data-iso-layer
                        data-title="03 / Data Persistence &amp; Edge Speed"
                        data-metric="140ms TTFB"
                        data-desc="Indexed MySQL 8 schemas, route/config caching, and lightweight production asset bundles built for scale."
                        class="iso-layer w-full text-left rounded-2xl p-4 sm:p-5 bg-white/[0.025] backdrop-blur-xl border border-white/[0.08] hover:border-neon-amber/50 cursor-pointer flex items-center justify-between gap-4 transform sm:rotate-1 sm:-translate-x-1">
                        <div class="flex items-center gap-3.5">
                            <div class="w-10 h-10 rounded-xl bg-neon-amber/15 border border-neon-amber/30 flex items-center justify-center text-neon-amber shrink-0">
                                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                                </svg>
                            </div>
                            <div>
                                <div class="font-mono text-[10px] text-neon-amber uppercase tracking-widest">Layer 03 // Infrastructure</div>
                                <div class="font-[family-name:var(--font-display)] font-semibold text-sm sm:text-base text-white">MySQL 8 &amp; Edge Caching</div>
                            </div>
                        </div>
                        <span class="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-neon-amber/15 border border-neon-amber/30 text-amber-300 shrink-0">MYSQL 8</span>
                    </button>
                </div>

                <!-- Active Layer Inspector Readout -->
                <div class="relative z-10 rounded-2xl bg-[#05070D]/80 border border-white/[0.07] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="space-y-1">
                        <div id="iso-readout-title" class="font-mono text-xs font-semibold text-white">01 / Visual Interface &amp; Infographics</div>
                        <p id="iso-readout-desc" class="text-xs text-[#A1A8B8] leading-relaxed">
                            Tailwind v4 glassmorphic surfaces, interactive SVG diagrams, and crisp Retina micro-UI built for clarity.
                        </p>
                    </div>
                    <div id="iso-readout-metric" class="font-mono text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 rounded-lg whitespace-nowrap self-start sm:self-center">
                        99 Lighthouse
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 2. ARCHITECTURAL STACK STRIP (Quiet Resend Rhythm + Lusion Crosshairs) -->
    <section data-reveal="up" class="relative py-8 border-y border-white/[0.07]">
        <span class="hidden md:block absolute -top-2.5 left-0 font-mono text-xs text-slate-600 select-none">+</span>
        <span class="hidden md:block absolute -top-2.5 right-0 font-mono text-xs text-slate-600 select-none">+</span>
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <span class="font-mono text-[11px] text-slate-500 uppercase tracking-widest shrink-0">
                Engineered With Modern Primitives
            </span>
            <div class="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono text-slate-400">
                <span class="hover:text-white transition-colors">LARAVEL 10</span>
                <span class="hover:text-white transition-colors">TAILWIND V4</span>
                <span class="hover:text-white transition-colors">VITE BUNDLER</span>
                <span class="hover:text-white transition-colors">GSAP + LENIS</span>
                <span class="hover:text-white transition-colors">MYSQL 8.0</span>
                <span class="hover:text-white transition-colors">CLOUD &amp; EDGE</span>
            </div>
        </div>
    </section>

    <!-- 3. FEATURED WORK (Lusion-Inspired 2-Column Interactive Showcase) -->
    <section id="work" class="py-24 md:py-28 space-y-14">
        <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="space-y-3">
                <span class="font-mono text-[11px] text-neon-cyan uppercase tracking-widest block">// SELECTED DEPLOYMENTS</span>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Featured Work
                </h2>
            </div>
            <div class="max-w-sm space-y-3">
                <p class="text-xs font-mono text-[#A1A8B8] uppercase leading-relaxed tracking-wider">
                    A curated selection of high-speed platforms, interactive dashboards, and conversion-focused storefronts.
                </p>
                <a href="/case-studies" class="inline-flex items-center gap-2 text-xs font-mono text-white hover:text-neon-cyan transition-colors uppercase tracking-wider">
                    <span>Explore all case studies</span>
                    <span>&rarr;</span>
                </a>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14 items-start">
            <!-- Left Column -->
            <div class="space-y-14">
                <!-- Project 1 -->
                <a href="/case-studies" data-reveal="up" data-cursor-label="VIEW CASE" class="project-card group block space-y-4">
                    <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#0B0F19]">
                        <img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics Dashboard" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-[#05070D]/75 via-transparent to-transparent pointer-events-none"></div>
                        <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-emerald-300">
                            +310% Engagement
                        </div>
                    </div>
                    <div class="space-y-1.5 px-1">
                        <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                            Web &bull; Data Viz &bull; Laravel &bull; Motion
                        </div>
                        <div class="flex items-center justify-between gap-4">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white group-hover:text-neon-cyan transition-colors">
                                PulseFin Analytics
                            </h3>
                            <span class="project-card-arrow text-slate-400 group-hover:text-neon-cyan text-xl">&#8599;</span>
                        </div>
                    </div>
                </a>

                <!-- Project 3 -->
                <a href="/case-studies" data-reveal="up" data-cursor-label="VIEW CASE" class="project-card group block space-y-4">
                    <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#0B0F19]">
                        <img src="/images/projects/project-commerce.jpg" alt="Veloce Commerce Storefront" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-[#05070D]/75 via-transparent to-transparent pointer-events-none"></div>
                        <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-amber-300">
                            4.8% Checkout Rate
                        </div>
                    </div>
                    <div class="space-y-1.5 px-1">
                        <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                            E-Commerce &bull; Checkout &bull; Speed &bull; SEO
                        </div>
                        <div class="flex items-center justify-between gap-4">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white group-hover:text-neon-amber transition-colors">
                                Veloce Commerce
                            </h3>
                            <span class="project-card-arrow text-slate-400 group-hover:text-neon-amber text-xl">&#8599;</span>
                        </div>
                    </div>
                </a>
            </div>

            <!-- Right Column (Subtle Lusion-style Parallax Offset on Desktop) -->
            <div data-parallax-col class="space-y-14 md:pt-10">
                <!-- Project 2 -->
                <a href="/case-studies" data-reveal="up" data-cursor-label="VIEW CASE" class="project-card group block space-y-4">
                    <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#0B0F19]">
                        <img src="/images/projects/project-cloud.jpg" alt="Aether Cloud Console Architecture" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-[#05070D]/75 via-transparent to-transparent pointer-events-none"></div>
                        <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-cyan-300">
                            350ms Load Time
                        </div>
                    </div>
                    <div class="space-y-1.5 px-1">
                        <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                            Systems &bull; UI/UX &bull; Architecture &bull; API
                        </div>
                        <div class="flex items-center justify-between gap-4">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white group-hover:text-neon-cyan transition-colors">
                                Aether Cloud Console
                            </h3>
                            <span class="project-card-arrow text-slate-400 group-hover:text-neon-cyan text-xl">&#8599;</span>
                        </div>
                    </div>
                </a>

                <!-- Project 4 -->
                <a href="/case-studies" data-reveal="up" data-cursor-label="VIEW CASE" class="project-card group block space-y-4">
                    <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#0B0F19]">
                        <img src="/images/projects/project-ai-ops.jpg" alt="Nexus AI Operations Pipeline" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-[#05070D]/75 via-transparent to-transparent pointer-events-none"></div>
                        <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-indigo-300">
                            -64% Manual Ops
                        </div>
                    </div>
                    <div class="space-y-1.5 px-1">
                        <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                            Automation &bull; Pipeline &bull; Full-Stack
                        </div>
                        <div class="flex items-center justify-between gap-4">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white group-hover:text-neon-indigo transition-colors">
                                Nexus AI Ops
                            </h3>
                            <span class="project-card-arrow text-slate-400 group-hover:text-neon-indigo text-xl">&#8599;</span>
                        </div>
                    </div>
                </a>
            </div>
        </div>
    </section>

    <!-- 4. INTERACTIVE ENGINEERING BENTO (Resend-Inspired Dark Glass Cards) -->
    <section id="capabilities" class="py-20 md:py-24 border-t border-white/[0.07] space-y-12">
        <div data-reveal="up" class="max-w-3xl space-y-3">
            <span class="font-mono text-[11px] text-neon-indigo uppercase tracking-widest block">// FIRST-CLASS ENGINEERING</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                Built for speed, clarity, and scale.
            </h2>
            <p class="text-[#A1A8B8] text-base leading-relaxed">
                Every website we deliver combines clean backend engineering with restrained motion and interactive data storytelling.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- Left Wide Interactive Tabbed Bento Card -->
            <div data-reveal-item class="lg:col-span-7 glass-panel glass-spotlight rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-6">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
                    <div>
                        <span class="font-mono text-[10px] text-neon-cyan uppercase tracking-widest">Interactive Inspector</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white mt-0.5">How Info IGA Elevates Your Stack</h3>
                    </div>
                    <div class="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                        <button type="button" data-bento-tab="speed" class="px-3 py-1.5 rounded-lg text-xs font-mono bg-white/10 text-white border border-white/20 transition-all">Speed</button>
                        <button type="button" data-bento-tab="visuals" class="px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 border border-transparent hover:text-white transition-all">Infographics</button>
                        <button type="button" data-bento-tab="security" class="px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 border border-transparent hover:text-white transition-all">Security</button>
                    </div>
                </div>

                <!-- Tab 1: Speed -->
                <div data-bento-panel="speed" class="space-y-5">
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Route/config caching, optimized Eloquent queries, and lightweight Vite bundles eliminate bloated JS payloads—delivering sub-400ms interactions.
                    </p>
                    <div class="rounded-2xl bg-[#05070D]/80 border border-white/[0.07] p-4 space-y-3 font-mono text-xs">
                        <div class="flex items-center justify-between text-slate-400">
                            <span>Legacy Monolith</span>
                            <span class="text-rose-400">2,840 ms</span>
                        </div>
                        <div class="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                            <div class="h-full w-full bg-rose-500/60 rounded-full"></div>
                        </div>
                        <div class="flex items-center justify-between text-slate-200 pt-1">
                            <span>Info IGA Optimized Build</span>
                            <span class="text-emerald-400 font-semibold">350 ms (-87.6%)</span>
                        </div>
                        <div class="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                            <div class="h-full w-[14%] bg-gradient-to-r from-neon-indigo to-neon-cyan rounded-full"></div>
                        </div>
                    </div>
                </div>

                <!-- Tab 2: Infographics -->
                <div data-bento-panel="visuals" class="hidden space-y-5">
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Instead of burying value behind paragraphs, we craft interactive SVG diagrams, live ROI calculators, and glassmorphic product walkthroughs.
                    </p>
                    <div class="rounded-2xl bg-[#05070D]/80 border border-white/[0.07] p-4 flex items-center justify-between gap-4">
                        <svg class="w-full h-24" viewBox="0 0 360 80" fill="none">
                            <path d="M10 64 C 70 60, 100 26, 170 36 C 230 44, 270 14, 350 16" class="stroke-neon-cyan stroke-[2.5]" />
                            <path d="M10 64 C 70 60, 100 26, 170 36 C 230 44, 270 14, 350 16" class="stroke-white/40 stroke-[1] animate-cyber-flow" />
                            <circle cx="170" cy="36" r="4.5" class="fill-neon-indigo" />
                            <circle cx="350" cy="16" r="5" class="fill-neon-cyan" />
                        </svg>
                        <div class="shrink-0 text-right font-mono">
                            <div class="text-xs text-slate-500">AVG SESSION</div>
                            <div class="text-lg font-bold text-neon-cyan">+40% Time</div>
                        </div>
                    </div>
                </div>

                <!-- Tab 3: Security -->
                <div data-bento-panel="security" class="hidden space-y-5">
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Role-based access control, CSRF/XSS hardening, encrypted TLS delivery, and automated database backups built into every production deploy.
                    </p>
                    <div class="rounded-2xl bg-[#05070D]/80 border border-white/[0.07] p-4 grid grid-cols-2 gap-3 font-mono text-xs">
                        <div class="flex items-center gap-2 text-emerald-400"><span>&#10003;</span><span>SSL / HSTS Active</span></div>
                        <div class="flex items-center gap-2 text-emerald-400"><span>&#10003;</span><span>RBAC Permissions</span></div>
                        <div class="flex items-center gap-2 text-emerald-400"><span>&#10003;</span><span>Zero `.env` Exposure</span></div>
                        <div class="flex items-center gap-2 text-emerald-400"><span>&#10003;</span><span>Daily Automated Backups</span></div>
                    </div>
                </div>
            </div>

            <!-- Right Telemetry Column -->
            <div data-reveal-item class="lg:col-span-5 glass-panel glass-spotlight rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-6">
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="font-mono text-[10px] text-neon-indigo uppercase tracking-widest">// Live Telemetry</span>
                        <span class="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            200 OK
                        </span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Real-Time Performance Pulse</h3>
                    <p class="text-sm text-[#A1A8B8]">
                        Continuous monitoring across client deployments keeps response times fast and conversion funnels healthy.
                    </p>
                </div>

                <div class="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.07] text-center">
                    <div class="rounded-2xl bg-[#05070D]/75 border border-white/[0.06] p-3">
                        <span class="text-[9px] text-slate-500 font-mono uppercase tracking-widest block">Visitors</span>
                        <div id="live-visits" class="font-mono text-sm sm:text-base font-bold text-neon-cyan mt-1">2,481,209</div>
                    </div>
                    <div class="rounded-2xl bg-[#05070D]/75 border border-white/[0.06] p-3">
                        <span class="text-[9px] text-slate-500 font-mono uppercase tracking-widest block">Latency</span>
                        <div id="live-load" class="font-mono text-sm sm:text-base font-bold text-neon-amber mt-1">420ms</div>
                    </div>
                    <div class="rounded-2xl bg-[#05070D]/75 border border-white/[0.06] p-3">
                        <span class="text-[9px] text-slate-500 font-mono uppercase tracking-widest block">Goals</span>
                        <div id="live-conversions" class="font-mono text-sm sm:text-base font-bold text-neon-indigo mt-1">54,821</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 5. SPECIALIZED DIGITAL SERVICES -->
    <section id="services" class="py-20 md:py-24 border-t border-white/[0.07] space-y-12">
        <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="space-y-3 max-w-2xl">
                <span class="font-mono text-[11px] text-neon-cyan uppercase tracking-widest block">// CAPABILITIES</span>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Specialized Digital Services
                </h2>
                <p class="text-[#A1A8B8] text-base leading-relaxed">
                    End-to-end engineering, UI/UX systems, and optimization designed to move the needle on traffic and revenue.
                </p>
            </div>
            <a href="/solutions" class="glass-pill px-4 py-2.5 rounded-xl text-xs font-mono text-white uppercase tracking-wider shrink-0 self-start md:self-auto">
                View Pricing Plans &rarr;
            </a>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Service 1 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <div class="w-11 h-11 rounded-xl bg-neon-indigo/10 border border-neon-indigo/25 flex items-center justify-center text-neon-indigo">
                            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        </div>
                        <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest">01 / WEB DEV</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Website Development</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Custom, ultra-fast websites engineered with Laravel 10 and Tailwind CSS, tuned for sub-400ms speed and SEO visibility.
                    </p>
                </div>
                <button type="button" onclick="selectService('Website Development')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-indigo border border-white/[0.08] hover:border-neon-indigo text-slate-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all">
                    Enquire For Web Dev &rarr;
                </button>
            </div>

            <!-- Service 2 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <div class="w-11 h-11 rounded-xl bg-neon-cyan/10 border border-neon-cyan/25 flex items-center justify-center text-neon-cyan">
                            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                        </div>
                        <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest">02 / MOBILE</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">App Development</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Native and cross-platform iOS &amp; Android apps powered by clean RESTful APIs and real-time push infrastructure.
                    </p>
                </div>
                <button type="button" onclick="selectService('App Development')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-cyan border border-white/[0.08] hover:border-neon-cyan text-slate-200 hover:text-[#05070D] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For App Dev &rarr;
                </button>
            </div>

            <!-- Service 3 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <div class="w-11 h-11 rounded-xl bg-neon-amber/10 border border-neon-amber/25 flex items-center justify-center text-neon-amber">
                            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
                        </div>
                        <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest">03 / UI &amp; UX</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">UI/UX &amp; Motion Design</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Interactive prototypes, glassmorphic design systems, and scroll choreography tailored for retention and clarity.
                    </p>
                </div>
                <button type="button" onclick="selectService('UI/UX Design')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-amber border border-white/[0.08] hover:border-neon-amber text-slate-200 hover:text-[#05070D] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For UI/UX &rarr;
                </button>
            </div>

            <!-- Service 4 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <div class="w-11 h-11 rounded-xl bg-neon-indigo/10 border border-neon-indigo/25 flex items-center justify-center text-neon-indigo">
                            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                        </div>
                        <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest">04 / COMMERCE</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">E-Commerce Systems</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        High-converting storefronts with streamlined one-page checkouts, payment gateways, and automated inventory syncing.
                    </p>
                </div>
                <button type="button" onclick="selectService('E-Commerce Website Development')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-indigo border border-white/[0.08] hover:border-neon-indigo text-slate-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all">
                    Enquire For E-Commerce &rarr;
                </button>
            </div>

            <!-- Service 5 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <div class="w-11 h-11 rounded-xl bg-neon-cyan/10 border border-neon-cyan/25 flex items-center justify-center text-neon-cyan">
                            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </div>
                        <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest">05 / IDENTITY</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Brand &amp; Visual Systems</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Vector brand marks, custom product mockups, and cohesive visual identity systems engineered for digital clarity.
                    </p>
                </div>
                <button type="button" onclick="selectService('Logo and Graphic Design')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-cyan border border-white/[0.08] hover:border-neon-cyan text-slate-200 hover:text-[#05070D] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For Branding &rarr;
                </button>
            </div>

            <!-- Service 6 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <div class="w-11 h-11 rounded-xl bg-neon-amber/10 border border-neon-amber/25 flex items-center justify-center text-neon-amber">
                            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                        </div>
                        <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest">06 / GROWTH</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">SEO &amp; Conversion Growth</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Technical SEO audits, Core Web Vitals optimization, and funnel telemetry that convert organic visits into qualified leads.
                    </p>
                </div>
                <button type="button" onclick="selectService('SEO & Digital Marketing')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-amber border border-white/[0.08] hover:border-neon-amber text-slate-200 hover:text-[#05070D] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For SEO &rarr;
                </button>
            </div>

            <!-- Service 7 Full Width Managed Care -->
            <div data-reveal-item class="lg:col-span-3 glass-panel glass-spotlight rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div class="space-y-3 max-w-2xl">
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[10px] text-emerald-400 uppercase tracking-widest">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>24/7 Managed Infrastructure</span>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">Website Maintenance &amp; Managed Support</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Continuous uptime monitoring, daily automated database backups, security patching, and ongoing speed tuning so your team never worries about downtime.
                    </p>
                </div>
                <button type="button" onclick="selectService('Website Maintenance')" class="glass-pill px-6 py-3 rounded-xl text-xs font-mono font-semibold text-white uppercase tracking-wider whitespace-nowrap self-start md:self-center">
                    Enquire For Care Plan &rarr;
                </button>
            </div>
        </div>
    </section>

</div>

<!-- 6. QUICK ENQUIRY SECTION (Clean Dark Radial Ambient Glow — No Stock Photo) -->
<section id="quick-enquiry" class="relative w-full border-t border-white/[0.07] bg-[#060912] overflow-hidden mt-8">
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_25%_50%,rgba(99,102,241,0.12),transparent_70%),radial-gradient(ellipse_50%_50%_at_80%_30%,rgba(6,182,212,0.09),transparent_65%)] pointer-events-none"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Left Copy -->
        <div data-reveal="up" class="lg:col-span-6 space-y-6">
            <span class="font-mono text-[11px] text-neon-cyan uppercase tracking-widest block">// START A CONVERSATION</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero leading-tight">
                Let's build something fast and unforgettable.
            </h2>
            <p class="text-[#A1A8B8] text-base leading-relaxed max-w-lg">
                Share your product goals and timeline. Our engineering lead will reply within 24 hours with a technical roadmap and transparent scope.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 max-w-lg">
                <div class="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-4 space-y-1">
                    <div class="font-mono text-xs text-white font-semibold">24h Turnaround</div>
                    <div class="text-xs text-[#A1A8B8]">Itemized roadmap &amp; clear timeline</div>
                </div>
                <div class="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-4 space-y-1">
                    <div class="font-mono text-xs text-white font-semibold">Strict NDA Ready</div>
                    <div class="text-xs text-[#A1A8B8]">Direct to {{ \App\Models\Setting::getValue('contact_email', 'admin@infoiga.com') }}</div>
                </div>
            </div>
        </div>

        <!-- Right Resend-Inspired Minimal Glass Form -->
        <div data-reveal="up" class="lg:col-span-6">
            <div class="glass-panel rounded-3xl p-6 md:p-8 space-y-5">
                <div class="flex items-center justify-between border-b border-white/[0.07] pb-4">
                    <div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Request a Project Quote</h3>
                        <p class="text-xs text-[#A1A8B8] mt-0.5">Select any service above or fill in your requirements below.</p>
                    </div>
                    <span class="font-mono text-[10px] text-neon-cyan uppercase tracking-widest">// DIRECT</span>
                </div>

                <form action="{{ route('enquiry.store') }}" method="POST" class="space-y-4">
                    @csrf
                    <input type="hidden" name="source" value="homepage_quick_enquiry">

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="name" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Full Name *</label>
                            <input type="text" id="name" name="name" required placeholder="Alex Rivera" class="w-full px-3.5 py-2.5 bg-[#05070D]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="email" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Email Address *</label>
                            <input type="email" id="email" name="email" required placeholder="alex@company.com" class="w-full px-3.5 py-2.5 bg-[#05070D]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors" />
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="phone" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Phone Number *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full px-3.5 py-2.5 bg-[#05070D]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="service_select" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Interested Service *</label>
                            <select id="service_select" name="service" class="w-full px-3.5 py-2.5 bg-[#05070D] border border-white/[0.09] rounded-xl text-white text-xs focus:outline-none focus:border-neon-indigo transition-colors">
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
                        <textarea id="message" name="message" rows="3" required placeholder="Tell us about your project goals, target launch, and key features..." class="w-full px-3.5 py-2.5 bg-[#05070D]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors"></textarea>
                    </div>

                    <button type="submit" class="w-full py-3 px-5 rounded-xl bg-neon-indigo hover:bg-indigo-500 text-white font-semibold text-xs tracking-wider uppercase shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
                        Submit Project Enquiry &rarr;
                    </button>
                </form>
            </div>
        </div>
    </div>
</section>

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
