@extends('layouts.app')

@section('title', 'Selected Case Studies')
@section('meta_description', 'Real-world speed optimizations, interactive SaaS dashboards, and e-commerce checkout funnels engineered by Info IGA.')

@section('content')
<section class="bg-white py-14 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-3xl mx-auto text-center space-y-6">
        <span data-reveal="hero" class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest block">Case Studies</span>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#0F172A]">
            Projects &amp; Outcomes
        </h1>
        <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg leading-relaxed">
            Real-world performance transformations, interactive dashboards, and checkout funnels engineered for speed and conversion.
        </p>

        <div data-reveal="hero" class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button type="button" data-filter-btn="all" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-[#2563EB] text-white border-[#2563EB] transition-all cursor-pointer">All</button>
            <button type="button" data-filter-btn="performance" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white text-slate-600 border-slate-200 hover:border-slate-300 transition-all cursor-pointer">Performance</button>
            <button type="button" data-filter-btn="commerce" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white text-slate-600 border-slate-200 hover:border-slate-300 transition-all cursor-pointer">E-Commerce</button>
            <button type="button" data-filter-btn="systems" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white text-slate-600 border-slate-200 hover:border-slate-300 transition-all cursor-pointer">Cloud Systems</button>
            <button type="button" data-filter-btn="automation" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white text-slate-600 border-slate-200 hover:border-slate-300 transition-all cursor-pointer">AI &amp; Ops</button>
        </div>
    </div>
</section>

<section class="bg-[#F8FAFC] py-16 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <article data-filter-item data-filter-tags="performance,systems" class="project-card clean-card rounded-2xl p-4 space-y-4">
            <div class="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics" class="project-card-media w-full h-full object-cover" />
                <div class="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB]">+310% Engagement</div>
            </div>
            <div class="flex items-center justify-between px-1">
                <div>
                    <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Web &bull; Data Viz &bull; Laravel</div>
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">PulseFin Analytics</h2>
                </div>
                <a href="#breakdown-speed" class="project-card-arrow text-[#2563EB] text-xl font-semibold">&nearr;</a>
            </div>
        </article>

        <article data-filter-item data-filter-tags="systems,performance" class="project-card clean-card rounded-2xl p-4 space-y-4">
            <div class="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img src="/images/projects/project-cloud.jpg" alt="Aether Cloud Console" class="project-card-media w-full h-full object-cover" />
                <div class="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB]">2.8s &rarr; 0.35s Load</div>
            </div>
            <div class="flex items-center justify-between px-1">
                <div>
                    <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Systems &bull; UI/UX &bull; API</div>
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">Aether Cloud Console</h2>
                </div>
                <a href="#breakdown-speed" class="project-card-arrow text-[#2563EB] text-xl font-semibold">&nearr;</a>
            </div>
        </article>

        <article data-filter-item data-filter-tags="commerce,performance" class="project-card clean-card rounded-2xl p-4 space-y-4">
            <div class="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img src="/images/projects/project-commerce.jpg" alt="Veloce Commerce" class="project-card-media w-full h-full object-cover" />
                <div class="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB]">1.2% &rarr; 4.8% Checkout</div>
            </div>
            <div class="flex items-center justify-between px-1">
                <div>
                    <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">E-Commerce &bull; Checkout &bull; SEO</div>
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">Veloce Commerce</h2>
                </div>
                <a href="#breakdown-funnel" class="project-card-arrow text-[#2563EB] text-xl font-semibold">&nearr;</a>
            </div>
        </article>

        <article data-filter-item data-filter-tags="automation,systems" class="project-card clean-card rounded-2xl p-4 space-y-4">
            <div class="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img src="/images/projects/project-ai-ops.jpg" alt="Nexus AI Ops" class="project-card-media w-full h-full object-cover" />
                <div class="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB]">-64% Manual Ops</div>
            </div>
            <div class="flex items-center justify-between px-1">
                <div>
                    <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Automation &bull; Pipeline &bull; Full-Stack</div>
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">Nexus AI Ops</h2>
                </div>
                <a href="/contact" class="project-card-arrow text-[#2563EB] text-xl font-semibold">&nearr;</a>
            </div>
        </article>
    </div>
</section>

<!-- Before / After Breakdowns -->
<section class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-16">
        <div id="breakdown-speed" class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div class="space-y-5">
                <span class="font-mono text-xs text-[#2563EB] tracking-widest uppercase font-semibold">Case Study 01</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-3xl text-[#0F172A]">SaaS Dashboard Speed Boost</h3>
                <p class="text-[#475569] text-sm leading-relaxed">
                    A data-heavy application was losing users due to slow initial loads. By refactoring Eloquent queries, adding response caching, and bundling assets cleanly with Vite, we cut page load time by 87.5%.
                </p>
                <div class="grid grid-cols-2 gap-4">
                    <div class="clean-card p-4 rounded-2xl border-l-4 border-l-rose-500">
                        <span class="text-[10px] text-slate-500 font-mono block uppercase">Before Optimization</span>
                        <strong class="text-2xl text-rose-600 font-mono block mt-1">2.8s</strong>
                    </div>
                    <div class="clean-card p-4 rounded-2xl border-l-4 border-l-emerald-500">
                        <span class="text-[10px] text-slate-500 font-mono block uppercase">After Optimization</span>
                        <strong class="text-2xl text-emerald-600 font-mono block mt-1">350ms</strong>
                    </div>
                </div>
            </div>

            <div class="clean-card rounded-3xl p-6 md:p-8 space-y-6 bg-[#F8FAFC]">
                <div class="font-mono text-xs text-[#0F172A] font-semibold tracking-widest uppercase">Loading Performance Comparison</div>
                <div class="space-y-5">
                    <div class="space-y-2">
                        <div class="flex justify-between text-xs font-mono">
                            <span class="text-rose-600">Before Speed</span>
                            <span class="text-rose-600">2.80s</span>
                        </div>
                        <div class="w-full h-7 bg-white rounded-lg overflow-hidden border border-slate-200">
                            <div class="bg-rose-500/80 h-full w-full rounded-l-md"></div>
                        </div>
                    </div>
                    <div class="space-y-2">
                        <div class="flex justify-between text-xs font-mono">
                            <span class="text-[#2563EB] font-semibold">After Speed (Cache + Query Tuning)</span>
                            <span class="text-[#2563EB] font-semibold">0.35s (-87.5%)</span>
                        </div>
                        <div class="w-full h-7 bg-white rounded-lg overflow-hidden border border-slate-200">
                            <div class="bg-[#2563EB] h-full w-[12.5%] rounded-l-md"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div id="breakdown-funnel" class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-12 border-t border-slate-200">
            <div class="space-y-5 lg:order-2">
                <span class="font-mono text-xs text-[#2563EB] tracking-widest uppercase font-semibold">Case Study 02</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-3xl text-[#0F172A]">E-Commerce Checkout Funnel</h3>
                <p class="text-[#475569] text-sm leading-relaxed">
                    An online brand suffered high cart abandonment from a multi-step payment flow. We redesigned the storefront into a fast one-page checkout with crisp visual feedback, multiplying completions 4&times;.
                </p>
                <div class="grid grid-cols-2 gap-4">
                    <div class="clean-card p-4 rounded-2xl border-l-4 border-l-rose-500">
                        <span class="text-[10px] text-slate-500 font-mono block uppercase">Before Conversion</span>
                        <strong class="text-2xl text-rose-600 font-mono block mt-1">1.2%</strong>
                    </div>
                    <div class="clean-card p-4 rounded-2xl border-l-4 border-l-emerald-500">
                        <span class="text-[10px] text-slate-500 font-mono block uppercase">After Conversion</span>
                        <strong class="text-2xl text-emerald-600 font-mono block mt-1">4.8%</strong>
                    </div>
                </div>
            </div>

            <div class="clean-card rounded-3xl p-6 md:p-8 space-y-6 lg:order-1 bg-[#F8FAFC]">
                <div class="font-mono text-xs text-[#0F172A] font-semibold tracking-widest uppercase text-center">Checkout Completion Rate</div>
                <div class="flex items-end justify-center space-x-12 h-48 pt-4">
                    <div class="flex flex-col items-center space-y-2 h-full justify-end">
                        <span class="font-mono text-xs text-rose-600">1.2%</span>
                        <div class="w-16 bg-rose-100 border border-rose-300 rounded-t-lg" style="height: 25%;"></div>
                        <span class="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Legacy</span>
                    </div>
                    <div class="flex flex-col items-center space-y-2 h-full justify-end">
                        <span class="font-mono text-xs text-[#2563EB] font-bold">4.8% (+300%)</span>
                        <div class="w-16 bg-[#2563EB] rounded-t-lg shadow-sm" style="height: 100%;"></div>
                        <span class="text-[10px] text-[#0F172A] font-mono font-semibold uppercase tracking-widest">Optimized</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
@endsection
