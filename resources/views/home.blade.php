@extends('layouts.app')

@section('title', 'Fast, Interactive Web Engineering')
@section('meta_description', 'Custom websites, interactive SaaS & e-commerce interfaces, Laravel back-office admin dashboards, and full-stack web applications built for speed and conversion.')

@push('schema')
@php
    $faqSchema = [
        '@context' => 'https://schema.org',
        '@type' => 'FAQPage',
        'mainEntity' => [
            [
                '@type' => 'Question',
                'name' => 'How long does a typical project take?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'Marketing and interactive showcase sites typically launch in 2 to 4 weeks. Custom e-commerce storefronts and web applications take 4 to 8 weeks depending on integrations.',
                ],
            ],
            [
                '@type' => 'Question',
                'name' => 'Do we own 100% of the code and hosting?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'Yes. You receive full ownership of the Git repository, database schema, and deployment pipeline with zero vendor lock-in.',
                ],
            ],
            [
                '@type' => 'Question',
                'name' => 'Can you migrate or speed up our existing website?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'Yes. We regularly audit slow sites, eliminate render-blocking scripts, add query caching, and rebuild front-ends for sub-second loads while preserving SEO rankings.',
                ],
            ],
            [
                '@type' => 'Question',
                'name' => 'What ongoing support is included after launch?',
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => 'Every launch includes a 30-day stabilization warranty, plus optional monthly care retainers for feature iterations, security patches, and performance monitoring.',
                ],
            ],
        ],
    ];
@endphp
<script type="application/ld+json">{!! json_encode($faqSchema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
@endpush

@section('content')

<!-- 1. CENTERED HERO SECTION -->
<section id="hero-section" class="bg-white pt-14 pb-16 md:pt-24 md:pb-20 px-4 md:px-8">
    <div class="max-w-4xl mx-auto text-center space-y-6">
        <div data-reveal="hero" class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-mono text-[11px] font-semibold tracking-wide uppercase">
            <span>Full-Stack Web &amp; Product Engineering</span>
        </div>

        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-[-0.03em] text-[#0F172A]">
            Websites and web apps built to explain, scale, and convert.
        </h1>

        <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            We design and engineer fast websites, custom SaaS dashboards, and conversion-focused e-commerce platforms for high-growth teams.
        </p>

        <div data-reveal="hero" class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 max-w-xs sm:max-w-none mx-auto">
            <a href="/contact" class="px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm shadow-blue-600/20 transition-all text-center">
                Start a Project &rarr;
            </a>
            <a href="#work" class="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0F172A] text-sm font-semibold transition-all text-center">
                Explore Case Studies
            </a>
        </div>

        <!-- Clean Trust & Delivery Strip -->
        <div data-reveal="hero" class="pt-8 mt-6 border-t border-slate-200 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-mono text-slate-500">
            <span class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>Sub-400ms Load Targets</span>
            <span class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>100% Code Ownership</span>
            <span class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>Laravel &bull; Modern JS &bull; Cloud</span>
            <span class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>24h Scope Response</span>
        </div>
    </div>
</section>

<!-- 2. SECTION 2: FAST-PACED MULTI-NICHE UI/UX SHOWREEL -->
<section id="showreel" class="bg-[#F8FAFC] border-y border-slate-200 py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Interactive Product Showreel</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-[#0F172A]">
                Tailored Web &amp; Mobile Interfaces Across Industries
            </h2>
            <p class="text-[#475569] text-sm sm:text-base leading-relaxed">
                Preview our live UI/UX systems—from patient portals and food ordering apps to SaaS analytics and B2B operations.
            </p>
        </div>

        <!-- Niche Controls + Play/Pause -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
            <div class="flex flex-wrap items-center justify-center gap-2">
                <button type="button" data-reel-pill="medical" data-active="true" class="showreel-pill px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-mono font-medium text-slate-600 cursor-pointer transition-all">Medical</button>
                <button type="button" data-reel-pill="food" data-active="false" class="showreel-pill px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-mono font-medium text-slate-600 cursor-pointer transition-all">Food &amp; Delivery</button>
                <button type="button" data-reel-pill="wellness" data-active="false" class="showreel-pill px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-mono font-medium text-slate-600 cursor-pointer transition-all">Wellness</button>
                <button type="button" data-reel-pill="tech" data-active="false" class="showreel-pill px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-mono font-medium text-slate-600 cursor-pointer transition-all">Tech / SaaS</button>
                <button type="button" data-reel-pill="b2b" data-active="false" class="showreel-pill px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-mono font-medium text-slate-600 cursor-pointer transition-all">B2B Ops</button>
            </div>
            <button type="button" id="showreel-toggle" class="px-3.5 py-1.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-xs font-mono text-[#0F172A] cursor-pointer">
                <span id="showreel-toggle-label">Pause Reel</span>
            </button>
        </div>

        <!-- Showreel Stage (Desktop + Mobile Device Showcase) -->
        <div class="max-w-5xl mx-auto rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 overflow-hidden">
            <!-- Top Progress Bar -->
            <div class="h-1 w-full bg-slate-100">
                <div id="showreel-progress" class="h-full bg-[#2563EB] w-0"></div>
            </div>

            <!-- Slide 1: Medical -->
            <div data-reel-slide="medical" class="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div class="lg:col-span-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                    <div class="flex items-center justify-between border-b border-slate-200 pb-3">
                        <div class="flex items-center gap-2">
                            <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                            <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                            <span class="font-mono text-[11px] text-slate-500 ml-2">caresync-clinic.app / portal</span>
                        </div>
                        <span class="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-[10px] font-semibold">MEDICAL PORTAL</span>
                    </div>
                    <div class="grid grid-cols-3 gap-3">
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">TODAY'S VISITS</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">48</div>
                            <div class="text-[11px] text-[#2563EB] mt-0.5">6 Specialists Active</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">AVG WAIT TIME</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">6 min</div>
                            <div class="text-[11px] text-emerald-600 mt-0.5">-42% Check-in</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">LAB REPORTS</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">Synced</div>
                            <div class="text-[11px] text-slate-500 mt-0.5">Encrypted PDF</div>
                        </div>
                    </div>
                    <div class="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between">
                        <div>
                            <div class="text-xs font-bold text-[#0F172A]">Dr. Sarah Lin &middot; Cardiology</div>
                            <div class="text-[11px] text-slate-500">Next available slot: Today, 2:30 PM</div>
                        </div>
                        <span class="px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold">Book Visit</span>
                    </div>
                </div>
                <div class="lg:col-span-4 rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] text-white p-5 space-y-4">
                    <div class="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>MOBILE PATIENT APP</span>
                        <span class="text-[#60A5FA]">99.9% HIPAA Ready</span>
                    </div>
                    <div class="rounded-xl bg-white/10 p-3.5 space-y-1">
                        <div class="text-xs font-semibold">Upcoming Appointment</div>
                        <div class="text-[11px] text-slate-300">Tomorrow &middot; 10:00 AM &middot; Video Consult</div>
                    </div>
                    <div class="grid grid-cols-2 gap-2 text-center text-[11px]">
                        <div class="rounded-lg bg-white/5 p-2.5">Prescriptions</div>
                        <div class="rounded-lg bg-[#2563EB] p-2.5 font-semibold">Join Call</div>
                    </div>
                </div>
            </div>

            <!-- Slide 2: Food & Delivery -->
            <div data-reel-slide="food" class="hidden p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div class="lg:col-span-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                    <div class="flex items-center justify-between border-b border-slate-200 pb-3">
                        <span class="font-mono text-[11px] text-slate-500">bistroflow.menu / live-orders</span>
                        <span class="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-[10px] font-semibold">FOOD &amp; DELIVERY</span>
                    </div>
                    <div class="grid grid-cols-3 gap-3">
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">ACTIVE ORDERS</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">124</div>
                            <div class="text-[11px] text-[#2563EB] mt-0.5">Live Kitchen Sync</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">AVG PREP</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">14 min</div>
                            <div class="text-[11px] text-emerald-600 mt-0.5">On Schedule</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">CHECKOUT</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">1-Tap</div>
                            <div class="text-[11px] text-slate-500 mt-0.5">UPI / Cards</div>
                        </div>
                    </div>
                    <div class="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between">
                        <div>
                            <div class="text-xs font-bold text-[#0F172A]">Artisan Truffle Bowl &middot; 2x</div>
                            <div class="text-[11px] text-slate-500">Dispatching in 4 mins &middot; Rider Assigned</div>
                        </div>
                        <span class="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-semibold">Track Order</span>
                    </div>
                </div>
                <div class="lg:col-span-4 rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] text-white p-5 space-y-4">
                    <div class="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>MOBILE ORDERING</span>
                        <span class="text-[#60A5FA]">4.9★ UX</span>
                    </div>
                    <div class="rounded-xl bg-white/10 p-3.5 space-y-1">
                        <div class="text-xs font-semibold">ETA: 18 Minutes</div>
                        <div class="text-[11px] text-slate-300">Order #4829 &middot; Out for Delivery</div>
                    </div>
                    <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <div class="h-full w-4/5 bg-[#2563EB] rounded-full"></div>
                    </div>
                </div>
            </div>

            <!-- Slide 3: Wellness -->
            <div data-reel-slide="wellness" class="hidden p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div class="lg:col-span-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                    <div class="flex items-center justify-between border-b border-slate-200 pb-3">
                        <span class="font-mono text-[11px] text-slate-500">aurawellness.co / studio</span>
                        <span class="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-[10px] font-semibold">WELLNESS &amp; FITNESS</span>
                    </div>
                    <div class="grid grid-cols-3 gap-3">
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">MEMBERSHIPS</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">1,840</div>
                            <div class="text-[11px] text-[#2563EB] mt-0.5">Auto-Renewal</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">CLASS FILL</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">94%</div>
                            <div class="text-[11px] text-emerald-600 mt-0.5">+28% Retention</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">BOOKINGS</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">Instant</div>
                            <div class="text-[11px] text-slate-500 mt-0.5">Calendar Sync</div>
                        </div>
                    </div>
                    <div class="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between">
                        <div>
                            <div class="text-xs font-bold text-[#0F172A]">Morning Mobility &amp; Breathwork</div>
                            <div class="text-[11px] text-slate-500">07:30 AM &middot; 3 Spots Remaining</div>
                        </div>
                        <span class="px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold">Reserve Spot</span>
                    </div>
                </div>
                <div class="lg:col-span-4 rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] text-white p-5 space-y-4">
                    <div class="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>MEMBER PASS</span>
                        <span class="text-[#60A5FA]">14-Day Streak</span>
                    </div>
                    <div class="rounded-xl bg-white/10 p-3.5 space-y-1">
                        <div class="text-xs font-semibold">Weekly Goal: 4 / 5 Sessions</div>
                        <div class="text-[11px] text-slate-300">QR Check-in Ready at Studio</div>
                    </div>
                    <div class="rounded-lg bg-[#2563EB] p-2.5 text-center text-xs font-semibold">Check In Now</div>
                </div>
            </div>

            <!-- Slide 4: Tech / SaaS -->
            <div data-reel-slide="tech" class="hidden p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div class="lg:col-span-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                    <div class="flex items-center justify-between border-b border-slate-200 pb-3">
                        <span class="font-mono text-[11px] text-slate-500">metricpulse.io / telemetry</span>
                        <span class="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-[10px] font-semibold">TECH / SAAS</span>
                    </div>
                    <div class="grid grid-cols-3 gap-3">
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">API LATENCY</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">38ms</div>
                            <div class="text-[11px] text-emerald-600 mt-0.5">p99 Edge</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">ACTIVE TENANTS</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">3,420</div>
                            <div class="text-[11px] text-[#2563EB] mt-0.5">Multi-Region</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">UPTIME</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">99.98%</div>
                            <div class="text-[11px] text-slate-500 mt-0.5">Zero Downtime</div>
                        </div>
                    </div>
                    <div class="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between">
                        <div>
                            <div class="text-xs font-bold text-[#0F172A]">Production Webhook Cluster</div>
                            <div class="text-[11px] text-slate-500">14,200 events/min processed cleanly</div>
                        </div>
                        <span class="px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold">Inspect Logs</span>
                    </div>
                </div>
                <div class="lg:col-span-4 rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] text-white p-5 space-y-4">
                    <div class="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>STATUS MONITOR</span>
                        <span class="text-emerald-400">ALL GREEN</span>
                    </div>
                    <div class="rounded-xl bg-white/10 p-3.5 space-y-1">
                        <div class="text-xs font-semibold">Deploy v4.12 Succeeded</div>
                        <div class="text-[11px] text-slate-300">Playwright E2E: 100% Passed</div>
                    </div>
                    <div class="rounded-lg bg-[#2563EB] p-2.5 text-center text-xs font-semibold">View Metrics</div>
                </div>
            </div>

            <!-- Slide 5: B2B Ops -->
            <div data-reel-slide="b2b" class="hidden p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div class="lg:col-span-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                    <div class="flex items-center justify-between border-b border-slate-200 pb-3">
                        <span class="font-mono text-[11px] text-slate-500">nexusops.b2b / pipeline</span>
                        <span class="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-[10px] font-semibold">B2B ENTERPRISE</span>
                    </div>
                    <div class="grid grid-cols-3 gap-3">
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">QUALIFIED LEADS</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">86</div>
                            <div class="text-[11px] text-[#2563EB] mt-0.5">Auto-Routed</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">APPROVAL SLA</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">2.4 hrs</div>
                            <div class="text-[11px] text-emerald-600 mt-0.5">-64% Manual Ops</div>
                        </div>
                        <div class="rounded-xl bg-white border border-slate-200 p-3.5">
                            <div class="font-mono text-[10px] text-slate-400">RBAC ROLES</div>
                            <div class="text-xl font-bold text-[#0F172A] mt-1">4 Tiers</div>
                            <div class="text-[11px] text-slate-500 mt-0.5">Audit Logged</div>
                        </div>
                    </div>
                    <div class="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between">
                        <div>
                            <div class="text-xs font-bold text-[#0F172A]">Enterprise Quote #Q-1094</div>
                            <div class="text-[11px] text-slate-500">Assigned to Lead Manager &middot; Ready for Sign-off</div>
                        </div>
                        <span class="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-semibold">Approve</span>
                    </div>
                </div>
                <div class="lg:col-span-4 rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] text-white p-5 space-y-4">
                    <div class="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>EXECUTIVE MOBILE</span>
                        <span class="text-[#60A5FA]">RBAC Secured</span>
                    </div>
                    <div class="rounded-xl bg-white/10 p-3.5 space-y-1">
                        <div class="text-xs font-semibold">3 Quotes Pending Review</div>
                        <div class="text-[11px] text-slate-300">1-Tap Sign-off &amp; Client Sync</div>
                    </div>
                    <div class="rounded-lg bg-[#2563EB] p-2.5 text-center text-xs font-semibold">Open Pipeline</div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 3. SPECIALIZED DIGITAL SERVICES (Centered Heading, White Canvas) -->
<section id="services" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Capabilities</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Specialized Digital Services
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                End-to-end engineering, storefront builds, and managed care retainers built for measurable business growth.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Service 1 -->
            <div data-reveal-item class="clean-card glass-spotlight rounded-2xl p-7 flex flex-col justify-between space-y-6">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-blue-100 flex items-center justify-center text-[#2563EB]">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Website Development</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Custom high-speed websites built with Laravel, Tailwind v4, and clean SEO structure that convert visitors into leads.</p>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-slate-100">
                    <a href="/services/website-development" class="text-xs font-mono font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                    <button type="button" onclick="selectService('Website Development')" class="text-xs font-mono text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                </div>
            </div>

            <!-- Service 2 -->
            <div data-reveal-item class="clean-card glass-spotlight rounded-2xl p-7 flex flex-col justify-between space-y-6">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-blue-100 flex items-center justify-center text-[#2563EB]">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">E-Commerce Storefronts</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Conversion-tuned online stores with one-page checkouts, payment gateways, and real-time SKU inventory management.</p>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-slate-100">
                    <a href="/services/ecommerce-development" class="text-xs font-mono font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                    <button type="button" onclick="selectService('E-Commerce Website Development')" class="text-xs font-mono text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                </div>
            </div>

            <!-- Service 3 -->
            <div data-reveal-item class="clean-card glass-spotlight rounded-2xl p-7 flex flex-col justify-between space-y-6">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-blue-100 flex items-center justify-center text-[#2563EB]">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">MVP, AI &amp; Care Plans</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Custom SaaS MVPs, RBAC admin portals, automated backups, security patches, and ongoing performance optimization.</p>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-slate-100">
                    <a href="/services/mvp-ai-development" class="text-xs font-mono font-semibold text-[#2563EB] hover:underline">Learn more &rarr;</a>
                    <button type="button" onclick="selectService('Website Maintenance')" class="text-xs font-mono text-slate-600 hover:text-[#0F172A] cursor-pointer">Request Quote</button>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 4. FEATURED WORK / CASE STUDIES (Centered Heading, Soft Slate Canvas) -->
<section id="work" class="bg-[#F8FAFC] border-y border-slate-200 py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Portfolio</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Featured Work &amp; Measurable Outcomes
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Click any project below to inspect the architecture, performance gains, and deliverables.
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <button type="button" data-orbit-card="0" class="project-card group clean-card rounded-2xl p-4 text-left cursor-pointer space-y-4">
                <div class="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics Dashboard" class="project-card-media w-full h-full object-cover" loading="lazy" />
                    <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">+310% Engagement</span>
                </div>
                <div class="flex items-center justify-between px-1">
                    <div>
                        <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Web &bull; Data Viz &bull; Laravel</div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] mt-0.5">PulseFin Analytics</h3>
                    </div>
                    <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                </div>
            </button>

            <button type="button" data-orbit-card="1" class="project-card group clean-card rounded-2xl p-4 text-left cursor-pointer space-y-4">
                <div class="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img src="/images/projects/project-cloud.jpg" alt="Aether Cloud Console" class="project-card-media w-full h-full object-cover" loading="lazy" />
                    <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">350ms Load Time</span>
                </div>
                <div class="flex items-center justify-between px-1">
                    <div>
                        <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Systems &bull; UI/UX &bull; API</div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] mt-0.5">Aether Cloud Console</h3>
                    </div>
                    <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                </div>
            </button>

            <button type="button" data-orbit-card="2" class="project-card group clean-card rounded-2xl p-4 text-left cursor-pointer space-y-4">
                <div class="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img src="/images/projects/project-commerce.jpg" alt="Veloce Commerce Storefront" class="project-card-media w-full h-full object-cover" loading="lazy" />
                    <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">4.8% Checkout Rate</span>
                </div>
                <div class="flex items-center justify-between px-1">
                    <div>
                        <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">E-Commerce &bull; Checkout &bull; SEO</div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] mt-0.5">Veloce Commerce</h3>
                    </div>
                    <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                </div>
            </button>

            <button type="button" data-orbit-card="3" class="project-card group clean-card rounded-2xl p-4 text-left cursor-pointer space-y-4">
                <div class="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img src="/images/projects/project-ai-ops.jpg" alt="Nexus AI Ops Workflow" class="project-card-media w-full h-full object-cover" loading="lazy" />
                    <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB] shadow-sm">-64% Manual Ops</span>
                </div>
                <div class="flex items-center justify-between px-1">
                    <div>
                        <div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">Automation &bull; Pipeline &bull; Full-Stack</div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] mt-0.5">Nexus AI Ops</h3>
                    </div>
                    <span class="project-card-arrow text-[#2563EB] text-lg font-semibold">&nearr;</span>
                </div>
            </button>
        </div>
    </div>
</section>

<!-- 5. CUSTOM ADMIN SYSTEMS SHOWCASE (Centered Heading, White Canvas) -->
<section id="admin-showcase" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Back-Office Engineering</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Custom Admin Systems Built for Operators
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Beyond public storefronts, we engineer tailored back-office dashboards for live revenue telemetry, SKU inventory control, and customer lifecycle management.
            </p>
        </div>

        <div data-reveal="up" class="rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 overflow-hidden">
            <!-- Window Header & Interactive Module Tabs -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-200 bg-[#F8FAFC]">
                <div class="flex items-center gap-3">
                    <div class="flex items-center gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                    </div>
                    <span class="font-mono text-[11px] text-slate-500 tracking-wider uppercase">Info IGA &middot; Operations Suite</span>
                </div>

                <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" data-admin-tab="overview" data-active="true"
                        class="admin-tab-btn px-3.5 py-1.5 rounded-xl border border-[#2563EB] bg-[#2563EB] text-white font-mono text-[11px] transition-all cursor-pointer">
                        01 &middot; Store Overview
                    </button>
                    <button type="button" data-admin-tab="catalog" data-active="false"
                        class="admin-tab-btn px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-600 hover:text-[#0F172A] font-mono text-[11px] transition-all cursor-pointer">
                        02 &middot; Product Catalog
                    </button>
                    <button type="button" data-admin-tab="customers" data-active="false"
                        class="admin-tab-btn px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-600 hover:text-[#0F172A] font-mono text-[11px] transition-all cursor-pointer">
                        03 &middot; Customer Directory
                    </button>
                </div>
            </div>

            <!-- Scaled Desktop Viewport on Mobile so Whole Dashboard is Visible at Once -->
            <div id="admin-scale-viewport" class="relative w-full overflow-hidden bg-white">
                <div id="admin-scale-canvas" class="w-[820px] md:w-full origin-top-left">

                    <!-- Panel 1: Store Performance Overview -->
                    <div data-admin-panel="overview" class="p-6 sm:p-8 space-y-6">
                        <div class="flex items-center justify-between gap-4">
                            <div>
                                <div class="flex items-center gap-2.5">
                                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#0F172A]">Store Performance Overview</h3>
                                    <span class="shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-[10px] text-emerald-700">&bull; LIVE</span>
                                </div>
                                <p class="text-xs text-slate-500 mt-0.5">Monitor sales, fulfillment pipelines, inventory stock levels, and customer orders.</p>
                            </div>
                            <div class="flex items-center gap-2 font-mono text-[10px] shrink-0">
                                <span class="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-600">7 Days</span>
                                <span class="px-2.5 py-1 rounded-lg bg-[#2563EB] text-white">30 Days</span>
                                <span class="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700">Currency: INR (&#8377;)</span>
                            </div>
                        </div>

                        <!-- 4 KPI Telemetry Cards -->
                        <div class="grid grid-cols-4 gap-4">
                            <div class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                                <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <span>Total Store Revenue</span>
                                    <span class="w-6 h-6 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">$</span>
                                </div>
                                <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">&#8377;999.96</div>
                                <div class="font-mono text-[11px] text-emerald-600">+Active <span class="text-slate-500">lifetime captured</span></div>
                            </div>

                            <div class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                                <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <span>Period Sales (30d)</span>
                                    <span class="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">&#8599;</span>
                                </div>
                                <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-emerald-600">&#8377;0.00</div>
                                <div class="font-mono text-[11px] text-slate-500">0 orders in selected window</div>
                            </div>

                            <div class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                                <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <span>Total Orders</span>
                                    <span class="w-6 h-6 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">#</span>
                                </div>
                                <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">4</div>
                                <div class="font-mono text-[11px] text-[#2563EB]">0 <span class="text-slate-500">in pipeline</span></div>
                            </div>

                            <div class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                                <div class="flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                    <span>Average Order Value</span>
                                    <span class="w-6 h-6 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">&#10022;</span>
                                </div>
                                <div class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#2563EB]">&#8377;249.99</div>
                                <div class="font-mono text-[11px] text-slate-500">Avg customer spend</div>
                            </div>
                        </div>

                        <!-- Fulfillment Pipeline + Payment Channels -->
                        <div class="grid grid-cols-12 gap-4">
                            <div class="col-span-7 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                                <div class="flex items-center justify-between">
                                    <h4 class="font-[family-name:var(--font-display)] font-semibold text-sm text-[#0F172A]">Order Fulfillment Pipeline</h4>
                                    <span class="font-mono text-[11px] text-[#2563EB]">6 Stages Synced</span>
                                </div>
                                <div class="grid grid-cols-3 gap-3 font-mono">
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-slate-500 mt-0.5">UNPAID</div>
                                    </div>
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-[#2563EB] mt-0.5">PAID</div>
                                    </div>
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-slate-600 mt-0.5">PROCESSING</div>
                                    </div>
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-[#2563EB] mt-0.5">SHIPPED</div>
                                    </div>
                                    <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                                        <div class="text-base font-bold text-[#0F172A]">4</div>
                                        <div class="text-[10px] text-emerald-700 mt-0.5">DELIVERED</div>
                                    </div>
                                    <div class="rounded-xl border border-slate-200 bg-white p-3">
                                        <div class="text-base font-bold text-[#0F172A]">0</div>
                                        <div class="text-[10px] text-rose-600 mt-0.5">CANCELLED</div>
                                    </div>
                                </div>
                            </div>

                            <div class="col-span-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 flex flex-col justify-between space-y-4">
                                <div class="flex items-center justify-between">
                                    <h4 class="font-[family-name:var(--font-display)] font-semibold text-sm text-[#0F172A]">Payment Channels</h4>
                                    <span class="font-mono text-[11px] text-slate-500">By Share</span>
                                </div>
                                <div class="space-y-2.5 font-mono text-xs">
                                    <div class="flex items-center justify-between">
                                        <span class="text-slate-700">COD</span>
                                        <span class="text-[#2563EB] font-semibold">&#8377;999.96 (100%)</span>
                                    </div>
                                    <div class="h-2 rounded-full bg-slate-200 overflow-hidden">
                                        <div class="h-full w-full bg-[#2563EB] rounded-full"></div>
                                    </div>
                                    <p class="text-[11px] font-sans text-slate-500 pt-1">
                                        Supports Razorpay, Stripe, UPI, and Cash on Delivery telemetry out of the box.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Panel 2: Product & Inventory Catalog -->
                    <div data-admin-panel="catalog" class="hidden p-6 sm:p-8 space-y-5">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div class="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                                <span class="px-3 py-1 rounded-full bg-[#2563EB] text-white font-semibold">All Products 12</span>
                                <span class="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">&bull; Active Live</span>
                                <span class="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600">&bull; Drafts</span>
                                <span class="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500">Archived</span>
                            </div>
                            <span class="font-mono text-[11px] text-slate-500">SKU Search &bull; Bulk Status &bull; Multi-Currency</span>
                        </div>

                        <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                            <table class="w-full text-left border-collapse min-w-[640px]">
                                <thead>
                                    <tr class="border-b border-slate-200 bg-[#F8FAFC] font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                        <th class="py-3 px-4">Product Title &amp; SKU</th>
                                        <th class="py-3 px-4">Type</th>
                                        <th class="py-3 px-4">Pricing (INR)</th>
                                        <th class="py-3 px-4">Status</th>
                                        <th class="py-3 px-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100 text-xs">
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4">
                                            <div class="font-semibold text-[#0F172A]">High-Rise Pleated Tailored Black Pants</div>
                                            <div class="font-mono text-[10px] text-slate-500 mt-0.5">SKU: PRD-TY8WKEAQ &middot; <span class="text-[#2563EB]">Men's Collection</span></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]">SIMPLE</span></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;280.00</div><div class="text-[10px] text-slate-400 line-through">&#8377;240.00</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">Active</span></td>
                                        <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-500">Edit &middot; Clone</td>
                                    </tr>
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4">
                                            <div class="font-semibold text-[#0F172A]">Monogram Silk-Cotton Fitted Black Shirt</div>
                                            <div class="font-mono text-[10px] text-slate-500 mt-0.5">SKU: PRD-UEXIEFVJ &middot; <span class="text-[#2563EB]">Luxora Atelier</span></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]">SIMPLE</span></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;195.00</div><div class="text-[10px] text-slate-400 line-through">&#8377;160.00</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">Active</span></td>
                                        <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-500">Edit &middot; Clone</td>
                                    </tr>
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4">
                                            <div class="font-semibold text-[#0F172A]">Satin-Lapel Tailored Dinner Jacket</div>
                                            <div class="font-mono text-[10px] text-slate-500 mt-0.5">SKU: PRD-R6GGPZWI &middot; <span class="text-[#2563EB]">Men's Collection</span></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]">SIMPLE</span></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;750.00</div><div class="text-[10px] text-slate-400 line-through">&#8377;640.00</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">Active</span></td>
                                        <td class="py-3.5 px-4 text-right font-mono text-[11px] text-slate-500">Edit &middot; Clone</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Panel 3: Customer Directory & Lifecycle -->
                    <div data-admin-panel="customers" class="hidden p-6 sm:p-8 space-y-5">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Customer Directory &amp; Access Control</h3>
                                <p class="text-xs text-slate-500 mt-0.5">Track lifetime spend, order history, and account status with instant profile drill-down.</p>
                            </div>
                            <span class="font-mono text-[11px] text-[#2563EB] font-semibold">RBAC + Audit Ready</span>
                        </div>

                        <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                            <table class="w-full text-left border-collapse min-w-[640px]">
                                <thead>
                                    <tr class="border-b border-slate-200 bg-[#F8FAFC] font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                                        <th class="py-3 px-4">Customer Profile</th>
                                        <th class="py-3 px-4">Contact Information</th>
                                        <th class="py-3 px-4">Orders &amp; Spend</th>
                                        <th class="py-3 px-4">Account Status</th>
                                        <th class="py-3 px-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100 text-xs">
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4 flex items-center gap-3">
                                            <span class="w-8 h-8 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-semibold flex items-center justify-center shrink-0">E</span>
                                            <div><div class="font-semibold text-[#0F172A]">Emily Davis</div><div class="font-mono text-[10px] text-slate-500">ID: #4</div></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[11px] text-slate-700">emily.davis@example.com<div class="text-[10px] text-slate-400">+15550192837</div></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">&bull; ACTIVE ACCOUNT</span></td>
                                        <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-mono text-[10px]">View Profile</span></td>
                                    </tr>
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4 flex items-center gap-3">
                                            <span class="w-8 h-8 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-semibold flex items-center justify-center shrink-0">M</span>
                                            <div><div class="font-semibold text-[#0F172A]">Michael Brown</div><div class="font-mono text-[10px] text-slate-500">ID: #3</div></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[11px] text-slate-700">michael.b@example.com<div class="text-[10px] text-slate-400">+15550192836</div></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700">&bull; SUSPENDED</span></td>
                                        <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-mono text-[10px]">View Profile</span></td>
                                    </tr>
                                    <tr class="hover:bg-slate-50">
                                        <td class="py-3.5 px-4 flex items-center gap-3">
                                            <span class="w-8 h-8 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-semibold flex items-center justify-center shrink-0">S</span>
                                            <div><div class="font-semibold text-[#0F172A]">Sarah Jenkins</div><div class="font-mono text-[10px] text-slate-500">ID: #2</div></div>
                                        </td>
                                        <td class="py-3.5 px-4 font-mono text-[11px] text-slate-700">sarah.j@example.com<div class="text-[10px] text-slate-400">+15550192835</div></td>
                                        <td class="py-3.5 px-4 font-mono"><div class="text-[#0F172A] font-semibold">&#8377;249.99</div><div class="text-[10px] text-slate-500">1 order placed</div></td>
                                        <td class="py-3.5 px-4 font-mono text-[10px]"><span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">&bull; ACTIVE ACCOUNT</span></td>
                                        <td class="py-3.5 px-4 text-right"><span class="px-3 py-1.5 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] font-mono text-[10px]">View Profile</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 6. INDUSTRIES WE SERVE (Centered Heading, Soft Slate Canvas) -->
<section id="industries" class="bg-[#F8FAFC] border-y border-slate-200 py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Core Industry Expertise</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Industries We Build For
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Domain-tailored web platforms, customer portals, and commerce systems across high-growth verticals.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <a href="/industries/startups" data-reveal-item class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                    <div class="font-mono text-[11px] text-[#2563EB] font-semibold uppercase tracking-wider">SaaS &amp; Startups</div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">MVPs &amp; Product Dashboards</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Interactive marketing sites, onboarding flows, and multi-tenant web applications.</p>
                </div>
                <span class="font-mono text-xs text-[#2563EB]">Explore SaaS Solutions &rarr;</span>
            </a>

            <a href="/industries/ecommerce" data-reveal-item class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                    <div class="font-mono text-[11px] text-[#2563EB] font-semibold uppercase tracking-wider">E-Commerce &amp; Retail</div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Storefronts &amp; Inventory Ops</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">High-converting catalogs, one-page checkouts, and custom back-office admin panels.</p>
                </div>
                <span class="font-mono text-xs text-[#2563EB]">Explore Retail Solutions &rarr;</span>
            </a>

            <a href="/industries/healthcare" data-reveal-item class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                    <div class="font-mono text-[11px] text-[#2563EB] font-semibold uppercase tracking-wider">Healthcare</div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Clinics &amp; Patient Portals</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Appointment booking workflows, doctor directories, and structured patient intake.</p>
                </div>
                <span class="font-mono text-xs text-[#2563EB]">Explore Healthcare &rarr;</span>
            </a>

            <a href="/industries/finance" data-reveal-item class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                    <div class="font-mono text-[11px] text-[#2563EB] font-semibold uppercase tracking-wider">Finance &amp; FinTech</div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Telemetry &amp; Client Portals</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Real-time reporting dashboards, interactive ROI calculators, and audit-ready RBAC.</p>
                </div>
                <span class="font-mono text-xs text-[#2563EB]">Explore FinTech &rarr;</span>
            </a>

            <a href="/industries/real-estate" data-reveal-item class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                    <div class="font-mono text-[11px] text-[#2563EB] font-semibold uppercase tracking-wider">Real Estate</div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Property &amp; Lead Engines</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Filterable listing portals, interactive project showcases, and CRM-connected capture.</p>
                </div>
                <span class="font-mono text-xs text-[#2563EB]">Explore Real Estate &rarr;</span>
            </a>

            <a href="/industries/education" data-reveal-item class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                    <div class="font-mono text-[11px] text-[#2563EB] font-semibold uppercase tracking-wider">Education &amp; Travel</div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Booking &amp; Learning Systems</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">Course hubs, reservation engines, and automated payment &amp; notification pipelines.</p>
                </div>
                <span class="font-mono text-xs text-[#2563EB]">Explore Education &rarr;</span>
            </a>
        </div>
    </div>
</section>

<!-- 7. TECHNOLOGIES & STACK MATRIX (Centered Heading, White Canvas) -->
<section id="technologies" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Engineering Stack</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Modern Technologies Behind Every Build
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Proven frameworks, databases, and cloud infrastructure engineered for speed, maintainability, and scale.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Frontend</h3>
                <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-700">
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">React &amp; Next.js</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">Tailwind v4</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">TypeScript</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">Vite</span>
                </div>
            </div>

            <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Backend</h3>
                <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-700">
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">Laravel 10 / 11</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">PHP 8.2+</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">Node.js</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">Python / FastAPI</span>
                </div>
            </div>

            <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Data &amp; CMS</h3>
                <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-700">
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">MySQL 8</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">PostgreSQL</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">Redis Cache</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">Shopify / Woo</span>
                </div>
            </div>

            <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Cloud &amp; AI</h3>
                <div class="flex flex-wrap gap-2 font-mono text-[11px] text-slate-700">
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">AWS &amp; Cloudflare</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">Docker &amp; CI/CD</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">OpenAI API</span>
                    <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">Stripe / Razorpay</span>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 8. HOW WE SHIP & GUARANTEES (Centered Heading, Soft Slate Canvas) -->
<section id="process" class="bg-[#F8FAFC] border-y border-slate-200 py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Delivery Cadence</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                How We Ship
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                From initial scope to production launch, every build follows a clear, predictable cadence with 100% code ownership.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-3">
                <div class="flex items-center justify-between font-mono text-xs">
                    <span class="text-[#2563EB] font-bold">01</span>
                    <span class="text-slate-400">DAY 1&ndash;2</span>
                </div>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Discovery</h3>
                <p class="text-sm text-[#475569] leading-relaxed">Align on goals, user flows, technical architecture, and an itemized launch roadmap.</p>
            </div>

            <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-3">
                <div class="flex items-center justify-between font-mono text-xs">
                    <span class="text-[#2563EB] font-bold">02</span>
                    <span class="text-slate-400">WEEK 1</span>
                </div>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">UI/UX Design</h3>
                <p class="text-sm text-[#475569] leading-relaxed">Craft responsive layouts, clean component systems, and intuitive product flows.</p>
            </div>

            <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-3">
                <div class="flex items-center justify-between font-mono text-xs">
                    <span class="text-[#2563EB] font-bold">03</span>
                    <span class="text-slate-400">WEEK 2&ndash;3</span>
                </div>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Full-Stack Build</h3>
                <p class="text-sm text-[#475569] leading-relaxed">Engineer clean Laravel routes, indexed queries, SEO structure, and automated tests.</p>
            </div>

            <div data-reveal-item class="clean-card rounded-2xl p-6 space-y-3">
                <div class="flex items-center justify-between font-mono text-xs">
                    <span class="text-[#2563EB] font-bold">04</span>
                    <span class="text-slate-400">GO-LIVE</span>
                </div>
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Launch &amp; Care</h3>
                <p class="text-sm text-[#475569] leading-relaxed">Zero-downtime deploy, automated backups, speed verification, and full Git handoff.</p>
            </div>
        </div>
    </div>
</section>

<!-- 9. TESTIMONIALS (Centered Heading, White Canvas) -->
<section id="testimonials" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Client Reviews</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Trusted by Teams Who Ship Fast
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Measurable results from founders and product leads we have partnered with.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div data-reveal-item class="clean-card rounded-2xl p-7 flex flex-col justify-between space-y-6">
                <div class="space-y-3">
                    <span class="font-mono text-xs font-semibold text-[#2563EB]">3.2x Lead Volume</span>
                    <p class="text-sm text-[#334155] leading-relaxed">
                        &ldquo;Info IGA rebuilt our marketing site and enquiry pipeline in under three weeks. Load times dropped below 400ms and inbound demo requests tripled.&rdquo;
                    </p>
                </div>
                <div class="pt-4 border-t border-slate-100">
                    <div class="text-sm font-bold text-[#0F172A]">Marcus Vance</div>
                    <div class="font-mono text-[11px] text-slate-500">Founder, PulseFin</div>
                </div>
            </div>

            <div data-reveal-item class="clean-card rounded-2xl p-7 flex flex-col justify-between space-y-6">
                <div class="space-y-3">
                    <span class="font-mono text-xs font-semibold text-[#2563EB]">4.8% Checkout Rate</span>
                    <p class="text-sm text-[#334155] leading-relaxed">
                        &ldquo;Replacing our sluggish multi-step checkout with a fast, single-page flow lifted mobile completions immediately. Zero bloat and rock-solid uptime.&rdquo;
                    </p>
                </div>
                <div class="pt-4 border-t border-slate-100">
                    <div class="text-sm font-bold text-[#0F172A]">Elena Rostova</div>
                    <div class="font-mono text-[11px] text-slate-500">Head of Growth, Veloce</div>
                </div>
            </div>

            <div data-reveal-item class="clean-card rounded-2xl p-7 flex flex-col justify-between space-y-6">
                <div class="space-y-3">
                    <span class="font-mono text-xs font-semibold text-[#2563EB]">-64% Manual Ops</span>
                    <p class="text-sm text-[#334155] leading-relaxed">
                        &ldquo;Their engineering team delivered clean Laravel APIs, full code ownership, and an admin console our non-technical team actually loves using.&rdquo;
                    </p>
                </div>
                <div class="pt-4 border-t border-slate-100">
                    <div class="text-sm font-bold text-[#0F172A]">Priya Nair</div>
                    <div class="font-mono text-[11px] text-slate-500">VP of Operations</div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 10. INTERACTIVE PROJECT SCOPE & TIMELINE ESTIMATOR (Centered Heading, Soft Slate Canvas) -->
<section id="scope-estimator" class="bg-[#F8FAFC] border-y border-slate-200 py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div data-reveal="up" class="max-w-3xl mx-auto text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Instant Planning</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
                Estimate Your Project Scope
            </h2>
            <p class="text-[#475569] text-base leading-relaxed">
                Configure your build type, motion level, and integrations to preview timeline and deliverables.
            </p>
        </div>

        <div data-reveal="up" class="clean-card rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Configurator Controls -->
            <div class="lg:col-span-7 space-y-6">
                <div class="space-y-2.5">
                    <span class="font-mono text-[11px] text-slate-500 uppercase tracking-wider block">1. Build Type</span>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <button type="button" data-scope-type="marketing" data-active="true"
                            class="scope-btn px-4 py-3 rounded-xl border border-[#2563EB] bg-[#2563EB] text-white text-xs font-semibold text-left transition-all cursor-pointer">
                            Brand &amp; Marketing
                        </button>
                        <button type="button" data-scope-type="webapp" data-active="false"
                            class="scope-btn px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 text-xs font-semibold text-left transition-all cursor-pointer">
                            Custom Web App
                        </button>
                        <button type="button" data-scope-type="ecommerce" data-active="false"
                            class="scope-btn px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 text-xs font-semibold text-left transition-all cursor-pointer">
                            E-Commerce Store
                        </button>
                    </div>
                </div>

                <div class="space-y-2.5">
                    <span class="font-mono text-[11px] text-slate-500 uppercase tracking-wider block">2. UI &amp; Interactivity Level</span>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <button type="button" data-scope-motion="minimal" data-active="false"
                            class="scope-motion-btn px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 text-xs font-semibold text-left transition-all cursor-pointer">
                            Clean &amp; Fast
                        </button>
                        <button type="button" data-scope-motion="interactive" data-active="true"
                            class="scope-motion-btn px-4 py-3 rounded-xl border border-[#2563EB] bg-[#2563EB] text-white text-xs font-semibold text-left transition-all cursor-pointer">
                            Interactive UI
                        </button>
                        <button type="button" data-scope-motion="webgl" data-active="false"
                            class="scope-motion-btn px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 text-xs font-semibold text-left transition-all cursor-pointer">
                            Full Custom Portal
                        </button>
                    </div>
                </div>

                <div class="space-y-2.5">
                    <span class="font-mono text-[11px] text-slate-500 uppercase tracking-wider block">3. Optional Modules</span>
                    <div class="flex flex-wrap gap-2.5">
                        <button type="button" data-scope-addon="CMS & Blog" data-active="false"
                            class="scope-addon-btn px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-mono transition-all cursor-pointer">
                            + CMS &amp; Blog
                        </button>
                        <button type="button" data-scope-addon="Admin & Auth" data-active="false"
                            class="scope-addon-btn px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-mono transition-all cursor-pointer">
                            + Admin &amp; Auth
                        </button>
                        <button type="button" data-scope-addon="Payments" data-active="false"
                            class="scope-addon-btn px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-mono transition-all cursor-pointer">
                            + Payments
                        </button>
                        <button type="button" data-scope-addon="Technical SEO" data-active="true"
                            class="scope-addon-btn px-3.5 py-2 rounded-xl border border-[#2563EB] bg-[#2563EB] text-white text-xs font-mono transition-all cursor-pointer">
                            &#10003; Technical SEO
                        </button>
                    </div>
                </div>
            </div>

            <!-- Live Output Card -->
            <div class="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-5">
                <div class="flex items-center justify-between border-b border-slate-200 pb-4">
                    <div>
                        <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">Estimated Timeline</span>
                        <div id="scope-timeline-output" class="font-[family-name:var(--font-display)] font-bold text-3xl text-[#0F172A] mt-1">3&ndash;4 Weeks</div>
                    </div>
                    <span class="px-3 py-1 rounded-full bg-white border border-slate-200 font-mono text-[11px] font-semibold text-[#2563EB]">24h Quote</span>
                </div>

                <div class="space-y-2.5">
                    <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">Included Deliverables</span>
                    <ul id="scope-deliverables-output" class="space-y-2 text-xs text-slate-700">
                        <li class="flex items-center gap-2"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Tailwind v4 + Laravel architecture</span></li>
                        <li class="flex items-center gap-2"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Interactive UI components</span></li>
                        <li class="flex items-center gap-2"><span class="text-[#2563EB] font-bold">&#10003;</span><span>Technical SEO &amp; speed optimization</span></li>
                    </ul>
                </div>

                <button type="button" id="apply-scope-btn"
                    class="w-full py-3.5 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs tracking-wider uppercase shadow-sm transition-all cursor-pointer">
                    Use This Scope &amp; Request Quote &rarr;
                </button>
            </div>
        </div>
    </div>
</section>

<!-- 11. LATEST INSIGHTS + FAQ (Centered Headings, White Canvas) -->
<section id="faq" class="bg-white py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-4xl mx-auto space-y-10">
        <div data-reveal="up" class="text-center space-y-3">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Answers</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#0F172A]">
                Frequently Asked Questions
            </h2>
            <p class="text-[#475569] text-sm sm:text-base">
                Straightforward answers on timelines, code ownership, and post-launch care.
            </p>
        </div>

        <div class="space-y-3">
            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-sm sm:text-base text-[#0F172A]">How long does a typical project take?</span>
                    <span data-faq-icon class="font-mono text-lg text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-slate-100 pt-4">
                    Marketing and interactive showcase sites typically launch in 2 to 4 weeks. Custom e-commerce storefronts and web applications take 4 to 8 weeks depending on integrations.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-sm sm:text-base text-[#0F172A]">Do we own 100% of the code and hosting?</span>
                    <span data-faq-icon class="font-mono text-lg text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-slate-100 pt-4">
                    Yes. You receive full ownership of the Git repository, database schema, and deployment pipeline with zero vendor lock-in.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-sm sm:text-base text-[#0F172A]">Can you migrate or speed up our existing website?</span>
                    <span data-faq-icon class="font-mono text-lg text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-slate-100 pt-4">
                    Yes. We regularly audit slow sites, eliminate render-blocking scripts, add query caching, and rebuild front-ends for sub-second loads while preserving SEO rankings.
                </div>
            </div>

            <div data-faq-item class="faq-item clean-card rounded-2xl overflow-hidden">
                <button type="button" data-faq-toggle aria-expanded="false" class="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span class="font-semibold text-sm sm:text-base text-[#0F172A]">What ongoing support is included after launch?</span>
                    <span data-faq-icon class="font-mono text-lg text-[#2563EB] transition-transform duration-200">+</span>
                </button>
                <div data-faq-panel class="hidden px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-slate-100 pt-4">
                    Every launch includes a 30-day stabilization warranty, plus optional monthly care retainers for feature iterations, security patches, and performance monitoring.
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 12. QUICK ENQUIRY (Soft Slate Canvas) -->
<section id="quick-enquiry" class="bg-[#F8FAFC] border-t border-slate-200 py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div data-reveal="up" class="lg:col-span-6 space-y-5 text-center lg:text-left">
            <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest">Start a Conversation</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0F172A] leading-tight">
                Ready to ship a faster, higher-converting website?
            </h2>
            <p class="text-[#475569] text-base max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Tell us what you are building. Our engineering team will reply within 24 hours with a clear architecture plan and quote.
            </p>
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-2 text-xs font-mono text-slate-600">
                <a href="mailto:{{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}" class="text-[#2563EB] hover:underline">
                    {{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}
                </a>
                <span class="text-slate-300">&bull;</span>
                <span>{{ \App\Models\Setting::getValue('contact_phone', '+1 (555) 019-2834') }}</span>
            </div>
        </div>

        <div data-reveal="up" class="lg:col-span-6">
            <div class="clean-card rounded-3xl p-6 sm:p-8 space-y-5">
                @if(session('success'))
                    <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700">
                        {{ session('success') }}
                    </div>
                @endif

                <form action="{{ route('enquiry.store') }}" method="POST" class="space-y-4">
                    @csrf
                    <input type="hidden" name="source" value="homepage_quick_form">

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="name" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Your Name *</label>
                            <input type="text" id="name" name="name" required placeholder="Alex Rivera" class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="email" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Email Address *</label>
                            <input type="email" id="email" name="email" required placeholder="alex@company.com" class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="phone" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Phone *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="service_select" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Service Needed</label>
                            <select id="service_select" name="service" class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB] transition-colors">
                                <option value="Website Development">Website Development</option>
                                <option value="E-Commerce Website Development">E-Commerce Website Development</option>
                                <option value="Website Maintenance">Website Maintenance &amp; Care</option>
                                <option value="Custom Software / Web App">Custom Software / Web App</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <label for="message" class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Project Brief *</label>
                        <textarea id="message" name="message" rows="3" required placeholder="Tell us about your project goals, target launch, and key features..." class="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0F172A] placeholder-slate-400 text-xs focus:outline-none focus:border-[#2563EB] transition-colors"></textarea>
                    </div>

                    <button type="submit" class="w-full py-3.5 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs tracking-wider uppercase shadow-sm transition-all cursor-pointer">
                        Send Enquiry &rarr;
                    </button>
                </form>
            </div>
        </div>
    </div>
</section>

<!-- Light-Mode Project Detail Modal -->
<div id="project-expand-modal" data-lenis-prevent class="hidden fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="project-modal-title">
    <div id="project-modal-backdrop" class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>

    <div id="project-modal-card" class="relative z-10 w-full max-w-3xl rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div class="relative aspect-video w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
            <img id="project-modal-image" src="/images/projects/project-fintech.jpg" alt="" class="w-full h-full object-cover" />
            <div class="absolute top-4 left-4 flex items-center gap-2">
                <span id="project-modal-index" class="px-2.5 py-1 rounded-full border border-slate-200 bg-white/95 font-mono text-[11px] font-semibold text-[#2563EB]">01 / 04</span>
                <span id="project-modal-metric" class="px-3 py-1 rounded-full border border-slate-200 bg-white/95 font-mono text-[11px] font-semibold text-emerald-700">+310% Engagement</span>
            </div>
            <button type="button" id="project-modal-close" aria-label="Close project preview"
                class="absolute top-4 right-4 w-10 h-10 rounded-full border border-slate-200 bg-white/95 hover:bg-slate-100 text-[#0F172A] flex items-center justify-center text-lg cursor-pointer shadow-sm">
                &times;
            </button>
        </div>

        <div class="p-6 sm:p-8 space-y-5">
            <div class="space-y-1">
                <div id="project-modal-tags" class="font-mono text-[11px] text-slate-500 uppercase tracking-[0.14em]"></div>
                <h3 id="project-modal-title" class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-[#0F172A]"></h3>
            </div>
            <p id="project-modal-summary" class="text-sm sm:text-base text-[#475569] leading-relaxed"></p>
            <div id="project-modal-highlights" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
            <div class="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-2">
                    <button type="button" id="project-modal-prev" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-mono text-[#0F172A] cursor-pointer">&larr; Prev</button>
                    <button type="button" id="project-modal-next" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-mono text-[#0F172A] cursor-pointer">Next &rarr;</button>
                </div>
                <a href="/case-studies" class="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-all">
                    Full Case Study &rarr;
                </a>
            </div>
        </div>
    </div>
</div>
@endsection
