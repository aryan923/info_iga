@extends('layouts.app')

@section('title', 'ROI Calculator & Contact')
@section('meta_description', 'Estimate your monthly conversion uplift and connect directly with Info IGA to scope your website, e-commerce store, or custom web application.')

@section('content')
<section class="bg-white py-14 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-3xl mx-auto text-center space-y-4">
        <span data-reveal="hero" class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest block">ROI &amp; Project Scoping</span>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#0F172A]">
            Prove your ROI, then ship.
        </h1>
        <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg leading-relaxed">
            Estimate your monthly revenue uplift below, then send us your project goals to connect directly with our engineering team.
        </p>
    </div>
</section>

<section class="bg-[#F8FAFC] py-16 md:py-20 px-4 md:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        <!-- Left Column: Interactive ROI Calculator + Direct Channels -->
        <div class="lg:col-span-6 space-y-6">
            <div class="clean-card rounded-3xl p-6 md:p-8 space-y-8">
                <div class="flex items-center justify-between border-b border-slate-200 pb-4">
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Estimated Revenue Uplift</h2>
                    <span class="font-mono text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">+45% Benchmark</span>
                </div>

                <!-- Sliders -->
                <div class="space-y-6">
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <label for="roi-traffic" class="text-[#0F172A] font-medium">Monthly Visitors</label>
                            <span id="val-traffic" class="font-mono text-[#2563EB] font-bold">50,000</span>
                        </div>
                        <input type="range" id="roi-traffic" min="5000" max="500000" step="5000" value="50000" class="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#2563EB]">
                    </div>

                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <label for="roi-conversion" class="text-[#0F172A] font-medium">Current Conversion Rate</label>
                            <span id="val-conversion" class="font-mono text-[#2563EB] font-bold">1.5%</span>
                        </div>
                        <input type="range" id="roi-conversion" min="0.1" max="10" step="0.1" value="1.5" class="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#2563EB]">
                    </div>

                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <label for="roi-order-value" class="text-[#0F172A] font-medium">Average Order Value (USD)</label>
                            <span id="val-order-value" class="font-mono text-[#2563EB] font-bold">$100</span>
                        </div>
                        <input type="range" id="roi-order-value" min="10" max="1000" step="10" value="100" class="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#2563EB]">
                    </div>
                </div>

                <!-- Results & Bar Comparison -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center border-t border-slate-200 pt-6">
                    <div class="space-y-3.5">
                        <div>
                            <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase block">Current Monthly</span>
                            <div id="roi-current-revenue" class="font-mono text-lg font-bold text-slate-700">$75,000</div>
                        </div>
                        <div>
                            <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase block">Projected Monthly</span>
                            <div id="roi-projected-revenue" class="font-mono text-lg font-bold text-[#0F172A]">$108,750</div>
                        </div>
                        <div>
                            <span class="text-[10px] text-[#2563EB] font-mono tracking-widest uppercase block font-semibold">Monthly Uplift</span>
                            <div id="roi-uplift" class="font-mono text-2xl font-black text-[#2563EB]">+$33,750</div>
                        </div>
                    </div>

                    <div class="flex items-end justify-center space-x-6 h-36 bg-[#F8FAFC] rounded-2xl p-4 border border-slate-200">
                        <div class="flex flex-col items-center h-full justify-end w-12">
                            <div id="chart-bar-current" class="w-full bg-slate-300 rounded-t transition-all duration-500" style="height: 60%;"></div>
                            <span class="text-[9px] text-slate-500 font-mono mt-1.5 uppercase">Before</span>
                        </div>
                        <div class="flex flex-col items-center h-full justify-end w-12">
                            <div id="chart-bar-projected" class="w-full bg-[#2563EB] rounded-t transition-all duration-500 shadow-sm" style="height: 90%;"></div>
                            <span class="text-[9px] text-[#0F172A] font-mono font-semibold mt-1.5 uppercase">After</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Direct Channels -->
            <div class="clean-card rounded-3xl p-6 md:p-8 space-y-5">
                <div class="border-b border-slate-200 pb-3">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Direct Communication</h3>
                </div>

                <div class="space-y-4 font-mono text-xs text-slate-700">
                    <div class="flex items-center justify-between gap-4">
                        <span class="text-slate-500 uppercase">Email</span>
                        <a href="mailto:{{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}" class="text-[#2563EB] hover:underline">
                            {{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}
                        </a>
                    </div>
                    <div class="flex items-center justify-between gap-4">
                        <span class="text-slate-500 uppercase">Phone</span>
                        <a href="tel:{{ \App\Models\Setting::getValue('contact_phone', '+1 (555) 019-2834') }}" class="text-[#0F172A] hover:text-[#2563EB]">
                            {{ \App\Models\Setting::getValue('contact_phone', '+1 (555) 019-2834') }}
                        </a>
                    </div>
                    <div class="flex items-start justify-between gap-4">
                        <span class="text-slate-500 uppercase shrink-0">Studio</span>
                        <span class="text-right text-slate-700">
                            {{ \App\Models\Setting::getValue('contact_address', '123 Integration Way, Silicon Valley, CA') }}
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Column: Clean Inquiry Form -->
        <div class="lg:col-span-6">
            <div class="clean-card rounded-3xl p-6 md:p-8 space-y-6">
                <div class="border-b border-slate-200 pb-4">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">Start Your Project</h3>
                    <p class="text-xs text-[#475569] mt-0.5">Tell us what you are building and we will reply within 24 hours.</p>
                </div>

                @if(session('success'))
                    <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700">
                        {{ session('success') }}
                    </div>
                @endif

                <form action="{{ route('enquiry.store') }}" method="POST" class="space-y-4">
                    @csrf
                    <input type="hidden" name="source" value="contact_form">

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="name" class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Name *</label>
                            <input type="text" id="name" name="name" required placeholder="Alex Rivera" class="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#2563EB] transition-colors">
                        </div>
                        <div class="space-y-1.5">
                            <label for="email" class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Email *</label>
                            <input type="email" id="email" name="email" required placeholder="alex@company.com" class="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#2563EB] transition-colors">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="phone" class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Phone *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#2563EB] transition-colors">
                        </div>
                        <div class="space-y-1.5">
                            <label for="pipeline" class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Build Package</label>
                            <select id="pipeline" name="pipeline" class="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] transition-colors">
                                <option value="frontend">Marketing Website ($2,499)</option>
                                <option value="backend">Commerce Storefront ($4,999)</option>
                                <option value="fullstack">Custom Web App ($9,999+)</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <label for="message" class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Project Brief *</label>
                        <textarea id="message" name="message" rows="5" required class="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#2563EB] transition-colors" placeholder="Describe your business, timeline, and key goals..."></textarea>
                    </div>

                    <button type="submit" class="w-full py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono text-xs font-bold tracking-wider uppercase shadow-sm transition-all cursor-pointer">
                        Submit Form &amp; Connect &rarr;
                    </button>
                </form>
            </div>
        </div>

    </div>
</section>
@endsection
