@extends('layouts.app')

@section('title', 'Web Solutions & Pricing')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
    <!-- Header -->
    <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center space-x-2 bg-neon-cyan/10 border border-neon-cyan/30 px-3 py-1 rounded-full text-xs font-semibold text-neon-cyan tracking-wider uppercase">
            <span>SOLUTIONS // HOW WE BUILD</span>
        </div>
        <h1 class="font-sans font-extrabold text-4xl sm:text-5xl text-white">How Your Website Works</h1>
        <p class="text-slate-400">
            Click on any of the cards in the diagram below to inspect how we connect your website's front-end design, back-end code, and databases together.
        </p>
    </div>

    <!-- The Diagram Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        <!-- Interactive Node Selection Block (SVG representation) -->
        <div class="lg:col-span-2 glass glass-glow-indigo rounded-3xl p-6 space-y-8">
            <h3 class="font-sans font-bold text-lg text-white tracking-wide uppercase">Interactive Web Layout</h3>
            
            <div class="relative flex flex-col md:flex-row items-center justify-around gap-8 min-h-[300px] border border-slate-900 bg-obsidian/50 rounded-2xl p-8 overflow-hidden">
                <!-- Glowing pipeline backgrounds -->
                <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.02)_0%,transparent_70%)] pointer-events-none"></div>

                <!-- Connectors SVG overlay -->
                <svg class="absolute inset-0 w-full h-full hidden md:block pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Flow lines from Node 1 to Node 2 to Node 3 -->
                    <path d="M 120 120 Q 220 80 320 120 T 520 120" fill="none" class="stroke-neon-indigo/20 stroke-[3]" />
                    <path d="M 120 120 Q 220 80 320 120 T 520 120" fill="none" class="stroke-neon-cyan/60 stroke-[2] animate-cyber-flow" />
                </svg>

                <!-- Node 1: Client Front-End -->
                <div class="eco-node w-36 h-36 rounded-2xl bg-surface border border-neon-indigo shadow-neon-indigo flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all duration-300 hover:scale-105"
                     data-name="Front-End Design"
                     data-desc="What your customers see. A beautiful, easy-to-use visual interface styled with Tailwind CSS and compiled with Vite. It features smooth graphics to keep users on your pages longer.">
                    <div class="w-10 h-10 rounded-lg bg-neon-indigo/10 flex items-center justify-center text-neon-indigo mb-2">
                        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <span class="font-sans font-bold text-xs text-white">01 // VISUAL DESIGN</span>
                    <span class="font-mono text-[10px] text-slate-500">TAILWIND + VITE</span>
                </div>

                <!-- Node 2: Computation Controller -->
                <div class="eco-node w-36 h-36 rounded-2xl bg-surface border border-slate-800 flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all duration-300 hover:scale-105"
                     data-name="Back-End Controller"
                     data-desc="The brains of your site. Powered by the reliable Laravel framework, this handles routes, user login, checkouts, and processes form entries instantly.">
                    <div class="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center text-neon-cyan mb-2">
                        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                    </div>
                    <span class="font-sans font-bold text-xs text-white">02 // SERVER SYSTEM</span>
                    <span class="font-mono text-[10px] text-slate-500">LARAVEL ENGINE</span>
                </div>

                <!-- Node 3: Cloud & DB Automation -->
                <div class="eco-node w-36 h-36 rounded-2xl bg-surface border border-slate-800 flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all duration-300 hover:scale-105"
                     data-name="Secure Database"
                     data-desc="Where your data is saved. We use a secure MySQL database to safely store user accounts, product information, and transaction histories.">
                    <div class="w-10 h-10 rounded-lg bg-neon-amber/10 flex items-center justify-center text-neon-amber mb-2">
                        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                        </svg>
                    </div>
                    <span class="font-sans font-bold text-xs text-white">03 // SAFE STORAGE</span>
                    <span class="font-mono text-[10px] text-slate-500">MYSQL 8.0 STORAGE</span>
                </div>
            </div>
        </div>

        <!-- Detail Panel -->
        <div class="glass glass-glow-cyan rounded-3xl p-6 lg:p-8 space-y-6 lg:sticky lg:top-28">
            <div class="border-b border-slate-800/80 pb-4">
                <span class="font-mono text-xs text-neon-cyan uppercase tracking-widest">// SYSTEM STATUS</span>
                <h3 id="eco-details-title" class="font-sans font-bold text-2xl text-white mt-1">Front-End Design</h3>
            </div>
            
            <p id="eco-details-desc" class="text-slate-400 text-sm leading-relaxed">
                What your customers see. A beautiful, easy-to-use visual interface styled with Tailwind CSS and compiled with Vite. It features smooth graphics to keep users on your pages longer.
            </p>

            <div class="space-y-4 pt-4 border-t border-slate-800/80">
                <div class="flex justify-between items-center text-xs">
                    <span class="text-slate-500 font-mono">CONNECTION HEALTH</span>
                    <span class="text-emerald-400 font-bold tracking-wider">// OPTIMAL</span>
                </div>
                <div class="flex justify-between items-center text-xs">
                    <span class="text-slate-500 font-mono">ENCRYPTION TYPE</span>
                    <span class="text-white font-mono">SSL / HTTPS SECURED</span>
                </div>
                <div class="flex justify-between items-center text-xs">
                    <span class="text-slate-500 font-mono">SPEED REDUCTION</span>
                    <span class="text-neon-cyan font-bold font-mono">-64.2% Load Time</span>
                </div>
            </div>
        </div>
    </div>

    <!-- Pricing Section -->
    <div class="space-y-12 pt-12 border-t border-slate-900">
        <div class="text-center max-w-3xl mx-auto space-y-4">
            <div class="inline-flex items-center space-x-2 bg-neon-amber/10 border border-neon-amber/30 px-3 py-1 rounded-full text-xs font-semibold text-neon-amber tracking-wider uppercase">
                <span>OUR PRODUCTS // PRICING PLANS</span>
            </div>
            <h2 class="font-sans font-bold text-3xl sm:text-4xl text-white">Choose Your Web Solution</h2>
            <p class="text-slate-400">
                Transparent flat-rate pricing. Select a website category that best fits your goals and business size.
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Plan 1: Infographic Website -->
            <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
                <div class="space-y-6">
                    <div class="space-y-2">
                        <span class="font-mono text-xs text-neon-indigo tracking-widest uppercase font-bold">// STUNNING PRESENTATION</span>
                        <h3 class="font-sans font-bold text-2xl text-white">Infographic Site</h3>
                        <p class="text-slate-400 text-xs leading-relaxed">
                            A highly visual website perfect for explaining complex ideas, services, or data directly to your clients.
                        </p>
                    </div>
                    
                    <div class="border-t border-slate-800/80 pt-4 space-y-2 text-xs text-slate-300">
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-indigo">&checkmark;</span>
                            <span>Up to 10 Interactive Pages</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-indigo">&checkmark;</span>
                            <span>Custom SVG Graphics & Animations</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-indigo">&checkmark;</span>
                            <span>Tailwind CSS & Laravel Backend</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-indigo">&checkmark;</span>
                            <span>100% Mobile & SEO Optimized</span>
                        </div>
                    </div>
                </div>

                <div class="mt-8 pt-4 border-t border-slate-800/80 space-y-4">
                    <div class="flex items-baseline space-x-2">
                        <span class="font-sans font-black text-4xl text-white">$2,499</span>
                        <span class="text-xs text-slate-500 font-mono">one-time cost</span>
                    </div>
                    <a href="/contact?package=infographic" class="block w-full py-3 bg-neon-indigo text-center font-bold tracking-wider rounded-xl shadow-neon-indigo transition-all duration-300 hover:scale-105 active:scale-95 uppercase text-xs text-white">
                        Order Visual Site
                    </a>
                </div>
            </div>

            <!-- Plan 2: E-Commerce WooCommerce -->
            <div class="glass glass-glow-cyan rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group border-2 border-neon-cyan/30">
                <div class="absolute -top-3 -right-3 bg-neon-cyan text-obsidian px-6 py-1 rotate-12 text-[10px] font-mono font-bold uppercase tracking-widest">
                    Most Popular
                </div>
                <div class="space-y-6">
                    <div class="space-y-2">
                        <span class="font-mono text-xs text-neon-cyan tracking-widest uppercase font-bold">// SECURE E-COMMERCE</span>
                        <h3 class="font-sans font-bold text-2xl text-white">WooCommerce Shop</h3>
                        <p class="text-slate-400 text-xs leading-relaxed">
                            A complete online store built on WooCommerce. Optimized to process secure payments and handle product catalogs with ease.
                        </p>
                    </div>

                    <div class="border-t border-slate-800/80 pt-4 space-y-2 text-xs text-slate-300">
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-cyan">&checkmark;</span>
                            <span>WooCommerce Setup & Configuration</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-cyan">&checkmark;</span>
                            <span>Payment Gateway Integration</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-cyan">&checkmark;</span>
                            <span>Product Catalog & Checkout Funnel</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-cyan">&checkmark;</span>
                            <span>Super-Fast Page Speed Settings</span>
                        </div>
                    </div>
                </div>

                <div class="mt-8 pt-4 border-t border-slate-800/80 space-y-4">
                    <div class="flex items-baseline space-x-2">
                        <span class="font-sans font-black text-4xl text-white">$4,999</span>
                        <span class="text-xs text-slate-500 font-mono">one-time cost</span>
                    </div>
                    <a href="/contact?package=ecommerce" class="block w-full py-3 bg-neon-cyan text-center font-bold tracking-wider rounded-xl shadow-neon-cyan transition-all duration-300 hover:scale-105 active:scale-95 uppercase text-xs text-obsidian">
                        Launch Store Node
                    </a>
                </div>
            </div>

            <!-- Plan 3: Custom React + Node/Laravel App -->
            <div class="glass glass-glow-amber rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
                <div class="space-y-6">
                    <div class="space-y-2">
                        <span class="font-mono text-xs text-neon-amber tracking-widest uppercase font-bold">// BESPOKE APPLICATION</span>
                        <h3 class="font-sans font-bold text-2xl text-white">Custom Web App</h3>
                        <p class="text-slate-400 text-xs leading-relaxed">
                            For custom projects requiring complex user databases, React front-ends, Node/Laravel APIs, and cloud hosting.
                        </p>
                    </div>

                    <div class="border-t border-slate-800/80 pt-4 space-y-2 text-xs text-slate-300">
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-amber">&checkmark;</span>
                            <span>React.js / Next.js Front-End Client</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-amber">&checkmark;</span>
                            <span>Laravel / Node.js API Server</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-amber">&checkmark;</span>
                            <span>Dockerized Autoscaling Setup</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-neon-amber">&checkmark;</span>
                            <span>Custom Cloud DB & Cache Design</span>
                        </div>
                    </div>
                </div>

                <div class="mt-8 pt-4 border-t border-slate-800/80 space-y-4">
                    <div class="flex items-baseline space-x-2">
                        <span class="font-sans font-black text-4xl text-white">$9,999</span>
                        <span class="text-xs text-slate-500 font-mono">one-time cost</span>
                    </div>
                    <a href="/contact?package=custom" class="block w-full py-3 bg-neon-amber text-center font-bold tracking-wider rounded-xl shadow-neon-amber transition-all duration-300 hover:scale-105 active:scale-95 uppercase text-xs text-obsidian">
                        Initialize App Build
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
