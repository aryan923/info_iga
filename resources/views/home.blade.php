@extends('layouts.app')

@section('title', 'Fast, Interactive Infographic Websites')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
    <!-- Hero Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
            <div class="inline-flex items-center space-x-2 bg-neon-indigo/10 border border-neon-indigo/30 px-3 py-1.5 rounded-full text-xs font-semibold text-neon-indigo tracking-wider uppercase">
                <span class="w-2 h-2 rounded-full bg-neon-indigo animate-ping"></span>
                <span>SYSTEM STATUS: ACTIVE // UPDATED LIVE</span>
            </div>
            <h1 class="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
                We Build Beautiful, <span class="text-transparent bg-clip-text bg-gradient-to-r from-neon-indigo via-neon-cyan to-neon-amber">Fast Websites</span> That Grow Your Business
            </h1>
            <p class="text-slate-400 text-lg max-w-xl">
                We create stunning, interactive websites that explain what you do at a glance. By combining clean design with high-performance coding, we turn casual visitors into loyal customers.
            </p>
            <div class="flex flex-wrap gap-4 pt-4">
                <a href="/contact" class="px-6 py-3 bg-neon-indigo hover:bg-neon-indigo/90 text-white rounded-xl font-bold tracking-wide shadow-neon-indigo transition-all duration-300 hover:scale-105 active:scale-95">
                    Launch ROI Estimator
                </a>
                <a href="/solutions" class="px-6 py-3 border border-slate-700 hover:border-neon-cyan/50 text-slate-300 hover:text-white rounded-xl font-semibold tracking-wide transition-all duration-300">
                    Explore Ecosystem Map &rarr;
                </a>
            </div>
        </div>

        <!-- The Hero Data Hook: Interactive Animated Funnel -->
        <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-40 h-40 bg-neon-cyan/10 rounded-full blur-[80px] pointer-events-none"></div>
            
            <div class="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <h3 class="font-sans font-bold text-lg text-white tracking-wide uppercase">Interactive Customer Journey</h3>
                <span class="font-mono text-xs text-neon-cyan uppercase tracking-widest">// LIVE STATISTICS</span>
            </div>

            <!-- Animated Funnel SVG Graphic -->
            <div class="flex justify-center py-4">
                <svg class="w-full max-w-sm h-64" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Funnel Layer 1 (Traffic Ingest) -->
                    <path d="M10 20 H290 L240 70 H60 Z" class="fill-neon-indigo/10 stroke-neon-indigo stroke-[2]" />
                    <text x="150" y="45" text-anchor="middle" fill="#A5B4FC" class="font-sans font-bold text-xs uppercase tracking-widest">Website Visitors</text>

                    <!-- Funnel Layer 2 (Processing/Optimization) -->
                    <path d="M68 85 H232 L190 135 H110 Z" class="fill-neon-cyan/10 stroke-neon-cyan stroke-[2]" />
                    <text x="150" y="110" text-anchor="middle" fill="#67E8F9" class="font-sans font-bold text-xs uppercase tracking-widest">Speed Optimization</text>

                    <!-- Funnel Layer 3 (Conversions) -->
                    <path d="M116 150 H184 L160 200 H140 Z" class="fill-neon-amber/10 stroke-neon-amber stroke-[2]" />
                    <text x="150" y="175" text-anchor="middle" fill="#FDE047" class="font-sans font-bold text-xs uppercase tracking-widest">Sales & Enquiries</text>

                    <!-- Animated flow lines inside the funnel -->
                    <line x1="150" y1="20" x2="150" y2="220" class="stroke-neon-cyan/60 stroke-[2] animate-cyber-flow" />
                    <line x1="100" y1="20" x2="145" y2="210" class="stroke-neon-indigo/40 stroke-[1.5] animate-cyber-flow" />
                    <line x1="200" y1="20" x2="155" y2="210" class="stroke-neon-amber/40 stroke-[1.5] animate-cyber-flow" />
                </svg>
            </div>

            <!-- Ticker Stats -->
            <div class="grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-6 text-center">
                <div class="space-y-1">
                    <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Total Visitors</span>
                    <div id="live-visits" class="font-mono text-lg md:text-xl font-bold text-neon-cyan">2,481,209</div>
                </div>
                <div class="space-y-1">
                    <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Loading Speed</span>
                    <div id="live-load" class="font-mono text-lg md:text-xl font-bold text-neon-amber">420ms</div>
                </div>
                <div class="space-y-1">
                    <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Goal Conversions</span>
                    <div id="live-conversions" class="font-mono text-lg md:text-xl font-bold text-neon-indigo">54,821</div>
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
</div>
@endsection
