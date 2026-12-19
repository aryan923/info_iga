@extends('layouts.app')

@section('title', 'ROI Calculator & Contact')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-16 pb-24">

    <!-- Resend-Inspired Centered Header -->
    <section class="pt-8 text-center max-w-3xl mx-auto space-y-4">
        <div data-reveal="hero" class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.09] font-mono text-[11px] text-neon-cyan tracking-wider uppercase">
            <span>24h Proposal Turnaround &bull; NDA Ready</span>
        </div>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-gradient-hero">
            Prove your ROI, then ship.
        </h1>
        <p data-reveal="hero" class="text-[#A1A8B8] text-base sm:text-lg leading-relaxed">
            Estimate your monthly revenue uplift below, then send us your project goals to connect directly with our engineering team.
        </p>
    </section>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        <!-- Left Column: Interactive ROI Calculator + Direct Channels -->
        <div data-reveal="up" class="lg:col-span-6 space-y-6">
            <div class="glass-panel glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-8">
                <div class="flex items-center justify-between border-b border-white/[0.07] pb-4">
                    <div>
                        <h2 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Estimated Revenue Uplift</h2>
                        <span class="font-mono text-[10px] text-neon-cyan uppercase tracking-widest">// Interactive ROI Calculator</span>
                    </div>
                    <span class="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">+45% Benchmark</span>
                </div>

                <!-- Sliders -->
                <div class="space-y-6">
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <label for="roi-traffic" class="text-slate-300 font-medium">Monthly Visitors</label>
                            <span id="val-traffic" class="font-mono text-neon-cyan font-bold">50,000</span>
                        </div>
                        <input type="range" id="roi-traffic" min="5000" max="500000" step="5000" value="50000" class="w-full h-1.5 bg-[#000000] rounded-lg appearance-none cursor-pointer accent-neon-cyan border border-white/10">
                    </div>

                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <label for="roi-conversion" class="text-slate-300 font-medium">Current Conversion Rate</label>
                            <span id="val-conversion" class="font-mono text-neon-cyan font-bold">1.5%</span>
                        </div>
                        <input type="range" id="roi-conversion" min="0.1" max="10" step="0.1" value="1.5" class="w-full h-1.5 bg-[#000000] rounded-lg appearance-none cursor-pointer accent-neon-cyan border border-white/10">
                    </div>

                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <label for="roi-order-value" class="text-slate-300 font-medium">Average Order Value (USD)</label>
                            <span id="val-order-value" class="font-mono text-neon-cyan font-bold">$100</span>
                        </div>
                        <input type="range" id="roi-order-value" min="10" max="1000" step="10" value="100" class="w-full h-1.5 bg-[#000000] rounded-lg appearance-none cursor-pointer accent-neon-cyan border border-white/10">
                    </div>
                </div>

                <!-- Results & Bar Comparison -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center border-t border-white/[0.07] pt-6">
                    <div class="space-y-3.5">
                        <div>
                            <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase block">Current Monthly</span>
                            <div id="roi-current-revenue" class="font-mono text-lg font-bold text-slate-300">$75,000</div>
                        </div>
                        <div>
                            <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase block">Projected Monthly</span>
                            <div id="roi-projected-revenue" class="font-mono text-lg font-bold text-white">$108,750</div>
                        </div>
                        <div>
                            <span class="text-[10px] text-neon-cyan font-mono tracking-widest uppercase block">Monthly Uplift</span>
                            <div id="roi-uplift" class="font-mono text-2xl font-black text-neon-cyan">+$33,750</div>
                        </div>
                    </div>

                    <div class="flex items-end justify-center space-x-6 h-36 bg-[#000000]/80 rounded-2xl p-4 border border-white/[0.06]">
                        <div class="flex flex-col items-center h-full justify-end w-12">
                            <div id="chart-bar-current" class="w-full bg-slate-700 rounded-t border border-slate-600 transition-all duration-500" style="height: 60%;"></div>
                            <span class="text-[9px] text-slate-500 font-mono mt-1.5 uppercase">Before</span>
                        </div>
                        <div class="flex flex-col items-center h-full justify-end w-12">
                            <div id="chart-bar-projected" class="w-full bg-gradient-to-t from-neon-indigo to-neon-cyan rounded-t border border-neon-cyan/40 transition-all duration-500 shadow-neon-cyan" style="height: 90%;"></div>
                            <span class="text-[9px] text-slate-300 font-mono mt-1.5 uppercase">After</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Direct Channels -->
            <div class="glass-panel rounded-3xl p-6 md:p-8 space-y-5">
                <div class="border-b border-white/[0.07] pb-3 flex items-center justify-between">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Direct Communication</h3>
                    <span class="font-mono text-[10px] text-slate-500 uppercase tracking-widest">// CHANNELS</span>
                </div>

                <div class="space-y-4 font-mono text-xs text-slate-300">
                    <div class="flex items-center justify-between gap-4">
                        <span class="text-slate-500 uppercase">Email</span>
                        <a href="mailto:{{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}" class="text-neon-cyan hover:text-white transition-colors">
                            {{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}
                        </a>
                    </div>
                    <div class="flex items-center justify-between gap-4">
                        <span class="text-slate-500 uppercase">Phone</span>
                        <a href="tel:{{ \App\Models\Setting::getValue('contact_phone', '+1 (555) 019-2834') }}" class="text-white hover:text-neon-cyan transition-colors">
                            {{ \App\Models\Setting::getValue('contact_phone', '+1 (555) 019-2834') }}
                        </a>
                    </div>
                    <div class="flex items-start justify-between gap-4">
                        <span class="text-slate-500 uppercase shrink-0">Studio</span>
                        <span class="text-right text-slate-300">
                            {{ \App\Models\Setting::getValue('contact_address', '123 Integration Way, Silicon Valley, CA') }}
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Column: Resend-Style Minimal Inquiry Form -->
        <div data-reveal="up" class="lg:col-span-6">
            <div class="glass-panel glass-glow-cyan rounded-3xl p-6 md:p-8 space-y-6">
                <div class="border-b border-white/[0.07] pb-4 flex items-center justify-between">
                    <div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Start Your Project</h3>
                        <p class="text-xs text-[#A1A8B8] mt-0.5">Tell us what you are building and we will reply within 24 hours.</p>
                    </div>
                    <span class="font-mono text-[10px] text-neon-cyan uppercase tracking-widest">// SUBMIT</span>
                </div>

                <form action="{{ route('enquiry.store') }}" method="POST" class="space-y-4">
                    @csrf
                    <input type="hidden" name="source" value="contact_form">

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="name" class="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Name *</label>
                            <input type="text" id="name" name="name" required placeholder="Alex Rivera" class="w-full bg-[#000000]/80 border border-white/[0.09] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-neon-cyan transition-colors">
                        </div>
                        <div class="space-y-1.5">
                            <label for="email" class="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Email *</label>
                            <input type="email" id="email" name="email" required placeholder="alex@company.com" class="w-full bg-[#000000]/80 border border-white/[0.09] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-neon-cyan transition-colors">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="phone" class="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Phone *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full bg-[#000000]/80 border border-white/[0.09] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-neon-cyan transition-colors">
                        </div>
                        <div class="space-y-1.5">
                            <label for="pipeline" class="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Build Package</label>
                            <select id="pipeline" name="pipeline" class="w-full bg-[#000000] border border-white/[0.09] rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-neon-cyan transition-colors">
                                <option value="frontend">Infographic Website ($2,499)</option>
                                <option value="backend">Commerce Storefront ($4,999)</option>
                                <option value="fullstack">Custom Web App ($9,999+)</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <label for="message" class="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Project Brief *</label>
                        <textarea id="message" name="message" rows="5" required class="w-full bg-[#000000]/80 border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-neon-cyan transition-colors" placeholder="Describe your business, timeline, and key goals..."></textarea>
                    </div>

                    <button type="submit" class="w-full py-3 rounded-xl bg-neon-cyan hover:bg-cyan-400 text-[#000000] font-mono text-xs font-bold tracking-wider uppercase shadow-neon-cyan transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
                        Submit Form &amp; Connect &rarr;
                    </button>
                </form>
            </div>
        </div>

    </div>
</div>
@endsection
