@extends('layouts.app')

@section('title', 'Selected Case Studies')
@section('meta_description', 'Real-world speed optimizations, interactive SaaS dashboards, and e-commerce checkout funnels engineered by Info IGA.')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-14 md:space-y-24 pb-16 md:pb-24">

    <!-- Lusion-Inspired Editorial Header -->
    <section class="pt-8 space-y-8 border-b border-white/[0.07] pb-12">
        <div data-reveal="hero" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="space-y-3">
                <div class="flex items-start gap-3">
                    <h1 class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.04em] text-gradient-hero">
                        Projects
                    </h1>
                    <span class="font-mono text-sm sm:text-base text-slate-500 mt-2">04</span>
                </div>
            </div>
            <p class="text-[#A1A8B8] text-sm sm:text-base max-w-md leading-relaxed">
                Real-world performance transformations, interactive dashboards, and checkout funnels engineered for speed and conversion.
            </p>
        </div>

        <!-- Filter Pills -->
        <div data-reveal="hero" class="flex flex-wrap items-center gap-2.5">
            <button type="button" data-filter-btn="all" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white text-[#000000] border-white transition-all">All</button>
            <button type="button" data-filter-btn="performance" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25 transition-all">Performance</button>
            <button type="button" data-filter-btn="commerce" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25 transition-all">E-Commerce</button>
            <button type="button" data-filter-btn="systems" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25 transition-all">Cloud Systems</button>
            <button type="button" data-filter-btn="automation" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25 transition-all">AI &amp; Ops</button>
        </div>
    </section>

    <!-- Lusion-Style 2-Column Showcase Grid -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
        <article data-filter-item data-filter-tags="performance,systems" data-reveal="up" class="project-card group space-y-4">
            <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#040509]">
                <img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics" class="project-card-media w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-transparent pointer-events-none"></div>
                <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-emerald-300">+310% Engagement</div>
            </div>
            <div class="space-y-1.5 px-1">
                <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">Web &bull; Data Viz &bull; Laravel &bull; Motion</div>
                <div class="flex items-center justify-between gap-4">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white">PulseFin Analytics</h2>
                    <a href="#breakdown-speed" class="project-card-arrow text-slate-400 group-hover:text-neon-cyan text-xl">&#8599;</a>
                </div>
            </div>
        </article>

        <article data-filter-item data-filter-tags="systems,performance" data-reveal="up" class="project-card group space-y-4">
            <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#040509]">
                <img src="/images/projects/project-cloud.jpg" alt="Aether Cloud Console" class="project-card-media w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-transparent pointer-events-none"></div>
                <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-cyan-300">2.8s &rarr; 0.35s Load</div>
            </div>
            <div class="space-y-1.5 px-1">
                <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">Systems &bull; UI/UX &bull; Architecture &bull; API</div>
                <div class="flex items-center justify-between gap-4">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white">Aether Cloud Console</h2>
                    <a href="#breakdown-speed" class="project-card-arrow text-slate-400 group-hover:text-neon-cyan text-xl">&#8599;</a>
                </div>
            </div>
        </article>

        <article data-filter-item data-filter-tags="commerce,performance" data-reveal="up" class="project-card group space-y-4">
            <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#040509]">
                <img src="/images/projects/project-commerce.jpg" alt="Veloce Commerce" class="project-card-media w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-transparent pointer-events-none"></div>
                <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-sky-300">1.2% &rarr; 4.8% Checkout</div>
            </div>
            <div class="space-y-1.5 px-1">
                <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">E-Commerce &bull; Checkout &bull; Speed &bull; SEO</div>
                <div class="flex items-center justify-between gap-4">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white">Veloce Commerce</h2>
                    <a href="#breakdown-funnel" class="project-card-arrow text-slate-400 group-hover:text-sky-400 text-xl">&#8599;</a>
                </div>
            </div>
        </article>

        <article data-filter-item data-filter-tags="automation,systems" data-reveal="up" class="project-card group space-y-4">
            <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#040509]">
                <img src="/images/projects/project-ai-ops.jpg" alt="Nexus AI Ops" class="project-card-media w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-transparent pointer-events-none"></div>
                <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-sky-300">-64% Manual Ops</div>
            </div>
            <div class="space-y-1.5 px-1">
                <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">Automation &bull; Pipeline &bull; Full-Stack</div>
                <div class="flex items-center justify-between gap-4">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white">Nexus AI Ops</h2>
                    <a href="/contact" class="project-card-arrow text-slate-400 group-hover:text-sky-400 text-xl">&#8599;</a>
                </div>
            </div>
        </article>
    </section>

    <!-- Measurable Before / After Breakdowns -->
    <section class="space-y-16 pt-16 border-t border-white/[0.07]">
        <!-- Breakdown 1 -->
        <div id="breakdown-speed" data-reveal="up" class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div class="space-y-5">
                <span class="font-mono text-xs text-neon-indigo tracking-widest uppercase font-semibold">Case Study 01</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-3xl text-white">SaaS Dashboard Speed Boost</h3>
                <p class="text-[#A1A8B8] text-sm leading-relaxed">
                    A data-heavy application was losing users due to slow initial loads. By refactoring Eloquent queries, adding response caching, and bundling assets cleanly with Vite, we cut page load time by 87.5%.
                </p>
                <div class="grid grid-cols-2 gap-4">
                    <div class="glass-panel p-4 rounded-2xl border-l-2 border-l-rose-500">
                        <span class="text-[10px] text-slate-500 font-mono block uppercase">Before Optimization</span>
                        <strong class="text-2xl text-rose-400 font-mono block mt-1">2.8s</strong>
                    </div>
                    <div class="glass-panel p-4 rounded-2xl border-l-2 border-l-emerald-500">
                        <span class="text-[10px] text-slate-500 font-mono block uppercase">After Optimization</span>
                        <strong class="text-2xl text-emerald-400 font-mono block mt-1">350ms</strong>
                    </div>
                </div>
            </div>

            <div class="glass-panel glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6">
                <div class="font-mono text-xs text-white tracking-widest uppercase">Loading Performance Comparison</div>
                <div class="space-y-5">
                    <div class="space-y-2">
                        <div class="flex justify-between text-xs font-mono">
                            <span class="text-rose-400">Before Speed</span>
                            <span class="text-rose-400">2.80s</span>
                        </div>
                        <div class="w-full h-7 bg-[#000000] rounded-lg overflow-hidden border border-white/[0.06]">
                            <div data-bar-grow="width" class="bg-rose-500/75 h-full w-full rounded-l-md"></div>
                        </div>
                    </div>
                    <div class="space-y-2">
                        <div class="flex justify-between text-xs font-mono">
                            <span class="text-emerald-400">After Speed (Cache + Query Tuning)</span>
                            <span class="text-emerald-400">0.35s (-87.5%)</span>
                        </div>
                        <div class="w-full h-7 bg-[#000000] rounded-lg overflow-hidden border border-white/[0.06]">
                            <div data-bar-grow="width" class="bg-gradient-to-r from-neon-indigo to-emerald-400 h-full w-[12.5%] rounded-l-md"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Breakdown 2 -->
        <div id="breakdown-funnel" data-reveal="up" class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-10 border-t border-white/[0.06]">
            <div class="space-y-5 lg:order-2">
                <span class="font-mono text-xs text-neon-cyan tracking-widest uppercase font-semibold">Case Study 02</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-3xl text-white">E-Commerce Checkout Funnel</h3>
                <p class="text-[#A1A8B8] text-sm leading-relaxed">
                    An online brand suffered high cart abandonment from a multi-step payment flow. We redesigned the storefront into a fast one-page glassmorphic checkout with crisp visual feedback, multiplying completions 4&times;.
                </p>
                <div class="grid grid-cols-2 gap-4">
                    <div class="glass-panel p-4 rounded-2xl border-l-2 border-l-rose-500">
                        <span class="text-[10px] text-slate-500 font-mono block uppercase">Before Conversion</span>
                        <strong class="text-2xl text-rose-400 font-mono block mt-1">1.2%</strong>
                    </div>
                    <div class="glass-panel p-4 rounded-2xl border-l-2 border-l-emerald-500">
                        <span class="text-[10px] text-slate-500 font-mono block uppercase">After Conversion</span>
                        <strong class="text-2xl text-emerald-400 font-mono block mt-1">4.8%</strong>
                    </div>
                </div>
            </div>

            <div class="glass-panel glass-glow-cyan rounded-3xl p-6 md:p-8 space-y-6 lg:order-1">
                <div class="font-mono text-xs text-white tracking-widest uppercase text-center">Checkout Completion Rate</div>
                <div class="flex items-end justify-center space-x-12 h-48 pt-4">
                    <div class="flex flex-col items-center space-y-2 h-full justify-end">
                        <span class="font-mono text-xs text-rose-400">1.2%</span>
                        <div data-bar-grow="height" class="w-16 bg-rose-500/20 border border-rose-500/40 rounded-t-lg" style="height: 25%;"></div>
                        <span class="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Legacy</span>
                    </div>
                    <div class="flex flex-col items-center space-y-2 h-full justify-end">
                        <span class="font-mono text-xs text-emerald-400 font-bold">4.8% (+300%)</span>
                        <div data-bar-grow="height" class="w-16 bg-gradient-to-t from-neon-cyan/40 to-emerald-400/70 border border-emerald-400/50 rounded-t-lg shadow-neon-cyan" style="height: 100%;"></div>
                        <span class="text-[10px] text-slate-300 font-mono uppercase tracking-widest">Optimized</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

</div>
@endsection
