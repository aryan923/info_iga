@extends('layouts.admin')

@section('title', 'Admin Dashboard // Secured Node')

@section('content')
<div class="space-y-12">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-slate-900 pb-6">
        <div class="space-y-1">
            <span class="font-mono text-xs text-neon-cyan font-bold tracking-widest uppercase">// SECURED CLIENT ENVIRONMENT</span>
            <h1 class="font-sans font-extrabold text-3xl text-white">System Overview</h1>
        </div>

        <div class="flex items-center space-x-4">
            <span class="text-xs text-slate-400 font-mono">Authenticated as: <strong class="text-white">{{ auth()->user()->name }}</strong></span>
        </div>
    </div>

    <!-- Metrics Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        <!-- Total Enquiries -->
        <div class="glass glass-glow-cyan rounded-2xl p-5 space-y-4">
            <span class="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Total Enquiries</span>
            <div class="flex items-baseline space-x-2">
                <span class="text-3xl font-mono font-bold text-white">{{ $enquiriesCount }}</span>
                <span class="text-xs text-neon-cyan font-mono">// RECEIVED</span>
            </div>
            <div class="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div class="bg-neon-cyan h-full w-full"></div>
            </div>
        </div>

        <!-- Total Blog Posts -->
        <div class="glass glass-glow-indigo rounded-2xl p-5 space-y-4">
            <span class="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Blog Posts</span>
            <div class="flex items-baseline space-x-2">
                <span class="text-3xl font-mono font-bold text-white">{{ $blogsCount }}</span>
                <span class="text-xs text-neon-indigo font-mono">// PUBLISHED</span>
            </div>
            <div class="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div class="bg-neon-indigo h-full w-full"></div>
            </div>
        </div>

        <!-- CPU Load -->
        <div class="glass glass-glow-indigo rounded-2xl p-5 space-y-4">
            <span class="text-[10px] text-slate-500 font-mono tracking-wider uppercase">CPU Ingestion Load</span>
            <div class="flex items-baseline space-x-2">
                <span class="text-3xl font-mono font-bold text-white">12.4%</span>
                <span class="text-xs text-emerald-400 font-mono">// STABLE</span>
            </div>
            <div class="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div class="bg-neon-indigo h-full w-[12.4%]"></div>
            </div>
        </div>

        <!-- Memory Allocation -->
        <div class="glass glass-glow-cyan rounded-2xl p-5 space-y-4">
            <span class="text-[10px] text-slate-500 font-mono tracking-wider uppercase">RAM Buffer Utilized</span>
            <div class="flex items-baseline space-x-2">
                <span class="text-3xl font-mono font-bold text-white">41.8%</span>
                <span class="text-xs text-emerald-400 font-mono">// NORMAL</span>
            </div>
            <div class="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div class="bg-neon-cyan h-full w-[41.8%]"></div>
            </div>
        </div>

        <!-- Database Latency -->
        <div class="glass glass-glow-amber rounded-2xl p-5 space-y-4">
            <span class="text-[10px] text-slate-500 font-mono tracking-wider uppercase">MySQL Latency</span>
            <div class="flex items-baseline space-x-2">
                <span class="text-3xl font-mono font-bold text-white">4.2ms</span>
                <span class="text-xs text-emerald-400 font-mono">// EXCELLENT</span>
            </div>
            <div class="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div class="bg-neon-amber h-full w-[5%]"></div>
            </div>
        </div>

        <!-- Uptime -->
        <div class="glass glass-glow-indigo rounded-2xl p-5 space-y-4">
            <span class="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Node Uptime</span>
            <div class="flex items-baseline space-x-2">
                <span class="text-3xl font-mono font-bold text-white">14d 6h</span>
                <span class="text-xs text-emerald-400 font-mono">// ONLINE</span>
            </div>
            <div class="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div class="bg-neon-indigo h-full w-full"></div>
            </div>
        </div>
    </div>

    <!-- Recent Enquiries & Active Containers & Logs Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Recent Enquiries -->
        <div class="lg:col-span-2 glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6">
            <div class="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <h3 class="font-sans font-bold text-lg text-white tracking-wide uppercase">Recent Enquiries</h3>
                <a href="{{ route('admin.enquiries') }}" class="text-xs text-neon-cyan hover:underline font-mono">// VIEW ALL</a>
            </div>
            
            <div class="space-y-4">
                @forelse($recentEnquiries as $enquiry)
                    <div class="border-b border-slate-900 pb-4 last:border-b-0 last:pb-0 space-y-2">
                        <div class="flex items-center justify-between">
                            <span class="font-bold text-white text-sm">{{ $enquiry->name }}</span>
                            <span class="text-[10px] text-slate-400 font-mono">{{ $enquiry->created_at->diffForHumans() }}</span>
                        </div>
                        <div class="flex space-x-4 text-xs font-mono">
                            <span class="text-neon-cyan">{{ $enquiry->email }}</span>
                            <span class="text-slate-400">{{ $enquiry->phone }}</span>
                            <span class="px-2 py-0.5 rounded text-[9px] bg-neon-indigo/10 text-neon-indigo">{{ $enquiry->source }}</span>
                        </div>
                        <p class="text-xs text-slate-300 leading-relaxed font-sans">{{ $enquiry->message }}</p>
                    </div>
                @empty
                    <div class="py-8 text-center text-slate-500 font-mono uppercase tracking-wider">
                        // No enquiries received yet
                    </div>
                @endforelse
            </div>
        </div>

        <!-- Right Side: Server logs & status -->
        <div class="space-y-8">
            <!-- Active Containers -->
            <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6">
                <h3 class="font-sans font-bold text-lg text-white tracking-wide uppercase border-b border-slate-800/80 pb-4">Active Containers</h3>
                
                <div class="space-y-3 font-mono text-xs">
                    <div class="flex items-center justify-between">
                        <span class="text-slate-200">info_iga_web</span>
                        <span class="text-emerald-400">● RUNNING</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-slate-200">info_iga_app</span>
                        <span class="text-emerald-400">● RUNNING</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-slate-200">info_iga_db</span>
                        <span class="text-emerald-400">● RUNNING</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-slate-200">info_iga_mailpit</span>
                        <span class="text-emerald-400">● RUNNING</span>
                    </div>
                </div>
            </div>

            <!-- Server Logs -->
            <div class="glass glass-glow-cyan rounded-3xl p-6 md:p-8 space-y-6">
                <h3 class="font-sans font-bold text-lg text-white tracking-wide uppercase border-b border-slate-800/80 pb-4">Live System Log</h3>
                
                <div class="bg-obsidian border border-slate-900 rounded-2xl p-4 font-mono text-[10px] text-slate-400 space-y-2 h-44 overflow-y-auto leading-relaxed scrollbar-thin">
                    <div>[2026-07-20 07:34:43] info_iga_app: database connected.</div>
                    <div>[2026-07-20 07:34:44] info_iga_db: seeded admin credentials.</div>
                    <div>[2026-07-20 07:35:18] info_iga_app: routing session decrypter node.</div>
                    <div class="text-neon-cyan">[2026-07-20 07:35:21] info_iga_app: session initialized for: {{ auth()->user()->email }}</div>
                    <div class="text-emerald-400">[2026-07-20 07:35:22] system: all services optimal.</div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
