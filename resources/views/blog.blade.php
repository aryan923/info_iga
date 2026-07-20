@extends('layouts.app')

@section('title', 'Cyber Insights Blog')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
    <!-- Header -->
    <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center space-x-2 bg-neon-indigo/10 border border-neon-indigo/30 px-3 py-1 rounded-full text-xs font-semibold text-neon-indigo tracking-wider uppercase">
            <span>BLOG // EASY-TO-READ GUIDES</span>
        </div>
        <h1 class="font-sans font-extrabold text-4xl sm:text-5xl text-white">Cyber Insights</h1>
        <p class="text-slate-400">
            Plain-English guides, coding tips, and design ideas. Learn how we make websites faster, more secure, and visually interactive.
        </p>
    </div>

    <!-- Blog Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <!-- Post 1 -->
        <article class="glass glass-glow-indigo rounded-2xl p-6 flex flex-col justify-between hover:border-neon-indigo/50 transition-all duration-300">
            <div class="space-y-4">
                <!-- Mini Infographic: Laravel Dockerization -->
                <div class="bg-obsidian border border-slate-900 rounded-xl p-4 flex items-center justify-center h-32">
                    <svg class="w-full h-full" viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="10" y="25" width="45" height="30" rx="6" class="fill-neon-indigo/10 stroke-neon-indigo stroke-[1.5]" />
                        <text x="32.5" y="43" text-anchor="middle" fill="#A5B4FC" class="font-mono text-[9px]">VITE</text>
                        
                        <line x1="55" y1="40" x2="90" y2="40" class="stroke-neon-cyan/50 stroke-[1.5] animate-cyber-flow" />

                        <rect x="90" y="20" width="100" height="40" rx="8" class="fill-neon-cyan/10 stroke-neon-cyan stroke-[1.5]" />
                        <text x="140" y="44" text-anchor="middle" fill="#22D3EE" class="font-mono text-[9px]">WEBSITE ENGINE (PHP)</text>
                    </svg>
                </div>
                
                <span class="font-mono text-[10px] text-neon-indigo tracking-widest uppercase font-bold">// DOCKER CONTAINERS</span>
                <h3 class="font-sans font-bold text-xl text-white hover:text-neon-cyan transition-colors duration-200">
                    How Docker Speeds Up Development
                </h3>
                <p class="text-slate-400 text-xs leading-relaxed">
                    A clear guide to setting up PHP, Nginx servers, and Docker containers to make your website launch faster and run reliably.
                </p>
            </div>
            <div class="pt-6 flex justify-between items-center text-xs">
                <span class="text-slate-500">July 20, 2026</span>
                <span class="text-neon-cyan hover:underline cursor-pointer">Read Guide &rarr;</span>
            </div>
        </article>

        <!-- Post 2 -->
        <article class="glass glass-glow-cyan rounded-2xl p-6 flex flex-col justify-between hover:border-neon-cyan/50 transition-all duration-300">
            <div class="space-y-4">
                <!-- Mini Infographic: Nginx Caching -->
                <div class="bg-obsidian border border-slate-900 rounded-xl p-4 flex items-center justify-center h-32">
                    <svg class="w-full h-full" viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="40" r="16" class="fill-neon-cyan/10 stroke-neon-cyan stroke-[1.5]" />
                        <text x="50" y="43" text-anchor="middle" fill="#67E8F9" class="font-mono text-[9px]">SERVER</text>

                        <!-- Loop flow -->
                        <path d="M 66 40 Q 100 20 134 40 T 150 40" fill="none" class="stroke-neon-amber/50 stroke-[1.5] animate-cyber-flow" />

                        <circle cx="150" cy="40" r="16" class="fill-neon-amber/10 stroke-neon-amber stroke-[1.5]" />
                        <text x="150" y="43" text-anchor="middle" fill="#FDE047" class="font-mono text-[9px]">CACHE</text>
                    </svg>
                </div>

                <span class="font-mono text-[10px] text-neon-cyan tracking-widest uppercase font-bold">// PAGE LOAD SPEED</span>
                <h3 class="font-sans font-bold text-xl text-white hover:text-neon-cyan transition-colors duration-200">
                    Making Websites Load Instantly with Nginx Caching
                </h3>
                <p class="text-slate-400 text-xs leading-relaxed">
                    How setting up Nginx caching keeps your server from slowing down under heavy traffic, making your page loading speed near-instant.
                </p>
            </div>
            <div class="pt-6 flex justify-between items-center text-xs">
                <span class="text-slate-500">July 18, 2026</span>
                <span class="text-neon-cyan hover:underline cursor-pointer">Read Guide &rarr;</span>
            </div>
        </article>

        <!-- Post 3 -->
        <article class="glass glass-glow-amber rounded-2xl p-6 flex flex-col justify-between hover:border-neon-amber/50 transition-all duration-300">
            <div class="space-y-4">
                <!-- Mini Infographic: High-Contrast Visuals -->
                <div class="bg-obsidian border border-slate-900 rounded-xl p-4 flex items-center justify-center h-32">
                    <div class="flex space-x-3 items-center justify-center">
                        <div class="w-8 h-8 rounded-full bg-neon-indigo shadow-neon-indigo animate-pulse-slow"></div>
                        <div class="w-8 h-8 rounded-full bg-neon-cyan shadow-neon-cyan"></div>
                        <div class="w-8 h-8 rounded-full bg-neon-amber shadow-neon-amber animate-pulse-slow"></div>
                    </div>
                </div>

                <span class="font-mono text-[10px] text-neon-amber tracking-widest uppercase font-bold">// VISUAL UX DESIGN</span>
                <h3 class="font-sans font-bold text-xl text-white hover:text-neon-cyan transition-colors duration-200">
                    Why High-Contrast Visual Designs Keep Visitors Longer
                </h3>
                <p class="text-slate-400 text-xs leading-relaxed">
                    How clean typography, sleek dark modes, and glowing design features hold user attention, keeping people on your website up to 40% longer.
                </p>
            </div>
            <div class="pt-6 flex justify-between items-center text-xs">
                <span class="text-slate-500">July 15, 2026</span>
                <span class="text-neon-cyan hover:underline cursor-pointer">Read Guide &rarr;</span>
            </div>
        </article>

    </div>
</div>
@endsection
