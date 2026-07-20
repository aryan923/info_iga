@extends('layouts.app')

@section('title', 'ROI Calculator & Contact')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
    <!-- Header -->
    <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center space-x-2 bg-neon-indigo/10 border border-neon-indigo/30 px-3 py-1 rounded-full text-xs font-semibold text-neon-indigo tracking-wider uppercase">
            <span>CONTACT & ROI CALCULATOR // SYSTEMS ACTIVE</span>
        </div>
        <h1 class="font-sans font-extrabold text-4xl sm:text-5xl text-white">Let's Prove Your ROI</h1>
        <p class="text-slate-400">
            Estimate your monthly sales boost using our calculator, then submit the form below to connect with our design and development team.
        </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        <div class="space-y-8">
            <!-- ROI Calculator Widget -->
            <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-8">
                <div class="border-b border-slate-800/80 pb-4">
                    <h3 class="font-sans font-bold text-xl text-white">Calculate Your Estimated Revenue Increase</h3>
                    <span class="font-mono text-xs text-neon-cyan">// INTERACTIVE CALCULATOR</span>
                </div>

                <!-- Inputs -->
                <div class="space-y-6">
                    <!-- Monthly Traffic -->
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <label for="roi-traffic" class="text-slate-300 font-medium">Monthly Visitors</label>
                            <span id="val-traffic" class="font-mono text-neon-cyan font-bold">50,000</span>
                        </div>
                        <input type="range" id="roi-traffic" min="5000" max="500000" step="5000" value="50000" class="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-neon-cyan border border-slate-800">
                    </div>

                    <!-- Conversion Rate -->
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <label for="roi-conversion" class="text-slate-300 font-medium">Current Conversion Rate (Sales/Lead Ratio)</label>
                            <span id="val-conversion" class="font-mono text-neon-cyan font-bold">1.5%</span>
                        </div>
                        <input type="range" id="roi-conversion" min="0.1" max="10" step="0.1" value="1.5" class="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-neon-cyan border border-slate-800">
                    </div>

                    <!-- Order Value -->
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <label for="roi-order-value" class="text-slate-300 font-medium">Average Order Value (USD)</label>
                            <span id="val-order-value" class="font-mono text-neon-cyan font-bold">$100</span>
                        </div>
                        <input type="range" id="roi-order-value" min="10" max="1000" step="10" value="100" class="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-neon-cyan border border-slate-800">
                    </div>
                </div>

                <!-- Visualization Results -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-t border-slate-800/80 pt-6">
                    <!-- Numerical metrics -->
                    <div class="space-y-4">
                        <div>
                            <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase block">Current Monthly Revenue</span>
                            <div id="roi-current-revenue" class="font-mono text-lg font-bold text-slate-300">$75,000</div>
                        </div>
                        <div>
                            <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase block">Projected Monthly Revenue</span>
                            <div id="roi-projected-revenue" class="font-mono text-lg font-bold text-white">$108,750</div>
                        </div>
                        <div>
                            <span class="text-[10px] text-neon-cyan font-mono tracking-widest uppercase block">Estimated Monthly Sales Increase</span>
                            <div id="roi-uplift" class="font-mono text-2xl font-black text-neon-cyan">+$33,750</div>
                        </div>
                    </div>

                    <!-- Custom Bar Chart (Using CSS Absolute heights) -->
                    <div class="flex items-end justify-center space-x-6 h-36 bg-slate-900/40 rounded-xl p-4 border border-slate-900">
                        <div class="flex flex-col items-center h-full justify-end w-12">
                            <div id="chart-bar-current" class="w-full bg-slate-700 rounded-t border border-slate-600 transition-all duration-500 shadow-inner" style="height: 60%;"></div>
                            <span class="text-[8px] text-slate-500 font-mono mt-1 uppercase">Before</span>
                        </div>
                        <div class="flex flex-col items-center h-full justify-end w-12">
                            <div id="chart-bar-projected" class="w-full bg-neon-cyan rounded-t border border-neon-cyan/40 transition-all duration-500 shadow-neon-cyan" style="height: 90%;"></div>
                            <span class="text-[8px] text-slate-400 font-mono mt-1 uppercase">After</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Direct Contact Node (CRM Dynamic) -->
            <div class="glass glass-glow-cyan rounded-3xl p-6 md:p-8 space-y-6">
                <div class="border-b border-slate-800/80 pb-4">
                    <h3 class="font-sans font-bold text-xl text-white">Direct Communication Channels</h3>
                    <span class="font-mono text-xs text-neon-cyan">// OFFLINE & ENCRYPTED NODES</span>
                </div>
                
                <div class="space-y-4 font-mono text-sm text-slate-300">
                    <div class="flex items-start space-x-4">
                        <svg class="w-5 h-5 text-neon-cyan shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                        <div>
                            <span class="text-[10px] text-slate-500 uppercase block">Secure Phone Line</span>
                            <a href="tel:{{ \App\Models\Setting::getValue('contact_phone', '+1 (555) 019-2834') }}" class="text-white hover:text-neon-cyan transition-colors">
                                {{ \App\Models\Setting::getValue('contact_phone', '+1 (555) 019-2834') }}
                            </a>
                        </div>
                    </div>

                    <div class="flex items-start space-x-4">
                        <svg class="w-5 h-5 text-neon-cyan shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        <div>
                            <span class="text-[10px] text-slate-500 uppercase block">Direct Mailbox</span>
                            <a href="mailto:{{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}" class="text-neon-cyan hover:text-white transition-colors">
                                {{ \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com') }}
                            </a>
                        </div>
                    </div>

                    <div class="flex items-start space-x-4">
                        <svg class="w-5 h-5 text-neon-cyan shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <div>
                            <span class="text-[10px] text-slate-500 uppercase block">Central Integration Labs</span>
                            <span class="text-slate-200">
                                {{ \App\Models\Setting::getValue('contact_address', '123 Integration Way, Silicon Valley, CA') }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>


        <!-- Contact Form -->
        <div class="glass glass-glow-cyan rounded-3xl p-6 md:p-8 space-y-6">
            <div class="border-b border-slate-800/80 pb-4">
                <h3 class="font-sans font-bold text-xl text-white">Contact Our Integration Team</h3>
                <span class="font-mono text-xs text-neon-cyan">// SUBMIT ENQUIRY</span>
            </div>

            <form action="{{ route('enquiry.store') }}" method="POST" class="space-y-4">
                @csrf
                <input type="hidden" name="source" value="contact_form">

                <div class="grid grid-cols-2 gap-4">
                    <div class="space-y-1">
                        <label for="name" class="text-xs text-slate-400 font-mono uppercase">Name</label>
                        <input type="text" id="name" name="name" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
                    </div>
                    <div class="space-y-1">
                        <label for="email" class="text-xs text-slate-400 font-mono uppercase">Email</label>
                        <input type="email" id="email" name="email" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div class="space-y-1">
                        <label for="phone" class="text-xs text-slate-400 font-mono uppercase">Phone</label>
                        <input type="text" id="phone" name="phone" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
                    </div>
                    <div class="space-y-1">
                        <label for="pipeline" class="text-xs text-slate-400 font-mono uppercase">Choose Your Website Type</label>
                        <select id="pipeline" name="pipeline" class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-neon-cyan transition-colors duration-200">
                            <option value="frontend">Infographic Website (up to 10 pages)</option>
                            <option value="backend">WooCommerce E-Commerce Website</option>
                            <option value="fullstack">Custom Web App (React + Laravel/Node)</option>
                        </select>
                    </div>
                </div>

                <div class="space-y-1">
                    <label for="message" class="text-xs text-slate-400 font-mono uppercase">Tell us about your project</label>
                    <textarea id="message" name="message" rows="4" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200" placeholder="Describe your business, what you sell, and your goals..."></textarea>
                </div>

                <button type="submit" class="w-full py-3 bg-neon-cyan text-obsidian font-bold tracking-wider rounded-xl shadow-neon-cyan transition-all duration-300 hover:scale-105 active:scale-95 uppercase">
                    Submit Form & Connect
                </button>
            </form>
        </div>
    </div>
</div>
@endsection
