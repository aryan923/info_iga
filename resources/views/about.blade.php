@extends('layouts.app')

@section('title', 'Our Story in Numbers')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-24 pb-24">

    <!-- Editorial Header + KPI Strip -->
    <section class="pt-8 text-center max-w-3xl mx-auto space-y-6">
        <div data-reveal="hero" class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.09] font-mono text-[11px] text-neon-cyan tracking-wider uppercase">
            <span>About // Engineering Studio</span>
        </div>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-gradient-hero">
            Our Story in Numbers
        </h1>
        <p data-reveal="hero" class="text-[#A1A8B8] text-base sm:text-lg leading-relaxed">
            We build high-performance interactive web systems. Instead of vague agency slogans, we prove capability through load speeds, uptime, and measurable conversion gains.
        </p>

        <div data-reveal="hero" class="grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.07]">
            <div class="glass-panel rounded-2xl p-4">
                <div class="font-mono text-2xl sm:text-3xl font-bold text-white">412+</div>
                <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">Deployments</div>
            </div>
            <div class="glass-panel rounded-2xl p-4">
                <div class="font-mono text-2xl sm:text-3xl font-bold text-neon-cyan">180ms</div>
                <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">Avg Response</div>
            </div>
            <div class="glass-panel rounded-2xl p-4">
                <div class="font-mono text-2xl sm:text-3xl font-bold text-emerald-400">99.98%</div>
                <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">Uptime SLA</div>
            </div>
        </div>
    </section>

    <!-- Scroll-Scrubbed Timeline -->
    <section class="space-y-12">
        <div data-reveal="up" class="text-center space-y-2">
            <span class="font-mono text-[11px] text-neon-indigo uppercase tracking-widest">// EVOLUTION</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl text-white">Our Progress Over Time</h2>
        </div>

        <div class="relative max-w-3xl mx-auto pl-8 sm:pl-10 space-y-10">
            <!-- Base track + scroll-scrubbed glowing fill line -->
            <div class="absolute left-0 top-2 bottom-2 w-px bg-white/[0.08]"></div>
            <div data-timeline-progress class="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-neon-indigo via-neon-cyan to-neon-amber"></div>

            <!-- Phase 01 -->
            <div data-reveal="up" class="relative glass-panel glass-spotlight rounded-2xl p-6 space-y-3">
                <div class="absolute -left-[41px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#05070D] border-2 border-neon-indigo shadow-neon-indigo"></div>
                <span class="font-mono text-[11px] text-neon-indigo font-semibold tracking-widest uppercase">// PHASE 01 // 2024</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Launch &amp; Core Foundation</h3>
                <p class="text-[#A1A8B8] text-sm leading-relaxed">
                    Founded with a focused mission: fix slow, confusing websites using clean Laravel architectures and reliable production environments.
                </p>
                <div class="flex flex-wrap gap-6 pt-2 font-mono text-xs text-slate-500">
                    <span>Deployments: <strong class="text-white">12</strong></span>
                    <span>Average Load: <strong class="text-white">850ms</strong></span>
                </div>
            </div>

            <!-- Phase 02 -->
            <div data-reveal="up" class="relative glass-panel glass-spotlight rounded-2xl p-6 space-y-3">
                <div class="absolute -left-[41px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#05070D] border-2 border-neon-cyan shadow-neon-cyan"></div>
                <span class="font-mono text-[11px] text-neon-cyan font-semibold tracking-widest uppercase">// PHASE 02 // 2025</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Speed &amp; Scaling Boost</h3>
                <p class="text-[#A1A8B8] text-sm leading-relaxed">
                    Introduced multi-layer caching, optimized database indexing, and hardened security pipelines—cutting load times in half under heavy traffic.
                </p>
                <div class="flex flex-wrap gap-6 pt-2 font-mono text-xs text-slate-500">
                    <span>Deployments: <strong class="text-white">85</strong></span>
                    <span>Average Load: <strong class="text-white">410ms</strong></span>
                </div>
            </div>

            <!-- Phase 03 -->
            <div data-reveal="up" class="relative glass-panel glass-spotlight rounded-2xl p-6 space-y-3">
                <div class="absolute -left-[41px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#05070D] border-2 border-neon-amber shadow-neon-amber"></div>
                <span class="font-mono text-[11px] text-neon-amber font-semibold tracking-widest uppercase">// PHASE 03 // 2026</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Interactive Visual Systems</h3>
                <p class="text-[#A1A8B8] text-sm leading-relaxed">
                    Unified frosted glassmorphism, GSAP + Lenis scroll choreography, and lightweight interactive SVG diagrams so every client site explains itself effortlessly.
                </p>
                <div class="flex flex-wrap gap-6 pt-2 font-mono text-xs text-slate-500">
                    <span>Deployments: <strong class="text-white">412+</strong></span>
                    <span>Average Load: <strong class="text-white">180ms</strong></span>
                </div>
            </div>
        </div>
    </section>

    <!-- Tech Stack Matrix -->
    <section class="space-y-12 pt-12 border-t border-white/[0.07]">
        <div data-reveal="up" class="text-center space-y-3">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl text-white">Production Tech Stack Matrix</h2>
            <p class="text-[#A1A8B8] max-w-xl mx-auto text-sm">
                The verified tools and frameworks powering every Info IGA build.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div data-reveal-item class="glass-panel glass-spotlight rounded-2xl p-6 space-y-5">
                <div class="flex items-center justify-between">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Design &amp; Front-End</h3>
                    <span class="font-mono text-[10px] text-neon-indigo uppercase">// FRONT-END</span>
                </div>
                <div class="space-y-3 text-sm font-mono">
                    <div class="flex justify-between items-center border-b border-white/[0.06] pb-2.5">
                        <span class="text-slate-300">Tailwind CSS</span>
                        <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Active v4</span>
                    </div>
                    <div class="flex justify-between items-center border-b border-white/[0.06] pb-2.5">
                        <span class="text-slate-300">GSAP + Lenis</span>
                        <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">60 FPS</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-slate-300">Vite Compiler</span>
                        <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Bundled</span>
                    </div>
                </div>
            </div>

            <div data-reveal-item class="glass-panel glass-spotlight rounded-2xl p-6 space-y-5">
                <div class="flex items-center justify-between">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Back-End Core</h3>
                    <span class="font-mono text-[10px] text-neon-cyan uppercase">// BACK-END</span>
                </div>
                <div class="space-y-3 text-sm font-mono">
                    <div class="flex justify-between items-center border-b border-white/[0.06] pb-2.5">
                        <span class="text-slate-300">PHP Core</span>
                        <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">v8.2+</span>
                    </div>
                    <div class="flex justify-between items-center border-b border-white/[0.06] pb-2.5">
                        <span class="text-slate-300">Laravel Framework</span>
                        <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">v10.x</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-slate-300">RBAC Auth &amp; API</span>
                        <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Hardened</span>
                    </div>
                </div>
            </div>

            <div data-reveal-item class="glass-panel glass-spotlight rounded-2xl p-6 space-y-5">
                <div class="flex items-center justify-between">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Data &amp; Hosting</h3>
                    <span class="font-mono text-[10px] text-neon-amber uppercase">// INFRA</span>
                </div>
                <div class="space-y-3 text-sm font-mono">
                    <div class="flex justify-between items-center border-b border-white/[0.06] pb-2.5">
                        <span class="text-slate-300">MySQL 8.0</span>
                        <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Indexed</span>
                    </div>
                    <div class="flex justify-between items-center border-b border-white/[0.06] pb-2.5">
                        <span class="text-slate-300">Cloud &amp; Shared</span>
                        <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Zero-Downtime</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-slate-300">TLS &amp; Caching</span>
                        <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Optimized</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

</div>
@endsection
