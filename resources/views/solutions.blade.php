@extends('layouts.app')

@section('title', 'Web Solutions & Pricing')
@section('meta_description', 'Transparent flat-rate web engineering packages, interactive system architecture, e-commerce storefronts, and custom Laravel web applications.')

@section('content')
<section class="bg-white py-14 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-3xl mx-auto text-center space-y-5">
        <span data-reveal="hero" class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest block">Architecture &amp; Packages</span>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#0F172A]">
            How Your Website Works
        </h1>
        <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg leading-relaxed">
            Inspect any node below to see how we connect clean visual design, Laravel server logic, and fast MySQL storage—then pick the build tier that matches your roadmap.
        </p>
    </div>
</section>

<section class="bg-[#F8FAFC] py-16 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div data-reveal="up" class="lg:col-span-2 clean-card rounded-3xl p-6 md:p-8 space-y-8">
            <div class="flex items-center justify-between border-b border-slate-200 pb-4">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Interactive System Topology</h2>
                <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest">Click Node to Inspect</span>
            </div>

            <div class="relative flex flex-col md:flex-row items-center justify-around gap-6 min-h-[280px] border border-slate-200 bg-[#F8FAFC] rounded-2xl p-6 md:p-8 overflow-hidden">
                <!-- Node 1 -->
                <div class="eco-node relative z-10 w-full sm:w-44 h-36 sm:h-40 rounded-2xl bg-white border-2 border-[#2563EB] shadow-sm flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all hover:-translate-y-1"
                     data-name="Front-End Design"
                     data-desc="What your customers see. A clean, responsive visual interface styled with Tailwind v4 and compiled with Vite for instant first paint.">
                    <div class="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center text-[#2563EB] mb-3">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <span class="font-mono text-[10px] text-[#2563EB] font-semibold tracking-widest uppercase">Frontend</span>
                    <span class="font-[family-name:var(--font-display)] font-semibold text-xs text-[#0F172A] mt-1">Visual Interface</span>
                    <span class="font-mono text-[10px] text-slate-500 mt-0.5">Tailwind + Vite</span>
                </div>

                <!-- Node 2 -->
                <div class="eco-node relative z-10 w-full sm:w-44 h-36 sm:h-40 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all hover:-translate-y-1"
                     data-name="Back-End Controller"
                     data-desc="The engine behind your site. Powered by Laravel 10, handling clean routing, authentication, checkout flows, and instant enquiry notifications.">
                    <div class="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center text-[#2563EB] mb-3">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                    </div>
                    <span class="font-mono text-[10px] text-[#2563EB] font-semibold tracking-widest uppercase">Backend</span>
                    <span class="font-[family-name:var(--font-display)] font-semibold text-xs text-[#0F172A] mt-1">Server Core</span>
                    <span class="font-mono text-[10px] text-slate-500 mt-0.5">Laravel 10 + PHP</span>
                </div>

                <!-- Node 3 -->
                <div class="eco-node relative z-10 w-full sm:w-44 h-36 sm:h-40 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all hover:-translate-y-1"
                     data-name="Secure Database"
                     data-desc="Indexed MySQL 8 storage and route/config caching that protects leads, orders, and blog data while keeping responses under 400ms.">
                    <div class="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center text-[#2563EB] mb-3">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
                    </div>
                    <span class="font-mono text-[10px] text-[#2563EB] font-semibold tracking-widest uppercase">Database</span>
                    <span class="font-[family-name:var(--font-display)] font-semibold text-xs text-[#0F172A] mt-1">Data Layer</span>
                    <span class="font-mono text-[10px] text-slate-500 mt-0.5">MySQL 8.0</span>
                </div>
            </div>
        </div>

        <!-- Detail Panel -->
        <div class="clean-card rounded-3xl p-6 lg:p-8 space-y-6 lg:sticky lg:top-24">
            <div class="border-b border-slate-200 pb-4">
                <h3 id="eco-details-title" class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">Front-End Design</h3>
            </div>
            <p id="eco-details-desc" class="text-[#475569] text-sm leading-relaxed">
                What your customers see. A clean, responsive visual interface styled with Tailwind v4 and compiled with Vite for instant first paint.
            </p>
            <div class="space-y-3 pt-4 border-t border-slate-200 font-mono text-xs">
                <div class="flex justify-between items-center">
                    <span class="text-slate-500">TRANSPORT</span>
                    <span class="text-[#0F172A] font-semibold">TLS 1.3 / HTTPS</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-slate-500">RENDER TARGET</span>
                    <span class="text-[#2563EB] font-semibold">Sub-400ms FCP</span>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Pricing Section -->
<section id="pricing" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="text-center max-w-3xl mx-auto space-y-5">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Start fast and scale cleanly.
            </h2>
            <p class="text-[#475569] text-base">
                Predictable flat-rate engineering builds—or switch to managed monthly growth &amp; maintenance retainers.
            </p>

            <div class="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200">
                <button type="button" data-pricing-mode="build" class="px-5 py-2 rounded-full text-xs font-semibold bg-[#2563EB] text-white shadow-sm transition-all cursor-pointer">
                    One-Time Build
                </button>
                <button type="button" data-pricing-mode="retainer" class="px-5 py-2 rounded-full text-xs font-semibold text-slate-600 hover:text-[#0F172A] transition-all cursor-pointer">
                    Managed Care Retainer
                </button>
            </div>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <!-- Tier 1 -->
            <div data-reveal-item class="clean-card glass-spotlight rounded-3xl p-7 flex flex-col justify-between">
                <div class="space-y-6">
                    <div class="text-center space-y-2">
                        <span class="font-mono text-[11px] text-slate-500 uppercase tracking-widest">Starter Studio</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">Marketing Site</h3>
                    </div>

                    <div class="text-center py-5 border-y border-slate-200"
                         data-price-build="$2,499" data-unit-build="one-time build"
                         data-price-retainer="$299" data-unit-retainer="/ month managed">
                        <div data-price-amount class="font-[family-name:var(--font-display)] font-bold text-4xl text-[#0F172A]">$2,499</div>
                        <div data-price-unit class="font-mono text-[11px] text-slate-500 mt-1">one-time build</div>
                    </div>

                    <p class="text-xs text-[#475569] text-center leading-relaxed">
                        Interactive website crafted to explain complex products, services, and ROI clearly.
                    </p>

                    <ul class="space-y-3 text-xs text-slate-700 pt-2">
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Up to 10 Responsive Pages</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Interactive Product Showcases</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Tailwind v4 &amp; Laravel 10 Backend</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Mobile Responsive &amp; Technical SEO</span></li>
                    </ul>
                </div>

                <a href="/contact?package=infographic" class="mt-8 block w-full py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-center text-xs font-mono font-semibold text-[#0F172A] uppercase tracking-wider">
                    Order Marketing Site &rarr;
                </a>
            </div>

            <!-- Tier 2 -->
            <div data-reveal-item class="clean-card border-2 border-[#2563EB] glass-spotlight rounded-3xl p-7 flex flex-col justify-between relative shadow-lg shadow-blue-600/10">
                <div class="space-y-6">
                    <div class="text-center space-y-2">
                        <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-blue-200 font-mono text-[10px] font-semibold text-[#2563EB] uppercase tracking-widest">Most Popular</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">Commerce Storefront</h3>
                    </div>

                    <div class="text-center py-5 border-y border-slate-200"
                         data-price-build="$4,999" data-unit-build="one-time build"
                         data-price-retainer="$599" data-unit-retainer="/ month managed">
                        <div data-price-amount class="font-[family-name:var(--font-display)] font-bold text-4xl text-[#0F172A]">$4,999</div>
                        <div data-price-unit class="font-mono text-[11px] text-slate-500 mt-1">one-time build</div>
                    </div>

                    <p class="text-xs text-[#475569] text-center leading-relaxed">
                        Conversion-tuned e-commerce storefront with fast checkout flows, secure payments, and catalog management.
                    </p>

                    <ul class="space-y-3 text-xs text-slate-700 pt-2">
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Complete Storefront &amp; Catalog Setup</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Stripe / Razorpay / PayPal Gateways</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Optimized One-Page Checkout Funnel</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Sub-400ms Speed &amp; Cache Tuning</span></li>
                    </ul>
                </div>

                <a href="/contact?package=ecommerce" class="mt-8 block w-full py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-center text-xs font-mono font-bold uppercase tracking-wider transition-all">
                    Launch Commerce Build &rarr;
                </a>
            </div>

            <!-- Tier 3 -->
            <div data-reveal-item class="clean-card glass-spotlight rounded-3xl p-7 flex flex-col justify-between">
                <div class="space-y-6">
                    <div class="text-center space-y-2">
                        <span class="font-mono text-[11px] text-[#2563EB] font-semibold uppercase tracking-widest">Scale &amp; Enterprise</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">Custom Web App</h3>
                    </div>

                    <div class="text-center py-5 border-y border-slate-200"
                         data-price-build="$9,999" data-unit-build="starting scope"
                         data-price-retainer="$1,250" data-unit-retainer="/ month dedicated">
                        <div data-price-amount class="font-[family-name:var(--font-display)] font-bold text-4xl text-[#0F172A]">$9,999</div>
                        <div data-price-unit class="font-mono text-[11px] text-slate-500 mt-1">starting scope</div>
                    </div>

                    <p class="text-xs text-[#475569] text-center leading-relaxed">
                        Bespoke SaaS dashboards, multi-role portals, API integrations, and scalable cloud database architecture.
                    </p>

                    <ul class="space-y-3 text-xs text-slate-700 pt-2">
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>React / Next.js or Blade + Vite Front-End</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Laravel / Node.js REST API Server</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>RBAC Security &amp; Custom Admin CRM</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Cloud / Managed Hosting &amp; Backups</span></li>
                    </ul>
                </div>

                <a href="/contact?package=custom" class="mt-8 block w-full py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-center text-xs font-mono font-semibold text-[#0F172A] uppercase tracking-wider">
                    Scope Custom App &rarr;
                </a>
            </div>
        </div>
    </div>
</section>
@endsection
