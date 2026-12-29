@extends('layouts.app')

@section('title', 'Our Story in Numbers')
@section('meta_description', 'Learn how Info IGA engineers sub-400ms Laravel, Tailwind v4, and WebGL web platforms built for speed, security, and measurable conversion.')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-14 md:space-y-24 pb-16 md:pb-24">

    <!-- Editorial Header + KPI Strip -->
    <section class="pt-8 text-center max-w-3xl mx-auto space-y-6">
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-gradient-hero">
            Our Story in Numbers
        </h1>
        <p data-reveal="hero" class="text-[#A1A8B8] text-base sm:text-lg leading-relaxed">
            We build high-performance interactive web systems. Instead of vague agency slogans, we prove capability through load speeds, uptime, and measurable conversion gains.
        </p>

        <div data-reveal="hero" class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.07]">
            <div class="glass-panel rounded-2xl p-4">
                <div class="font-mono text-2xl sm:text-3xl font-bold text-white">Sub-400ms</div>
                <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">Target Response</div>
            </div>
            <div class="glass-panel rounded-2xl p-4">
                <div class="font-mono text-2xl sm:text-3xl font-bold text-sky-400">60 FPS</div>
                <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">GPU Motion</div>
            </div>
            <div class="glass-panel rounded-2xl p-4">
                <div class="font-mono text-2xl sm:text-3xl font-bold text-emerald-400">Full-Stack</div>
                <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">Laravel + WebGL</div>
            </div>
        </div>
    </section>

    <!-- Scroll-Scrubbed Timeline -->
    <section class="space-y-12">
        <div data-reveal="up" class="text-center space-y-2">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl text-white">Our Progress Over Time</h2>
        </div>

        <div class="relative max-w-3xl mx-auto pl-8 sm:pl-10 space-y-10">
            <!-- Base track + scroll-scrubbed glowing fill line -->
            <div class="absolute left-0 top-2 bottom-2 w-px bg-white/[0.08]"></div>
            <div data-timeline-progress class="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-sky-500 via-sky-400 to-sky-200"></div>

            <!-- Phase 01 -->
            <div data-reveal="up" class="relative glass-panel glass-spotlight rounded-2xl p-6 space-y-3">
                <div class="absolute -left-[41px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#000000] border-2 border-sky-500 shadow-neon-indigo"></div>
                <span class="font-mono text-[11px] text-sky-400 font-semibold tracking-widest uppercase">2024</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Launch &amp; Core Foundation</h3>
                <p class="text-[#A1A8B8] text-sm leading-relaxed">
                    Founded with a focused mission: replace slow, bloated websites with clean Laravel architectures and reliable production environments.
                </p>
            </div>

            <!-- Phase 02 -->
            <div data-reveal="up" class="relative glass-panel glass-spotlight rounded-2xl p-6 space-y-3">
                <div class="absolute -left-[41px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#000000] border-2 border-sky-400 shadow-neon-cyan"></div>
                <span class="font-mono text-[11px] text-sky-400 font-semibold tracking-widest uppercase">2025</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Speed &amp; Scaling Boost</h3>
                <p class="text-[#A1A8B8] text-sm leading-relaxed">
                    Introduced multi-layer caching, optimized database indexing, and hardened security pipelines—cutting load times under heavy traffic.
                </p>
            </div>

            <!-- Phase 03 -->
            <div data-reveal="up" class="relative glass-panel glass-spotlight rounded-2xl p-6 space-y-3">
                <div class="absolute -left-[41px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#000000] border-2 border-sky-300 shadow-neon-amber"></div>
                <span class="font-mono text-[11px] text-sky-300 font-semibold tracking-widest uppercase">2026</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Interactive Visual Systems</h3>
                <p class="text-[#A1A8B8] text-sm leading-relaxed">
                    Unified obsidian glassmorphism, GSAP + Lenis scroll choreography, and custom Three.js shaders so every client site communicates clearly.
                </p>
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
