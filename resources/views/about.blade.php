@extends('layouts.app')

@section('title', 'Our Story in Numbers')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
    <!-- Header -->
    <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center space-x-2 bg-neon-cyan/10 border border-neon-cyan/30 px-3 py-1 rounded-full text-xs font-semibold text-neon-cyan tracking-wider uppercase">
            <span>ABOUT // CYBER-ORGANIC TEAM</span>
        </div>
        <h1 class="font-sans font-extrabold text-4xl sm:text-5xl text-white">Our Story in Numbers</h1>
        <p class="text-slate-400">
            We build high-performance website setups. Instead of boring corporate speech, we prove our growth and capability using real, transparent numbers.
        </p>
    </div>

    <!-- Timeline Infographic -->
    <div class="space-y-12">
        <h2 class="font-sans font-bold text-2xl sm:text-3xl text-white text-center">Our Progress Over Time</h2>
        
        <div class="relative border-l border-slate-800 max-w-3xl mx-auto pl-8 space-y-12">
            <!-- Timeline Item 1 -->
            <div class="relative">
                <div class="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-obsidian border-4 border-neon-indigo shadow-neon-indigo flex items-center justify-center"></div>
                <div class="space-y-2">
                    <span class="font-mono text-xs text-neon-indigo font-bold tracking-widest">// PHASE 01 // 2024</span>
                    <h3 class="font-sans font-bold text-xl text-white">Our Launch & Foundation</h3>
                    <p class="text-slate-400 text-sm max-w-xl">
                        Founded with a simple mission: to fix slow, hard-to-understand sites. We built our basic containerized setups using Docker and Laravel frameworks.
                    </p>
                    <div class="flex space-x-4 pt-2">
                        <span class="font-mono text-xs text-slate-500">Servers Active: <strong class="text-white">12</strong></span>
                        <span class="font-mono text-xs text-slate-500">Average Load Time: <strong class="text-white">850ms</strong></span>
                    </div>
                </div>
            </div>

            <!-- Timeline Item 2 -->
            <div class="relative">
                <div class="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-obsidian border-4 border-neon-cyan shadow-neon-cyan flex items-center justify-center"></div>
                <div class="space-y-2">
                    <span class="font-mono text-xs text-neon-cyan font-bold tracking-widest">// PHASE 02 // 2025</span>
                    <h3 class="font-sans font-bold text-xl text-white">Speed & Scaling Boost</h3>
                    <p class="text-slate-400 text-sm max-w-xl">
                        Pioneered Nginx reverse-proxy cache solutions. We cut page load times in half and reinforced database security for higher traffic volumes.
                    </p>
                    <div class="flex space-x-4 pt-2">
                        <span class="font-mono text-xs text-slate-500">Servers Active: <strong class="text-white">85</strong></span>
                        <span class="font-mono text-xs text-slate-500">Average Load Time: <strong class="text-white">410ms</strong></span>
                    </div>
                </div>
            </div>

            <!-- Timeline Item 3 -->
            <div class="relative">
                <div class="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-obsidian border-4 border-neon-amber shadow-neon-amber flex items-center justify-center"></div>
                <div class="space-y-2">
                    <span class="font-mono text-xs text-neon-amber font-bold tracking-widest">// PHASE 03 // 2026</span>
                    <h3 class="font-sans font-bold text-xl text-white">Interactive Visual Designs</h3>
                    <p class="text-slate-400 text-sm max-w-xl">
                        Designed our first lightweight, interactive SVG infographics. We replaced long paragraphs of boring content with clear, dynamic web graphics.
                    </p>
                    <div class="flex space-x-4 pt-2">
                        <span class="font-mono text-xs text-slate-500">Servers Active: <strong class="text-white">412+</strong></span>
                        <span class="font-mono text-xs text-slate-500">Average Load Time: <strong class="text-white">180ms</strong></span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Tech Stack Matrix -->
    <div class="space-y-12">
        <div class="text-center space-y-4">
            <h2 class="font-sans font-bold text-2xl sm:text-3xl text-white">Our Professional Tech Stack Matrix</h2>
            <p class="text-slate-400 max-w-xl mx-auto text-sm">
                Hover over the cards below to check the components we use to keep your project running.
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Front End Component -->
            <div class="glass glass-glow-indigo rounded-2xl p-6 space-y-6 relative overflow-hidden">
                <div class="absolute top-0 right-0 w-24 h-24 bg-neon-indigo/5 rounded-full blur-[40px]"></div>
                <div class="flex items-center justify-between">
                    <h3 class="font-sans font-bold text-lg text-white">Design & Front-End</h3>
                    <span class="font-mono text-xs text-neon-indigo">// FRONT-END</span>
                </div>
                
                <div class="space-y-4">
                    <div class="flex justify-between items-center border-b border-slate-800 pb-2">
                        <span class="font-mono text-sm text-slate-300">Tailwind CSS</span>
                        <span class="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Active v4</span>
                    </div>
                    <div class="flex justify-between items-center border-b border-slate-800 pb-2">
                        <span class="font-mono text-sm text-slate-300">Vite Compiler</span>
                        <span class="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Running</span>
                    </div>
                    <div class="flex justify-between items-center pb-2">
                        <span class="font-mono text-sm text-slate-300">Vanilla JS (ES6)</span>
                        <span class="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Optimized</span>
                    </div>
                </div>
            </div>

            <!-- Back End Component -->
            <div class="glass glass-glow-cyan rounded-2xl p-6 space-y-6 relative overflow-hidden">
                <div class="absolute top-0 right-0 w-24 h-24 bg-neon-cyan/5 rounded-full blur-[40px]"></div>
                <div class="flex items-center justify-between">
                    <h3 class="font-sans font-bold text-lg text-white">Back-End Coding</h3>
                    <span class="font-mono text-xs text-neon-cyan">// BACK-END</span>
                </div>

                <div class="space-y-4">
                    <div class="flex justify-between items-center border-b border-slate-800 pb-2">
                        <span class="font-mono text-sm text-slate-300">PHP Core</span>
                        <span class="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Active v8.2</span>
                    </div>
                    <div class="flex justify-between items-center border-b border-slate-800 pb-2">
                        <span class="font-mono text-sm text-slate-300">Laravel Framework</span>
                        <span class="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Active v10.x</span>
                    </div>
                    <div class="flex justify-between items-center pb-2">
                        <span class="font-mono text-sm text-slate-300">Composer Engine</span>
                        <span class="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Synced</span>
                    </div>
                </div>
            </div>

            <!-- Infrastructure Component -->
            <div class="glass glass-glow-amber rounded-2xl p-6 space-y-6 relative overflow-hidden">
                <div class="absolute top-0 right-0 w-24 h-24 bg-neon-amber/5 rounded-full blur-[40px]"></div>
                <div class="flex items-center justify-between">
                    <h3 class="font-sans font-bold text-lg text-white">Servers & Security</h3>
                    <span class="font-mono text-xs text-neon-amber">// DEVOPS</span>
                </div>

                <div class="space-y-4">
                    <div class="flex justify-between items-center border-b border-slate-800 pb-2">
                        <span class="font-mono text-sm text-slate-300">Docker & Compose</span>
                        <span class="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Multi-Container</span>
                    </div>
                    <div class="flex justify-between items-center border-b border-slate-800 pb-2">
                        <span class="font-mono text-sm text-slate-300">Nginx Web Server</span>
                        <span class="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Proxied</span>
                    </div>
                    <div class="flex justify-between items-center pb-2">
                        <span class="font-mono text-sm text-slate-300">MySQL & phpMyAdmin</span>
                        <span class="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Port 33066/8080</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
