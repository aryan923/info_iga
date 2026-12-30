@extends('layouts.app')

@section('title', 'Our Story in Numbers')
@section('meta_description', 'Learn how Info IGA engineers sub-400ms Laravel, Tailwind v4, and modern JS web platforms built for speed, security, and measurable conversion.')

@section('content')
<section class="bg-white py-14 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-3xl mx-auto text-center space-y-6">
        <span data-reveal="hero" class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest block">About Info IGA</span>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#0F172A]">
            Our Story in Numbers
        </h1>
        <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg leading-relaxed">
            We build high-performance interactive web systems. Instead of vague agency slogans, we prove capability through load speeds, clean architecture, and measurable conversion gains.
        </p>

        <div data-reveal="hero" class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200">
            <div class="clean-card rounded-2xl p-4">
                <div class="font-mono text-2xl sm:text-3xl font-bold text-[#0F172A]">Sub-400ms</div>
                <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">Target Response</div>
            </div>
            <div class="clean-card rounded-2xl p-4">
                <div class="font-mono text-2xl sm:text-3xl font-bold text-[#2563EB]">100%</div>
                <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">Code Ownership</div>
            </div>
            <div class="clean-card rounded-2xl p-4">
                <div class="font-mono text-2xl sm:text-3xl font-bold text-emerald-600">Full-Stack</div>
                <div class="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">Laravel + Modern JS</div>
            </div>
        </div>
    </div>
</section>

<section class="bg-[#F8FAFC] py-16 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-3xl mx-auto space-y-10">
        <div class="text-center space-y-2">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl text-[#0F172A]">Our Progress Over Time</h2>
        </div>

        <div class="space-y-6">
            <div class="clean-card rounded-2xl p-6 space-y-2 border-l-4 border-l-[#2563EB]">
                <span class="font-mono text-[11px] text-[#2563EB] font-semibold tracking-widest uppercase">2024</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Launch &amp; Core Foundation</h3>
                <p class="text-[#475569] text-sm leading-relaxed">Founded with a focused mission: replace slow, bloated websites with clean Laravel architectures and reliable production environments.</p>
            </div>

            <div class="clean-card rounded-2xl p-6 space-y-2 border-l-4 border-l-[#2563EB]">
                <span class="font-mono text-[11px] text-[#2563EB] font-semibold tracking-widest uppercase">2025</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Speed &amp; Scaling Boost</h3>
                <p class="text-[#475569] text-sm leading-relaxed">Introduced multi-layer caching, optimized database indexing, and hardened RBAC security pipelines for growing SaaS and commerce clients.</p>
            </div>

            <div class="clean-card rounded-2xl p-6 space-y-2 border-l-4 border-l-[#0F172A]">
                <span class="font-mono text-[11px] text-[#2563EB] font-semibold tracking-widest uppercase">2026</span>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Conversion-Focused Product Systems</h3>
                <p class="text-[#475569] text-sm leading-relaxed">Unified bright, accessible UI design, interactive multi-niche demos, and back-office operator dashboards into fast, maintainable builds.</p>
            </div>
        </div>
    </div>
</section>

<section class="bg-white py-16 md:py-20 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
        <div class="text-center space-y-3">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl text-[#0F172A]">Production Tech Stack Matrix</h2>
            <p class="text-[#475569] max-w-xl mx-auto text-sm">The verified tools and frameworks powering every Info IGA build.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="clean-card rounded-2xl p-6 space-y-5">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Design &amp; Front-End</h3>
                <div class="space-y-3 text-sm font-mono">
                    <div class="flex justify-between items-center border-b border-slate-100 pb-2.5"><span class="text-slate-700">Tailwind CSS</span><span class="text-xs text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded">Active v4</span></div>
                    <div class="flex justify-between items-center border-b border-slate-100 pb-2.5"><span class="text-slate-700">React / Next.js</span><span class="text-xs text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded">SSR Ready</span></div>
                    <div class="flex justify-between items-center"><span class="text-slate-700">Vite Compiler</span><span class="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Bundled</span></div>
                </div>
            </div>

            <div class="clean-card rounded-2xl p-6 space-y-5">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Back-End Core</h3>
                <div class="space-y-3 text-sm font-mono">
                    <div class="flex justify-between items-center border-b border-slate-100 pb-2.5"><span class="text-slate-700">PHP Core</span><span class="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">v8.2+</span></div>
                    <div class="flex justify-between items-center border-b border-slate-100 pb-2.5"><span class="text-slate-700">Laravel Framework</span><span class="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">v10.x</span></div>
                    <div class="flex justify-between items-center"><span class="text-slate-700">RBAC Auth &amp; API</span><span class="text-xs text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded">Hardened</span></div>
                </div>
            </div>

            <div class="clean-card rounded-2xl p-6 space-y-5">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Data &amp; Hosting</h3>
                <div class="space-y-3 text-sm font-mono">
                    <div class="flex justify-between items-center border-b border-slate-100 pb-2.5"><span class="text-slate-700">MySQL 8.0</span><span class="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Indexed</span></div>
                    <div class="flex justify-between items-center border-b border-slate-100 pb-2.5"><span class="text-slate-700">Cloud &amp; Shared</span><span class="text-xs text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded">Zero-Downtime</span></div>
                    <div class="flex justify-between items-center"><span class="text-slate-700">TLS &amp; Caching</span><span class="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Optimized</span></div>
                </div>
            </div>
        </div>
    </div>
</section>
@endsection
