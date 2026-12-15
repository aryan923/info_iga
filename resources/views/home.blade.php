@extends('layouts.app')

@section('title', 'Fast, Interactive Infographic Websites')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
    <!-- Hero Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-5">
            <div class="inline-flex items-center space-x-2 bg-neon-indigo/10 border border-neon-indigo/30 px-3 py-1 rounded-full text-[11px] font-semibold text-neon-indigo tracking-wider uppercase">
                <span class="w-2 h-2 rounded-full bg-neon-indigo animate-ping"></span>
                <span>SYSTEM STATUS: ACTIVE // UPDATED LIVE</span>
            </div>
            <h1 class="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
                We Build Beautiful, <span class="text-transparent bg-clip-text bg-gradient-to-r from-neon-indigo via-neon-cyan to-neon-amber">Fast Websites</span> That Grow Your Business
            </h1>
            <p class="text-slate-400 text-base max-w-lg leading-relaxed">
                We create stunning, interactive websites that explain what you do at a glance. By combining clean design with high-performance coding, we turn casual visitors into loyal customers.
            </p>
            <div class="flex flex-wrap gap-4 pt-2">
                <a href="/contact" class="px-5 py-2.5 bg-neon-indigo hover:bg-neon-indigo/90 text-white rounded-xl text-sm font-bold tracking-wide shadow-neon-indigo transition-all duration-300 hover:scale-105 active:scale-95">
                    Launch ROI Estimator
                </a>
                <a href="/solutions" class="px-5 py-2.5 border border-slate-700 hover:border-neon-cyan/50 text-slate-300 hover:text-white rounded-xl text-sm font-semibold tracking-wide transition-all duration-300">
                    Explore Ecosystem Map &rarr;
                </a>
            </div>
        </div>

        <!-- The Hero Showcase: Laptop displaying Web UI -->
        <div class="glass glass-glow-indigo rounded-3xl p-3 md:p-4 space-y-4 relative overflow-hidden group">
            <div class="absolute -top-12 -right-12 w-48 h-48 bg-neon-cyan/15 rounded-full blur-[90px] pointer-events-none"></div>
            
            <div class="flex items-center justify-between px-3 pt-2 pb-1 border-b border-slate-800/80">
                <div class="flex items-center space-x-2">
                    <span class="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                    <span class="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                    <span class="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                    <span class="font-mono text-xs text-slate-400 ml-2">infoiga-analytics.app</span>
                </div>
                <span class="font-mono text-[11px] text-neon-cyan uppercase tracking-widest">// LIVE PREVIEW</span>
            </div>

            <!-- Laptop Web UI Image Container -->
            <div class="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group-hover:border-neon-indigo/40 transition-colors duration-500">
                <img src="/images/laptop_mockup.jpg" alt="Interactive Web UI Preview on Laptop" class="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-500" />
                <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent pointer-events-none"></div>
            </div>

            <!-- Ticker Stats Overlay -->
            <div class="grid grid-cols-3 gap-3 border-t border-slate-800/80 pt-4 text-center px-2">
                <div class="space-y-1">
                    <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Total Visitors</span>
                    <div id="live-visits" class="font-mono text-sm md:text-base font-bold text-neon-cyan">2,481,209</div>
                </div>
                <div class="space-y-1">
                    <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Loading Speed</span>
                    <div id="live-load" class="font-mono text-sm md:text-base font-bold text-neon-amber">420ms</div>
                </div>
                <div class="space-y-1">
                    <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Goal Conversions</span>
                    <div id="live-conversions" class="font-mono text-sm md:text-base font-bold text-neon-indigo">54,821</div>
                </div>
            </div>
        </div>
    </div>

    <!-- Features Section -->
    <div class="space-y-12">
        <div class="text-center max-w-3xl mx-auto space-y-4">
            <h2 class="font-sans font-bold text-3xl sm:text-4xl text-white">Interactive Visual Design</h2>
            <p class="text-slate-400">
                We replace boring walls of text with clean, interactive diagrams. We make it easy for your target audience to understand your product or service instantly.
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Feature 1 -->
            <div class="glass glass-glow-indigo rounded-2xl p-6 space-y-4 hover:border-neon-indigo/50 transition-all duration-300">
                <div class="w-12 h-12 rounded-xl bg-neon-indigo/10 flex items-center justify-center text-neon-indigo">
                    <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                </div>
                <h3 class="font-sans font-bold text-xl text-white">Instant Page Loading</h3>
                <p class="text-slate-400 text-sm">
                    Our advanced Laravel 10 backend structures coupled with Nginx caching mechanisms achieve lightning-fast sub-500ms load speeds, keeping visitors engaged.
                </p>
            </div>

            <!-- Feature 2 -->
            <div class="glass glass-glow-cyan rounded-2xl p-6 space-y-4 hover:border-neon-cyan/50 transition-all duration-300">
                <div class="w-12 h-12 rounded-xl bg-neon-cyan/10 flex items-center justify-center text-neon-cyan">
                    <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
                    </svg>
                </div>
                <h3 class="font-sans font-bold text-xl text-white">Visual Storytelling</h3>
                <p class="text-slate-400 text-sm">
                    We design interactive charts and diagrams that show your success, explaining complex features in a simple, engaging way.
                </p>
            </div>

            <!-- Feature 3 -->
            <div class="glass glass-glow-amber rounded-2xl p-6 space-y-4 hover:border-neon-amber/50 transition-all duration-300">
                <div class="w-12 h-12 rounded-xl bg-neon-amber/10 flex items-center justify-center text-neon-amber">
                    <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                </div>
                <h3 class="font-sans font-bold text-xl text-white">Safe & Secure Code</h3>
                <p class="text-slate-400 text-sm">
                    Using professional Docker containers, we guarantee your site runs smoothly and remains secure 24/7 without crashes.
                </p>
            </div>
        </div>
    </div>

    <!-- Specialized Services Section -->
    <div id="services" class="space-y-12 pt-8 border-t border-slate-800/80">
        <div class="text-center max-w-3xl mx-auto space-y-4">
            <div class="inline-flex items-center space-x-2 bg-neon-cyan/10 border border-neon-cyan/30 px-3 py-1 rounded-full text-[11px] font-semibold text-neon-cyan tracking-wider uppercase">
                <span>// WHAT WE EXCEL AT</span>
            </div>
            <h2 class="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Specialized Digital Services
            </h2>
            <p class="text-slate-400 text-base leading-relaxed">
                End-to-end digital solutions designed to elevate your brand, drive conversions, and optimize user experience across all digital touchpoints.
            </p>
        </div>

        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <!-- Service 1: Website Development -->
            <div class="glass glass-glow-indigo rounded-3xl p-6 space-y-5 flex flex-col justify-between hover:border-neon-indigo/50 transition-all duration-300 group">
                <div class="space-y-4">
                    <div class="w-14 h-14 rounded-2xl bg-neon-indigo/10 border border-neon-indigo/30 flex items-center justify-center text-neon-indigo group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div class="space-y-2">
                        <span class="text-[10px] font-mono text-neon-indigo tracking-widest uppercase">FRONTEND & BACKEND</span>
                        <h3 class="font-sans font-bold text-xl text-white">Website Development</h3>
                        <p class="text-slate-400 text-sm leading-relaxed">
                            Custom, ultra-fast websites engineered with Laravel 10, Tailwind CSS, and Nginx. Optimized for maximum responsiveness and search engine visibility.
                        </p>
                    </div>
                    <ul class="space-y-2 text-xs text-slate-300 pt-2">
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-indigo"></span>
                            <span>Custom Laravel & Framework Architecture</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-indigo"></span>
                            <span>Sub-500ms Lightning Fast Load Speeds</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-indigo"></span>
                            <span>100% Mobile Responsive Layouts</span>
                        </li>
                    </ul>
                </div>
                <button onclick="selectService('Website Development')" class="w-full mt-4 py-2.5 px-4 bg-slate-800/80 hover:bg-neon-indigo hover:text-white text-slate-300 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300">
                    Enquire For Web Dev &rarr;
                </button>
            </div>

            <!-- Service 2: App Development -->
            <div class="glass glass-glow-cyan rounded-3xl p-6 space-y-5 flex flex-col justify-between hover:border-neon-cyan/50 transition-all duration-300 group">
                <div class="space-y-4">
                    <div class="w-14 h-14 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div class="space-y-2">
                        <span class="text-[10px] font-mono text-neon-cyan tracking-widest uppercase">IOS & ANDROID</span>
                        <h3 class="font-sans font-bold text-xl text-white">App Development</h3>
                        <p class="text-slate-400 text-sm leading-relaxed">
                            High-performance native & cross-platform mobile applications that provide intuitive user experiences, real-time push notifications, and robust API integration.
                        </p>
                    </div>
                    <ul class="space-y-2 text-xs text-slate-300 pt-2">
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-cyan"></span>
                            <span>Cross-Platform Flutter / React Native</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-cyan"></span>
                            <span>Secure RESTful API Backend Connections</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-cyan"></span>
                            <span>App Store & Play Store Publishing</span>
                        </li>
                    </ul>
                </div>
                <button onclick="selectService('App Development')" class="w-full mt-4 py-2.5 px-4 bg-slate-800/80 hover:bg-neon-cyan hover:text-obsidian text-slate-300 font-bold rounded-xl text-xs tracking-wider uppercase transition-all duration-300">
                    Enquire For App Dev &rarr;
                </button>
            </div>

            <!-- Service 3: UI/UX Design -->
            <div class="glass glass-glow-amber rounded-3xl p-6 space-y-5 flex flex-col justify-between hover:border-neon-amber/50 transition-all duration-300 group">
                <div class="space-y-4">
                    <div class="w-14 h-14 rounded-2xl bg-neon-amber/10 border border-neon-amber/30 flex items-center justify-center text-neon-amber group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                        </svg>
                    </div>
                    <div class="space-y-2">
                        <span class="text-[10px] font-mono text-neon-amber tracking-widest uppercase">CREATIVE INTERFACES</span>
                        <h3 class="font-sans font-bold text-xl text-white">UI/UX Design</h3>
                        <p class="text-slate-400 text-sm leading-relaxed">
                            User-first wireframing, high-fidelity prototypes, and cyber-organic visual design systems focused on maximizing visitor retention and conversion rates.
                        </p>
                    </div>
                    <ul class="space-y-2 text-xs text-slate-300 pt-2">
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-amber"></span>
                            <span>Figma Wireframes & Interactive Mockups</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-amber"></span>
                            <span>Conversion-Driven User Journeys</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-amber"></span>
                            <span>Modern Dark & Cyber Design Tokens</span>
                        </li>
                    </ul>
                </div>
                <button onclick="selectService('UI/UX Design')" class="w-full mt-4 py-2.5 px-4 bg-slate-800/80 hover:bg-neon-amber hover:text-obsidian text-slate-300 font-bold rounded-xl text-xs tracking-wider uppercase transition-all duration-300">
                    Enquire For UI/UX &rarr;
                </button>
            </div>

            <!-- Service 4: E-Commerce Development -->
            <div class="glass glass-glow-indigo rounded-3xl p-6 space-y-5 flex flex-col justify-between hover:border-neon-indigo/50 transition-all duration-300 group">
                <div class="space-y-4">
                    <div class="w-14 h-14 rounded-2xl bg-neon-indigo/10 border border-neon-indigo/30 flex items-center justify-center text-neon-indigo group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                    </div>
                    <div class="space-y-2">
                        <span class="text-[10px] font-mono text-neon-indigo tracking-widest uppercase">ONLINE STORES</span>
                        <h3 class="font-sans font-bold text-xl text-white">E-Commerce Development</h3>
                        <p class="text-slate-400 text-sm leading-relaxed">
                            Scalable online storefronts with seamless checkout flows, automated inventory management, Stripe/PayPal payment gateways, and order tracking.
                        </p>
                    </div>
                    <ul class="space-y-2 text-xs text-slate-300 pt-2">
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-indigo"></span>
                            <span>Secure Payment Gateway Integration</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-indigo"></span>
                            <span>Automated Order & Inventory System</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-indigo"></span>
                            <span>Optimized One-Page Checkout Flow</span>
                        </li>
                    </ul>
                </div>
                <button onclick="selectService('E-Commerce Website Development')" class="w-full mt-4 py-2.5 px-4 bg-slate-800/80 hover:bg-neon-indigo hover:text-white text-slate-300 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300">
                    Enquire For E-Commerce &rarr;
                </button>
            </div>

            <!-- Service 5: Logo & Graphic Design -->
            <div class="glass glass-glow-cyan rounded-3xl p-6 space-y-5 flex flex-col justify-between hover:border-neon-cyan/50 transition-all duration-300 group">
                <div class="space-y-4">
                    <div class="w-14 h-14 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div class="space-y-2">
                        <span class="text-[10px] font-mono text-neon-cyan tracking-widest uppercase">BRAND IDENTITY</span>
                        <h3 class="font-sans font-bold text-xl text-white">Logo & Graphic Design</h3>
                        <p class="text-slate-400 text-sm leading-relaxed">
                            Distinctive brand logos, vector artwork, social media graphics, and full visual brand identity packages that stand out in crowded markets.
                        </p>
                    </div>
                    <ul class="space-y-2 text-xs text-slate-300 pt-2">
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-cyan"></span>
                            <span>Vector Logo Design & Guidelines</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-cyan"></span>
                            <span>Social Media & Marketing Graphics</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-cyan"></span>
                            <span>Full Brand Identity Style Guides</span>
                        </li>
                    </ul>
                </div>
                <button onclick="selectService('Logo and Graphic Design')" class="w-full mt-4 py-2.5 px-4 bg-slate-800/80 hover:bg-neon-cyan hover:text-obsidian text-slate-300 font-bold rounded-xl text-xs tracking-wider uppercase transition-all duration-300">
                    Enquire For Logo/Branding &rarr;
                </button>
            </div>

            <!-- Service 6: SEO & Digital Marketing -->
            <div class="glass glass-glow-amber rounded-3xl p-6 space-y-5 flex flex-col justify-between hover:border-neon-amber/50 transition-all duration-300 group">
                <div class="space-y-4">
                    <div class="w-14 h-14 rounded-2xl bg-neon-amber/10 border border-neon-amber/30 flex items-center justify-center text-neon-amber group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                    </div>
                    <div class="space-y-2">
                        <span class="text-[10px] font-mono text-neon-amber tracking-widest uppercase">ORGANIC GROWTH</span>
                        <h3 class="font-sans font-bold text-xl text-white">SEO & Digital Marketing</h3>
                        <p class="text-slate-400 text-sm leading-relaxed">
                            Data-driven Search Engine Optimization, technical site audits, keyword strategy, and conversion rate optimization to drive organic traffic.
                        </p>
                    </div>
                    <ul class="space-y-2 text-xs text-slate-300 pt-2">
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-amber"></span>
                            <span>Technical & On-Page SEO Audits</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-amber"></span>
                            <span>High-Intent Keyword Targeting</span>
                        </li>
                        <li class="flex items-center space-x-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-neon-amber"></span>
                            <span>Monthly Performance & Rank Analytics</span>
                        </li>
                    </ul>
                </div>
                <button onclick="selectService('SEO & Digital Marketing')" class="w-full mt-4 py-2.5 px-4 bg-slate-800/80 hover:bg-neon-amber hover:text-obsidian text-slate-300 font-bold rounded-xl text-xs tracking-wider uppercase transition-all duration-300">
                    Enquire For SEO &rarr;
                </button>
            </div>

            <!-- Service 7: Website Maintenance & Support -->
            <div class="glass glass-glow-indigo lg:col-span-3 rounded-3xl p-6 md:p-8 space-y-5 md:flex md:items-center md:justify-between hover:border-neon-indigo/50 transition-all duration-300 group">
                <div class="space-y-4 max-w-2xl">
                    <div class="inline-flex items-center space-x-2 bg-neon-indigo/10 border border-neon-indigo/30 px-3 py-1 rounded-full text-[11px] font-semibold text-neon-indigo tracking-wider uppercase">
                        <span class="w-2 h-2 rounded-full bg-neon-indigo animate-ping"></span>
                        <span>24/7 REASSURANCE & PERFORMANCE</span>
                    </div>
                    <h3 class="font-sans font-bold text-2xl text-white">Website Maintenance & Managed Support</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        Keep your digital assets running flawlessly. We provide continuous server monitoring, security updates, daily automated backups, speed tuning, and emergency technical support.
                    </p>
                    <div class="flex flex-wrap gap-4 text-xs text-slate-300 pt-1">
                        <span class="flex items-center space-x-2"><span class="w-1.5 h-1.5 rounded-full bg-neon-indigo"></span><span>Continuous Uptime Monitoring</span></span>
                        <span class="flex items-center space-x-2"><span class="w-1.5 h-1.5 rounded-full bg-neon-indigo"></span><span>Automated Cloud Backups</span></span>
                        <span class="flex items-center space-x-2"><span class="w-1.5 h-1.5 rounded-full bg-neon-indigo"></span><span>Security Patching & Speed Audits</span></span>
                    </div>
                </div>
                <div class="pt-4 md:pt-0">
                    <button onclick="selectService('Website Maintenance')" class="px-6 py-3 bg-neon-indigo hover:bg-neon-indigo/90 text-white font-bold rounded-xl text-xs tracking-wider uppercase shadow-neon-indigo transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap">
                        Enquire For Maintenance &rarr;
                    </button>
                </div>
            </div>

        </div>
    </div>

    <!-- Technologies Used Ecosystem Section -->
    <div id="technologies" class="space-y-12 pt-8 border-t border-slate-800/80">
        <div class="text-center max-w-3xl mx-auto space-y-4">
            <div class="inline-flex items-center space-x-2 bg-neon-indigo/10 border border-neon-indigo/30 px-3 py-1 rounded-full text-[11px] font-semibold text-neon-indigo tracking-wider uppercase">
                <span>// TECH STACK ECOSYSTEM</span>
            </div>
            <h2 class="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Technologies We Master
            </h2>
            <p class="text-slate-400 text-base leading-relaxed">
                We leverage modern, battle-tested frameworks, cloud infrastructure, AI models, and databases to build high-performance, future-proof digital applications.
            </p>
        </div>

        <!-- 4-Card Technology Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <!-- Tech Card 1: Frontend -->
            <div class="glass glass-glow-cyan rounded-3xl p-6 md:p-8 space-y-5 hover:border-neon-cyan/50 transition-all duration-300 group">
                <div class="flex items-center justify-between">
                    <div class="w-14 h-14 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                    </div>
                    <span class="font-mono text-[10px] text-neon-cyan tracking-widest uppercase">// FRONTEND ECOSYSTEM</span>
                </div>
                
                <div class="space-y-2">
                    <h3 class="font-sans font-bold text-2xl text-white">Frontend Development</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        Responsive, pixel-perfect user interfaces built with modern utility CSS frameworks, reactive JavaScript components, and instant bundlers.
                    </p>
                </div>

                <!-- Technology Badges / Pills -->
                <div class="space-y-2 pt-2 border-t border-slate-800/80">
                    <span class="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">CORE TECHNOLOGIES</span>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">HTML5 / CSS3</span>
                        <span class="px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/40 rounded-lg text-xs font-bold text-neon-cyan">Tailwind CSS</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">JavaScript (ES6+)</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">React.js</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Vue.js</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Vite Bundler</span>
                    </div>
                </div>
            </div>

            <!-- Tech Card 2: Backend & CMS -->
            <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-5 hover:border-neon-indigo/50 transition-all duration-300 group">
                <div class="flex items-center justify-between">
                    <div class="w-14 h-14 rounded-2xl bg-neon-indigo/10 border border-neon-indigo/30 flex items-center justify-center text-neon-indigo group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
                        </svg>
                    </div>
                    <span class="font-mono text-[10px] text-neon-indigo tracking-widest uppercase">// BACKEND & CMS</span>
                </div>
                
                <div class="space-y-2">
                    <h3 class="font-sans font-bold text-2xl text-white">Backend & CMS Platforms</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        Secure, high-concurrency server architectures, RESTful APIs, and customizable content management systems for scale.
                    </p>
                </div>

                <!-- Technology Badges / Pills -->
                <div class="space-y-2 pt-2 border-t border-slate-800/80">
                    <span class="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">CORE TECHNOLOGIES</span>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1 bg-neon-indigo/10 border border-neon-indigo/40 rounded-lg text-xs font-bold text-neon-indigo">PHP 8.2+</span>
                        <span class="px-3 py-1 bg-neon-indigo/10 border border-neon-indigo/40 rounded-lg text-xs font-bold text-neon-indigo">Laravel 10</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Node.js</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Express.js</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">WordPress</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Shopify</span>
                    </div>
                </div>
            </div>

            <!-- Tech Card 3: Database & Caching -->
            <div class="glass glass-glow-amber rounded-3xl p-6 md:p-8 space-y-5 hover:border-neon-amber/50 transition-all duration-300 group">
                <div class="flex items-center justify-between">
                    <div class="w-14 h-14 rounded-2xl bg-neon-amber/10 border border-neon-amber/30 flex items-center justify-center text-neon-amber group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                        </svg>
                    </div>
                    <span class="font-mono text-[10px] text-neon-amber tracking-widest uppercase">// DATA PERSIENCE</span>
                </div>
                
                <div class="space-y-2">
                    <h3 class="font-sans font-bold text-2xl text-white">Database & Caching</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        High-performance relational database structures, memory-speed caching layers, and optimized indexing for zero-latency queries.
                    </p>
                </div>

                <!-- Technology Badges / Pills -->
                <div class="space-y-2 pt-2 border-t border-slate-800/80">
                    <span class="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">CORE TECHNOLOGIES</span>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1 bg-neon-amber/10 border border-neon-amber/40 rounded-lg text-xs font-bold text-neon-amber">MySQL 8.0</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">PostgreSQL</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Redis Cache</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Eloquent ORM</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Automated DB Backups</span>
                    </div>
                </div>
            </div>

            <!-- Tech Card 4: AI & Cloud Infrastructure -->
            <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-5 hover:border-neon-indigo/50 transition-all duration-300 group">
                <div class="flex items-center justify-between">
                    <div class="w-14 h-14 rounded-2xl bg-neon-indigo/10 border border-neon-indigo/30 flex items-center justify-center text-neon-indigo group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.6 15.11a2 2 0 00-1.29.176l-.16.08a2 2 0 00-.83 2.522l.54 1.08a2 2 0 001.789 1.107h12.702a2 2 0 001.789-1.107l.54-1.08a2 2 0 00-.25-2.259zM12 3v9m0 0l-3-3m3 3l3-3" />
                        </svg>
                    </div>
                    <span class="font-mono text-[10px] text-neon-indigo tracking-widest uppercase">// CLOUD & AI INTELLIGENCE</span>
                </div>
                
                <div class="space-y-2">
                    <h3 class="font-sans font-bold text-2xl text-white">AI & Cloud Infrastructure</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        Intelligent AI integrations, scalable cloud hosting, containerized microservices, and Nginx web server configurations.
                    </p>
                </div>

                <!-- Technology Badges / Pills -->
                <div class="space-y-2 pt-2 border-t border-slate-800/80">
                    <span class="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">CORE TECHNOLOGIES</span>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/40 rounded-lg text-xs font-bold text-neon-cyan">OpenAI API</span>
                        <span class="px-3 py-1 bg-neon-indigo/10 border border-neon-indigo/40 rounded-lg text-xs font-bold text-neon-indigo">Docker Containers</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">AWS (Amazon Web Services)</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Google Cloud (GCP)</span>
                        <span class="px-3 py-1 bg-slate-900 border border-slate-700/60 rounded-lg text-xs font-semibold text-slate-200">Nginx Alpine</span>
                    </div>
                </div>
            </div>

        </div>
    </div>
</div>

<!-- Quick Service Enquiry & Contact Section (Full Width Wall-to-Wall, Attached Directly Above Footer) -->
<div id="quick-enquiry" class="relative w-full border-t border-slate-800/80 overflow-hidden shadow-2xl mt-16 mb-0">
    <!-- Translucent Office Whiteboard Team Background Image -->
    <div class="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-65 filter brightness-95 saturate-110" style="background-image: url('/images/office_meeting_bg.jpg');"></div>
    <div class="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/80 to-obsidian/70 pointer-events-none"></div>

    <!-- 2-Column Grid inside max-w-7xl for perfect grid alignment -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
        
        <!-- Left Side: Copy, Badges & Contact Details -->
        <div class="lg:col-span-6 space-y-6">
            <div class="inline-flex items-center space-x-2 bg-neon-indigo/20 border border-neon-indigo/40 px-4 py-1.5 rounded-full text-xs font-semibold text-neon-indigo tracking-wider uppercase backdrop-blur-md">
                <span class="w-2.5 h-2.5 rounded-full bg-neon-indigo animate-ping"></span>
                <span>// COLLABORATIVE STRATEGY</span>
            </div>

            <div class="space-y-4">
                <h2 class="font-sans font-extrabold text-4xl sm:text-5xl tracking-tight text-white leading-tight">
                    Let's Build Something <span class="text-transparent bg-clip-text bg-gradient-to-r from-neon-indigo via-neon-cyan to-neon-amber">Extraordinary</span> Together
                </h2>
                <p class="text-slate-200 text-base leading-relaxed">
                    Our engineering and design teams work directly with you on a clear strategy map. Share your project requirements with us and we'll craft a custom roadmap within 24 hours.
                </p>
            </div>

            <!-- Trust Points & Direct Contact -->
            <div class="space-y-4 pt-4 border-t border-slate-800/80">
                <div class="flex items-center space-x-4 text-sm text-slate-200">
                    <div class="w-10 h-10 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan shrink-0">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <span class="font-bold text-white text-sm block">24-Hour Proposal Turnaround</span>
                        <span class="text-xs text-slate-300">Receive a detailed timeline & itemized quote fast.</span>
                    </div>
                </div>

                <div class="flex items-center space-x-4 text-sm text-slate-200">
                    <div class="w-10 h-10 rounded-xl bg-neon-amber/10 border border-neon-amber/30 flex items-center justify-center text-neon-amber shrink-0">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <div>
                        <span class="font-bold text-white text-sm block">Strict NDA & IP Protection</span>
                        <span class="text-xs text-slate-300">Your ideas and project data are 100% confidential.</span>
                    </div>
                </div>

                <div class="flex items-center space-x-4 text-sm text-slate-200">
                    <div class="w-10 h-10 rounded-xl bg-neon-indigo/10 border border-neon-indigo/30 flex items-center justify-center text-neon-indigo shrink-0">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div>
                        <span class="font-bold text-white text-sm block">Direct Line: admin@infoiga.com</span>
                        <span class="text-xs text-slate-300">Instant developer & architect response.</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Side: Translucent Glass Quote Form Overlay (Compact) -->
        <div class="lg:col-span-6">
            <div class="glass glass-glow-indigo rounded-2xl p-5 md:p-6 space-y-4 border border-slate-700/80 shadow-2xl backdrop-blur-xl bg-slate-900/55">
                <div class="flex items-center justify-between border-b border-slate-800/80 pb-3">
                    <div>
                        <h3 class="font-sans font-bold text-lg text-white">Request a Quick Service Quote</h3>
                        <p class="text-slate-300 text-[11px] mt-0.5">Select a service to pre-fill your inquiry requirements.</p>
                    </div>
                    <span class="font-mono text-[9px] text-neon-cyan uppercase tracking-widest">// INSTANT INQUIRY</span>
                </div>

                <form action="{{ route('enquiry.store') }}" method="POST" class="space-y-3">
                    @csrf
                    <input type="hidden" name="source" value="homepage_quick_enquiry">
                    
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <!-- Name -->
                        <div class="space-y-1">
                            <label for="name" class="block font-mono text-[10px] text-slate-300 uppercase tracking-wider">Your Full Name *</label>
                            <input type="text" id="name" name="name" required placeholder="John Doe" class="w-full px-3 py-2 bg-slate-950/60 border border-slate-700/60 rounded-lg text-white placeholder-slate-400 text-xs focus:outline-none focus:border-neon-indigo focus:ring-1 focus:ring-neon-indigo transition-colors" />
                        </div>

                        <!-- Email -->
                        <div class="space-y-1">
                            <label for="email" class="block font-mono text-[10px] text-slate-300 uppercase tracking-wider">Email Address *</label>
                            <input type="email" id="email" name="email" required placeholder="john@company.com" class="w-full px-3 py-2 bg-slate-950/60 border border-slate-700/60 rounded-lg text-white placeholder-slate-400 text-xs focus:outline-none focus:border-neon-indigo focus:ring-1 focus:ring-neon-indigo transition-colors" />
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <!-- Phone -->
                        <div class="space-y-1">
                            <label for="phone" class="block font-mono text-[10px] text-slate-300 uppercase tracking-wider">Phone Number *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full px-3 py-2 bg-slate-950/60 border border-slate-700/60 rounded-lg text-white placeholder-slate-400 text-xs focus:outline-none focus:border-neon-indigo focus:ring-1 focus:ring-neon-indigo transition-colors" />
                        </div>

                        <!-- Service Category -->
                        <div class="space-y-1">
                            <label for="service_select" class="block font-mono text-[10px] text-slate-300 uppercase tracking-wider">Interested Service *</label>
                            <select id="service_select" name="service" class="w-full px-3 py-2 bg-slate-950/60 border border-slate-700/60 rounded-lg text-white text-xs focus:outline-none focus:border-neon-indigo focus:ring-1 focus:ring-neon-indigo transition-colors">
                                <option value="Website Development">Website Development</option>
                                <option value="App Development">App Development</option>
                                <option value="UI/UX Design">UI/UX Design</option>
                                <option value="E-Commerce Website Development">E-Commerce Website Development</option>
                                <option value="Logo and Graphic Design">Logo and Graphic Design</option>
                                <option value="SEO & Digital Marketing">SEO & Digital Marketing</option>
                                <option value="Website Maintenance">Website Maintenance</option>
                            </select>
                        </div>
                    </div>

                    <!-- Message -->
                    <div class="space-y-1">
                        <label for="message" class="block font-mono text-[10px] text-slate-300 uppercase tracking-wider">Project Details / Message *</label>
                        <textarea id="message" name="message" rows="2" required placeholder="Tell us about your project requirements, goals, or budget timeline..." class="w-full px-3 py-2 bg-slate-950/60 border border-slate-700/60 rounded-lg text-white placeholder-slate-400 text-xs focus:outline-none focus:border-neon-indigo focus:ring-1 focus:ring-neon-indigo transition-colors"></textarea>
                    </div>

                    <!-- Submit Button -->
                    <div class="pt-1">
                        <button type="submit" class="w-full py-2.5 px-5 bg-gradient-to-r from-neon-indigo via-neon-cyan to-neon-indigo text-white font-bold rounded-lg text-xs tracking-wider uppercase shadow-neon-indigo transition-all duration-300 hover:scale-[1.02] active:scale-95">
                            Submit Service Enquiry &rarr;
                        </button>
                    </div>
                </form>
            </div>
        </div>

    </div>
</div>

<script>
    function selectService(serviceName) {
        const select = document.getElementById('service_select');
        const message = document.getElementById('message');
        const enquirySection = document.getElementById('quick-enquiry');

        if (select) {
            for (let option of select.options) {
                if (option.value.toLowerCase().includes(serviceName.toLowerCase()) || serviceName.toLowerCase().includes(option.value.toLowerCase())) {
                    option.selected = true;
                    break;
                }
            }
        }

        if (message && !message.value) {
            message.value = `Hi, I am interested in your ${serviceName} service. Please get back to me with pricing and timeline details.`;
        }

        if (enquirySection) {
            enquirySection.scrollIntoView({ behavior: 'smooth' });
        }
    }
</script>
@endsection
