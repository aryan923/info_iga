@extends('layouts.app')

@section('title', 'Success Stories')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
    <!-- Header -->
    <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center space-x-2 bg-neon-amber/10 border border-neon-amber/30 px-3 py-1 rounded-full text-xs font-semibold text-neon-amber tracking-wider uppercase">
            <span>CASE STUDIES // CLIENT SUCCESS</span>
        </div>
        <h1 class="font-sans font-extrabold text-4xl sm:text-5xl text-white">Our Success Stories</h1>
        <p class="text-slate-400">
            See the results. Below are visual breakdowns showing how we optimized loading speeds and checkout funnels for our clients.
        </p>
    </div>

    <!-- Case Study 1 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-b border-slate-900 pb-16">
        <div class="space-y-6">
            <span class="font-mono text-xs text-neon-indigo tracking-widest uppercase font-bold">// CASE STUDY #01</span>
            <h2 class="font-sans font-bold text-3xl text-white">SaaS Dashboard Speed Boost</h2>
            <p class="text-slate-400 text-sm">
                A popular dashboard application was losing users because pages loaded too slowly. By cleaning up their code, optimizing database queries with Laravel, and setting up fast Nginx caching, we slashed loading times.
            </p>
            <div class="grid grid-cols-2 gap-4">
                <div class="glass p-4 rounded-xl border-l-4 border-l-rose-500">
                    <span class="text-xs text-slate-500 font-mono block">BEFORE OPTIMIZATION</span>
                    <strong class="text-2xl text-rose-500 font-mono block">2.8 Seconds</strong>
                </div>
                <div class="glass p-4 rounded-xl border-l-4 border-l-emerald-500">
                    <span class="text-xs text-slate-500 font-mono block">AFTER OPTIMIZATION</span>
                    <strong class="text-2xl text-emerald-500 font-mono block">350 Milliseconds</strong>
                </div>
            </div>
        </div>

        <!-- Before/After Load Time Chart -->
        <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6">
            <h3 class="font-sans font-bold text-sm text-white tracking-widest uppercase text-center">// Loading Performance Comparison</h3>
            
            <div class="space-y-6">
                <!-- Before Bar -->
                <div class="space-y-2">
                    <div class="flex justify-between text-xs font-mono">
                        <span class="text-rose-500">Before Speed</span>
                        <span class="text-rose-500">2.8s</span>
                    </div>
                    <div class="w-full h-8 bg-slate-900 rounded-lg overflow-hidden border border-slate-800">
                        <div class="bg-rose-500/80 h-full w-[100%] rounded-l-md shadow-[0_0_10px_rgba(239,68,68,0.4)]"></div>
                    </div>
                </div>

                <!-- After Bar -->
                <div class="space-y-2">
                    <div class="flex justify-between text-xs font-mono">
                        <span class="text-emerald-400">After Speed (Nginx + Cache)</span>
                        <span class="text-emerald-400">0.35s (-87.5%)</span>
                    </div>
                    <div class="w-full h-8 bg-slate-900 rounded-lg overflow-hidden border border-slate-800">
                        <div class="bg-emerald-500/80 h-full w-[12.5%] rounded-l-md shadow-[0_0_10px_rgba(16,185,129,0.4)]"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Case Study 2 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6 lg:order-2">
            <span class="font-mono text-xs text-neon-cyan tracking-widest uppercase font-bold">// CASE STUDY #02</span>
            <h2 class="font-sans font-bold text-3xl text-white">E-Commerce Checkout Funnel</h2>
            <p class="text-slate-400 text-sm">
                An online store selling organic goods suffered from low checkout rates due to a slow, confusing payment page. By designing beautiful product layouts with micro-animations using Tailwind CSS, we increased checkout completion rates.
            </p>
            <div class="grid grid-cols-2 gap-4">
                <div class="glass p-4 rounded-xl border-l-4 border-l-rose-500">
                    <span class="text-xs text-slate-500 font-mono block">BEFORE CONVERSION</span>
                    <strong class="text-2xl text-rose-500 font-mono block">1.2% Ratio</strong>
                </div>
                <div class="glass p-4 rounded-xl border-l-4 border-l-emerald-500">
                    <span class="text-xs text-slate-500 font-mono block">AFTER CONVERSION</span>
                    <strong class="text-2xl text-emerald-500 font-mono block">4.8% Ratio</strong>
                </div>
            </div>
        </div>

        <!-- Before/After Conversion Funnel Chart -->
        <div class="glass glass-glow-cyan rounded-3xl p-6 md:p-8 space-y-6 lg:order-1">
            <h3 class="font-sans font-bold text-sm text-white tracking-widest uppercase text-center">// checkout completion rate</h3>

            <div class="flex items-end justify-center space-x-12 h-48 pt-6">
                <!-- Before Bar -->
                <div class="flex flex-col items-center space-y-2 h-full justify-end">
                    <span class="font-mono text-xs text-rose-500">1.2%</span>
                    <div class="w-16 bg-rose-500/20 border border-rose-500/40 rounded-t-lg shadow-inner" style="height: 25%;"></div>
                    <span class="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Legacy Shop</span>
                </div>

                <!-- After Bar -->
                <div class="flex flex-col items-center space-y-2 h-full justify-end">
                    <span class="font-mono text-xs text-emerald-400 font-bold">4.8% (+300%)</span>
                    <div class="w-16 bg-emerald-500/30 border border-emerald-500/60 rounded-t-lg shadow-[0_0_15px_rgba(16,185,129,0.3)]" style="height: 100%;"></div>
                    <span class="text-[10px] text-slate-400 font-mono uppercase tracking-widest">Optimized Shop</span>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
