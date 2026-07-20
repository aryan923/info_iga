@extends('layouts.app')

@section('title', 'System Access Port // Login')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 min-h-[70vh] flex items-center justify-center">
    <!-- Login Card -->
    <div class="w-full max-w-md glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden">
        <div class="absolute top-0 right-0 w-32 h-32 bg-neon-indigo/10 rounded-full blur-[60px] pointer-events-none"></div>
        
        <div class="text-center space-y-2 border-b border-slate-800/80 pb-4">
            <div class="flex justify-center">
                <svg class="w-12 h-12 text-neon-indigo" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="12" class="fill-neon-indigo/20 stroke-neon-indigo stroke-[4]" />
                    <circle cx="20" cy="20" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="80" cy="25" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="50" cy="85" r="8" class="fill-neon-amber/20 stroke-neon-amber stroke-[4]" />
                    <path d="M50 38 L20 20 M50 38 L80 25 M50 62 L50 85" class="stroke-neon-indigo/50 stroke-[3] animate-cyber-flow" />
                </svg>
            </div>
            <h1 class="font-sans font-extrabold text-2xl text-white">System Access Port</h1>
            <span class="font-mono text-xs text-neon-cyan uppercase tracking-widest">// SECURED LOGIN NODE</span>
        </div>

        <!-- Errors Block -->
        @if ($errors->any())
            <div class="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 text-xs text-rose-500 space-y-1">
                @foreach ($errors->all() as $error)
                    <div class="flex items-center space-x-2">
                        <span class="font-bold">&times;</span>
                        <span class="font-mono">{{ $error }}</span>
                    </div>
                @endforeach
            </div>
        @endif

        <!-- Login Form -->
        <form action="/login" method="POST" class="space-y-4">
            @csrf
            
            <div class="space-y-1">
                <label for="email" class="text-xs text-slate-400 font-mono uppercase">Access Port Email</label>
                <input type="email" name="email" id="email" required value="{{ old('email') }}" 
                    class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-indigo transition-colors duration-200">
            </div>

            <div class="space-y-1">
                <div class="flex justify-between items-center">
                    <label for="password" class="text-xs text-slate-400 font-mono uppercase">Key Phrase (Password)</label>
                </div>
                <input type="password" name="password" id="password" required 
                    class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-indigo transition-colors duration-200">
            </div>

            <button type="submit" class="w-full py-3 bg-neon-indigo hover:bg-neon-indigo/90 text-white font-bold tracking-wider rounded-xl shadow-neon-indigo transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] uppercase text-xs">
                Decrypt Key & Establish Session
            </button>
        </form>
    </div>
</div>
@endsection
