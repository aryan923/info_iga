@extends('layouts.app')

@section('title', 'Web Solutions & Pricing')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-24 pb-24">

    <!-- Header -->
    <section class="pt-8 text-center max-w-3xl mx-auto space-y-5">
        <div data-reveal="hero" class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.09] font-mono text-[11px] text-neon-cyan tracking-wider uppercase">
            <span>Solutions // Architecture &amp; Pricing</span>
        </div>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-gradient-hero">
            How Your Website Works
        </h1>
        <p data-reveal="hero" class="text-[#A1A8B8] text-base sm:text-lg leading-relaxed">
            Inspect any node below to see how we connect frosted visual design, Laravel server logic, and fast MySQL storage—then pick the build tier that matches your roadmap.
        </p>
    </section>

    <!-- Interactive Architecture Diagram + Sticky Inspector -->
    <section class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div data-reveal="up" class="lg:col-span-2 glass-panel rounded-3xl p-6 md:p-8 space-y-8">
            <div class="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Interactive System Topology</h2>
                <span class="font-mono text-[10px] text-slate-400 uppercase tracking-widest">Click Node to Inspect</span>
            </div>

            <div class="relative flex flex-col md:flex-row items-center justify-around gap-6 min-h-[300px] border border-white/[0.06] bg-[#000000]/70 rounded-2xl p-6 md:p-8 overflow-hidden">
                <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_70%)] pointer-events-none"></div>

                <!-- Animated Connectors -->
                <svg class="absolute inset-0 w-full h-full hidden md:block pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 110 145 Q 240 100 350 145 T 580 145" fill="none" class="stroke-white/10 stroke-[2]" />
                    <path d="M 110 145 Q 240 100 350 145 T 580 145" fill="none" class="stroke-neon-cyan/70 stroke-[2] animate-cyber-flow" />
                </svg>

                <!-- Node 1 -->
                <div class="eco-node relative z-10 w-40 h-40 rounded-2xl bg-[#0D0D10]/90 border border-neon-cyan shadow-neon-cyan flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all duration-300 hover:-translate-y-1"
                     data-name="Front-End Design"
                     data-desc="What your customers see. A glassmorphic visual interface styled with Tailwind v4 and compiled with Vite, using GSAP + Lenis motion to hold attention.">
                    <div class="w-10 h-10 rounded-xl bg-neon-indigo/15 border border-neon-indigo/30 flex items-center justify-center text-neon-indigo mb-3">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <span class="font-mono text-[10px] text-neon-indigo tracking-widest uppercase">01 // UI LAYER</span>
                    <span class="font-[family-name:var(--font-display)] font-semibold text-xs text-white mt-1">Visual Interface</span>
                    <span class="font-mono text-[10px] text-slate-500 mt-0.5">Tailwind + Vite</span>
                </div>

                <!-- Node 2 -->
                <div class="eco-node relative z-10 w-40 h-40 rounded-2xl bg-[#0D0D10]/90 border border-slate-800 flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all duration-300 hover:-translate-y-1"
                     data-name="Back-End Controller"
                     data-desc="The engine behind your site. Powered by Laravel 10, handling clean routing, authentication, checkout flows, and instant enquiry notifications.">
                    <div class="w-10 h-10 rounded-xl bg-neon-cyan/15 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan mb-3">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                    </div>
                    <span class="font-mono text-[10px] text-neon-cyan tracking-widest uppercase">02 // ENGINE</span>
                    <span class="font-[family-name:var(--font-display)] font-semibold text-xs text-white mt-1">Server Core</span>
                    <span class="font-mono text-[10px] text-slate-500 mt-0.5">Laravel 10 + PHP</span>
                </div>

                <!-- Node 3 -->
                <div class="eco-node relative z-10 w-40 h-40 rounded-2xl bg-[#0D0D10]/90 border border-slate-800 flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all duration-300 hover:-translate-y-1"
                     data-name="Secure Database"
                     data-desc="Indexed MySQL 8 storage and route/config caching that protects leads, orders, and blog data while keeping responses under 400ms.">
                    <div class="w-10 h-10 rounded-xl bg-neon-amber/15 border border-neon-amber/30 flex items-center justify-center text-neon-amber mb-3">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                        </svg>
                    </div>
                    <span class="font-mono text-[10px] text-neon-amber tracking-widest uppercase">03 // STORAGE</span>
                    <span class="font-[family-name:var(--font-display)] font-semibold text-xs text-white mt-1">Data Layer</span>
                    <span class="font-mono text-[10px] text-slate-500 mt-0.5">MySQL 8.0</span>
                </div>
            </div>
        </div>

        <!-- Sticky Detail Panel -->
        <div class="glass-panel glass-glow-cyan rounded-3xl p-6 lg:p-8 space-y-6 lg:sticky lg:top-24">
            <div class="border-b border-white/[0.07] pb-4">
                <span class="font-mono text-[10px] text-neon-cyan uppercase tracking-widest">// SYSTEM INSPECTOR</span>
                <h3 id="eco-details-title" class="font-[family-name:var(--font-display)] font-bold text-2xl text-white mt-1">Front-End Design</h3>
            </div>

            <p id="eco-details-desc" class="text-[#A1A8B8] text-sm leading-relaxed">
                What your customers see. A glassmorphic visual interface styled with Tailwind v4 and compiled with Vite, using GSAP + Lenis motion to hold attention.
            </p>

            <div class="space-y-3.5 pt-4 border-t border-white/[0.07] font-mono text-xs">
                <div class="flex justify-between items-center">
                    <span class="text-slate-500">CONNECTION HEALTH</span>
                    <span class="text-emerald-400 font-semibold">// OPTIMAL</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-slate-500">ENCRYPTION</span>
                    <span class="text-white">TLS / HTTPS SECURED</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-slate-500">SPEED GAIN</span>
                    <span class="text-neon-cyan font-semibold">-64.2% Load Time</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Resend-Inspired Pricing Section -->
    <section id="pricing" class="space-y-12 pt-16 border-t border-white/[0.07]">
        <div data-reveal="up" class="text-center max-w-3xl mx-auto space-y-5">
            <span class="font-mono text-[11px] text-neon-indigo uppercase tracking-widest block">// TRANSPARENT PRICING</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                Start fast and scale cleanly.
            </h2>
            <p class="text-[#A1A8B8] text-base">
                Predictable flat-rate engineering builds—or switch to managed monthly growth &amp; maintenance retainers.
            </p>

            <!-- Resend-style Segmented Pill Toggle -->
            <div class="inline-flex items-center p-1 rounded-full bg-white/[0.03] border border-white/[0.09]">
                <button type="button" data-pricing-mode="build" class="px-5 py-2 rounded-full text-xs font-medium bg-white/10 text-white shadow-sm transition-all">
                    One-Time Build
                </button>
                <button type="button" data-pricing-mode="retainer" class="px-5 py-2 rounded-full text-xs font-medium text-slate-400 hover:text-white transition-all">
                    Managed Care Retainer
                </button>
            </div>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <!-- Tier 1: Infographic Site -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 flex flex-col justify-between">
                <div class="space-y-6">
                    <div class="text-center space-y-2">
                        <span class="font-mono text-[11px] text-slate-400 uppercase tracking-widest">Starter Studio</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">Infographic Site</h3>
                    </div>

                    <div class="text-center py-5 border-y border-white/[0.07]"
                         data-price-build="$2,499" data-unit-build="one-time build"
                         data-price-retainer="$299" data-unit-retainer="/ month managed">
                        <div data-price-amount class="font-[family-name:var(--font-display)] font-bold text-4xl text-white">$2,499</div>
                        <div data-price-unit class="font-mono text-[11px] text-slate-500 mt-1">one-time build</div>
                    </div>

                    <p class="text-xs text-[#A1A8B8] text-center leading-relaxed">
                        Interactive visual website crafted to explain complex products, services, and ROI clearly.
                    </p>

                    <ul class="space-y-3 text-xs text-slate-300 pt-2">
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Up to 10 Interactive Pages</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Custom SVG Infographics &amp; GSAP Motion</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Tailwind v4 &amp; Laravel 10 Backend</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Mobile Responsive &amp; Technical SEO</span></li>
                    </ul>
                </div>

                <a href="/contact?package=infographic" class="mt-8 glass-pill block w-full py-3 rounded-xl text-center text-xs font-mono font-semibold text-white uppercase tracking-wider">
                    Order Visual Site &rarr;
                </a>
            </div>

            <!-- Tier 2: WooCommerce / Storefront (Featured) -->
            <div data-reveal-item class="glass-panel glass-glow-cyan glass-spotlight rounded-3xl p-7 flex flex-col justify-between relative">
                <div class="space-y-6">
                    <div class="text-center space-y-2">
                        <span class="inline-block px-2.5 py-0.5 rounded-full bg-neon-cyan/15 border border-neon-cyan/30 font-mono text-[10px] text-neon-cyan uppercase tracking-widest">Most Popular</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">Commerce Storefront</h3>
                    </div>

                    <div class="text-center py-5 border-y border-white/[0.07]"
                         data-price-build="$4,999" data-unit-build="one-time build"
                         data-price-retainer="$599" data-unit-retainer="/ month managed">
                        <div data-price-amount class="font-[family-name:var(--font-display)] font-bold text-4xl text-white">$4,999</div>
                        <div data-price-unit class="font-mono text-[11px] text-slate-500 mt-1">one-time build</div>
                    </div>

                    <p class="text-xs text-[#A1A8B8] text-center leading-relaxed">
                        Conversion-tuned e-commerce storefront with fast checkout flows, secure payments, and catalog management.
                    </p>

                    <ul class="space-y-3 text-xs text-slate-300 pt-2">
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Complete Storefront &amp; Catalog Setup</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Stripe / Razorpay / PayPal Gateways</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Optimized One-Page Checkout Funnel</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Sub-400ms Speed &amp; Cache Tuning</span></li>
                    </ul>
                </div>

                <a href="/contact?package=ecommerce" class="mt-8 block w-full py-3 rounded-xl bg-neon-cyan hover:bg-cyan-400 text-[#000000] text-center text-xs font-mono font-bold uppercase tracking-wider shadow-neon-cyan transition-all">
                    Launch Commerce Build &rarr;
                </a>
            </div>

            <!-- Tier 3: Custom Web App -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 flex flex-col justify-between">
                <div class="space-y-6">
                    <div class="text-center space-y-2">
                        <span class="font-mono text-[11px] text-neon-amber uppercase tracking-widest">Scale &amp; Enterprise</span>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">Custom Web App</h3>
                    </div>

                    <div class="text-center py-5 border-y border-white/[0.07]"
                         data-price-build="$9,999" data-unit-build="starting scope"
                         data-price-retainer="$1,250" data-unit-retainer="/ month dedicated">
                        <div data-price-amount class="font-[family-name:var(--font-display)] font-bold text-4xl text-white">$9,999</div>
                        <div data-price-unit class="font-mono text-[11px] text-slate-500 mt-1">starting scope</div>
                    </div>

                    <p class="text-xs text-[#A1A8B8] text-center leading-relaxed">
                        Bespoke SaaS dashboards, multi-role portals, API integrations, and scalable cloud database architecture.
                    </p>

                    <ul class="space-y-3 text-xs text-slate-300 pt-2">
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>React / Vue or Blade + Vite Front-End</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Laravel / Node.js REST API Server</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>RBAC Security &amp; Custom Admin CRM</span></li>
                        <li class="flex items-center gap-2.5"><span class="text-emerald-400">&#10003;</span><span>Cloud / Managed Hosting &amp; Backups</span></li>
                    </ul>
                </div>

                <a href="/contact?package=custom" class="mt-8 glass-pill block w-full py-3 rounded-xl text-center text-xs font-mono font-semibold text-white uppercase tracking-wider">
                    Scope Custom App &rarr;
                </a>
            </div>
        </div>
    </section>

</div>
@endsection
