@extends('layouts.app')

@section('title', 'Insights & Engineering Blog')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-14 pb-24">

    <!-- Resend-Inspired Blog Header + Category Pills -->
    <section class="pt-8 space-y-8 border-b border-white/[0.07] pb-10">
        <div data-reveal="hero" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="space-y-2">
                <span class="font-mono text-[11px] text-neon-indigo uppercase tracking-widest block">// ENGINEERING INSIGHTS</span>
                <h1 class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-gradient-hero">
                    Blog
                </h1>
            </div>
            <p class="text-[#A1A8B8] text-sm sm:text-base max-w-md leading-relaxed">
                Plain-English guides, frontend motion techniques, and backend architecture notes from our engineering studio.
            </p>
        </div>

        <div data-reveal="hero" class="flex flex-wrap items-center gap-2">
            <button type="button" data-filter-btn="all" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white text-[#000000] border-white transition-all">All</button>
            <button type="button" data-filter-btn="architecture" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25 transition-all">Architecture</button>
            <button type="button" data-filter-btn="performance" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25 transition-all">Performance</button>
            <button type="button" data-filter-btn="design" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25 transition-all">Visual UX</button>
        </div>
    </section>

    <!-- Featured 2-Column Row (Resend Blog Rhythm) -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Featured Post 1 -->
        <article data-filter-item data-filter-tags="architecture,performance" data-reveal="up" class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
            <div class="space-y-5">
                <div class="aspect-video bg-[#000000] border border-white/[0.07] rounded-2xl p-6 flex items-center justify-center overflow-hidden">
                    <svg class="w-full h-full max-h-36" viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="12" y="28" width="64" height="44" rx="10" class="fill-neon-indigo/10 stroke-neon-indigo stroke-[1.5]" />
                        <text x="44" y="53" text-anchor="middle" fill="#A5B4FC" class="font-mono text-[10px]">VITE</text>
                        <line x1="76" y1="50" x2="124" y2="50" class="stroke-neon-cyan/70 stroke-[1.5] animate-cyber-flow" />
                        <rect x="124" y="20" width="124" height="60" rx="12" class="fill-neon-cyan/10 stroke-neon-cyan stroke-[1.5]" />
                        <text x="186" y="54" text-anchor="middle" fill="#67E8F9" class="font-mono text-[10px]">LARAVEL ENGINE</text>
                    </svg>
                </div>

                <div class="space-y-2">
                    <span class="font-mono text-[10px] text-neon-indigo tracking-widest uppercase font-semibold">// ARCHITECTURE</span>
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white group-hover:text-neon-cyan transition-colors">
                        Building Sub-400ms Laravel + Vite Experiences
                    </h2>
                    <p class="text-[#A1A8B8] text-sm leading-relaxed">
                        How asset pre-bundling, route caching, and lightweight GSAP motion replace bloated front-end frameworks with near-instant responsiveness.
                    </p>
                </div>
            </div>
            <div class="pt-4 border-t border-white/[0.06] flex justify-between items-center text-xs font-mono">
                <span class="text-slate-500">July 20, 2026 &bull; 5 min read</span>
                <a href="/contact" class="text-neon-cyan hover:underline">Discuss Stack &rarr;</a>
            </div>
        </article>

        <!-- Featured Post 2 -->
        <article data-filter-item data-filter-tags="performance" data-reveal="up" class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
            <div class="space-y-5">
                <div class="aspect-video bg-[#000000] border border-white/[0.07] rounded-2xl p-6 flex items-center justify-center overflow-hidden">
                    <svg class="w-full h-full max-h-36" viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="58" cy="50" r="22" class="fill-neon-cyan/10 stroke-neon-cyan stroke-[1.5]" />
                        <text x="58" y="53" text-anchor="middle" fill="#67E8F9" class="font-mono text-[9px]">ORIGIN</text>
                        <path d="M 80 50 Q 130 18 180 50" fill="none" class="stroke-neon-amber/60 stroke-[1.5] animate-cyber-flow" />
                        <circle cx="202" cy="50" r="22" class="fill-neon-amber/10 stroke-neon-amber stroke-[1.5]" />
                        <text x="202" y="53" text-anchor="middle" fill="#FCD34D" class="font-mono text-[9px]">CACHE</text>
                    </svg>
                </div>

                <div class="space-y-2">
                    <span class="font-mono text-[10px] text-neon-cyan tracking-widest uppercase font-semibold">// PERFORMANCE</span>
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white group-hover:text-neon-cyan transition-colors">
                        Making Websites Load Instantly with Edge Caching
                    </h2>
                    <p class="text-[#A1A8B8] text-sm leading-relaxed">
                        Practical caching strategies, database query indexing, and asset compression techniques that keep response times fast under traffic spikes.
                    </p>
                </div>
            </div>
            <div class="pt-4 border-t border-white/[0.06] flex justify-between items-center text-xs font-mono">
                <span class="text-slate-500">July 18, 2026 &bull; 4 min read</span>
                <a href="/case-studies" class="text-neon-cyan hover:underline">See Benchmarks &rarr;</a>
            </div>
        </article>
    </section>

    <!-- Secondary Article Row -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article data-filter-item data-filter-tags="design" data-reveal="up" class="glass-panel glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-5 group">
            <div class="space-y-4">
                <div class="bg-[#000000] border border-white/[0.06] rounded-xl p-4 flex items-center justify-center h-32">
                    <div class="flex space-x-3 items-center justify-center">
                        <div class="w-8 h-8 rounded-full bg-neon-indigo/80 shadow-neon-indigo animate-pulse-slow"></div>
                        <div class="w-8 h-8 rounded-full bg-neon-cyan/80 shadow-neon-cyan"></div>
                        <div class="w-8 h-8 rounded-full bg-neon-amber/80 shadow-neon-amber animate-pulse-slow"></div>
                    </div>
                </div>
                <span class="font-mono text-[10px] text-neon-amber tracking-widest uppercase font-semibold">// VISUAL UX</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white group-hover:text-neon-cyan transition-colors">
                    Why High-Contrast Glassmorphism Holds Attention
                </h3>
                <p class="text-[#A1A8B8] text-xs leading-relaxed">
                    How clean typography, restrained dark surfaces, and interactive diagrams increase session duration by up to 40%.
                </p>
            </div>
            <div class="pt-4 border-t border-white/[0.06] flex justify-between items-center text-xs font-mono">
                <span class="text-slate-500">July 15, 2026</span>
                <a href="/solutions" class="text-neon-cyan hover:underline">Explore UI &rarr;</a>
            </div>
        </article>

        <article data-filter-item data-filter-tags="design,performance" data-reveal="up" class="glass-panel glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-5 group">
            <div class="space-y-4">
                <div class="bg-[#000000] border border-white/[0.06] rounded-xl p-4 flex items-center justify-center h-32 font-mono text-xs text-slate-400">
                    <span class="px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03]">lerp: 0.09 &bull; 60 FPS</span>
                </div>
                <span class="font-mono text-[10px] text-neon-cyan tracking-widest uppercase font-semibold">// MOTION ENGINEERING</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white group-hover:text-neon-cyan transition-colors">
                    Restrained Scroll Choreography with GSAP + Lenis
                </h3>
                <p class="text-[#A1A8B8] text-xs leading-relaxed">
                    Why GPU-composited scroll reveals feel crisp and professional without turning a B2B website into a sluggish art project.
                </p>
            </div>
            <div class="pt-4 border-t border-white/[0.06] flex justify-between items-center text-xs font-mono">
                <span class="text-slate-500">July 12, 2026</span>
                <a href="/case-studies" class="text-neon-cyan hover:underline">View Work &rarr;</a>
            </div>
        </article>

        <article data-filter-item data-filter-tags="architecture" data-reveal="up" class="glass-panel glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-5 group">
            <div class="space-y-4">
                <div class="bg-[#000000] border border-white/[0.06] rounded-xl p-4 flex items-center justify-center h-32 font-mono text-xs text-emerald-400">
                    <span class="px-3 py-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10">ROI +45% AVG</span>
                </div>
                <span class="font-mono text-[10px] text-neon-indigo tracking-widest uppercase font-semibold">// CONVERSION SYSTEMS</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white group-hover:text-neon-cyan transition-colors">
                    Turning Passive Visitors Into Qualified Leads
                </h3>
                <p class="text-[#A1A8B8] text-xs leading-relaxed">
                    How interactive ROI calculators and clear architecture walkthroughs shorten sales cycles before the first call.
                </p>
            </div>
            <div class="pt-4 border-t border-white/[0.06] flex justify-between items-center text-xs font-mono">
                <span class="text-slate-500">July 08, 2026</span>
                <a href="/contact" class="text-neon-cyan hover:underline">Try Estimator &rarr;</a>
            </div>
        </article>
    </section>

</div>
@endsection
