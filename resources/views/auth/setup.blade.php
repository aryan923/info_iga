@extends('layouts.app')

@section('title', 'Initial Admin Setup')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 min-h-[75vh] flex items-center justify-center py-12">
    <div data-reveal="hero" class="w-full max-w-md glass-panel glass-glow-indigo rounded-3xl p-7 md:p-8 space-y-6 relative overflow-hidden">
        <div class="absolute -top-16 -right-16 w-40 h-40 bg-sky-500/15 rounded-full blur-[70px] pointer-events-none"></div>

        <div class="text-center space-y-2 border-b border-white/[0.07] pb-5">
            <div class="flex justify-center">
                <svg class="w-11 h-11 text-sky-400" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="12" class="fill-sky-400/20 stroke-sky-400 stroke-[4]" />
                    <circle cx="20" cy="20" r="8" class="fill-sky-300/20 stroke-sky-300 stroke-[4]" />
                    <circle cx="80" cy="25" r="8" class="fill-sky-400/20 stroke-sky-400 stroke-[4]" />
                    <circle cx="50" cy="85" r="8" class="fill-sky-500/20 stroke-sky-500 stroke-[4]" />
                    <path d="M50 38 L20 20 M50 38 L80 25 M50 62 L50 85" class="stroke-sky-400/60 stroke-[3]" />
                </svg>
            </div>
            <h1 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">Create Admin Account</h1>
            <span class="font-mono text-[11px] text-sky-300 tracking-wide block">One-Time SSH Verified Setup</span>
        </div>

        @if ($errors->any())
            <div class="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 text-xs text-rose-400 space-y-1">
                @foreach ($errors->all() as $error)
                    <div class="flex items-center space-x-2">
                        <span class="font-bold">&times;</span>
                        <span class="font-mono">{{ $error }}</span>
                    </div>
                @endforeach
            </div>
        @endif

        <form action="{{ $actionUrl }}" method="POST" class="space-y-4">
            @csrf

            <div class="space-y-1.5">
                <label for="name" class="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Full Name</label>
                <input type="text" name="name" id="name" required value="{{ old('name') }}" placeholder="Alex Rivera"
                    class="w-full bg-[#000000]/80 border border-white/[0.09] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition-colors">
            </div>

            <div class="space-y-1.5">
                <label for="email" class="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Admin Email</label>
                <input type="email" name="email" id="email" required value="{{ old('email') }}" placeholder="you@infoiga.com"
                    class="w-full bg-[#000000]/80 border border-white/[0.09] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition-colors">
            </div>

            <div class="space-y-1.5">
                <label for="password" class="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Password (10+ chars, mixed case &amp; number)</label>
                <input type="password" name="password" id="password" required
                    class="w-full bg-[#000000]/80 border border-white/[0.09] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors">
            </div>

            <div class="space-y-1.5">
                <label for="password_confirmation" class="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Confirm Password</label>
                <input type="password" name="password_confirmation" id="password_confirmation" required
                    class="w-full bg-[#000000]/80 border border-white/[0.09] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors">
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-neon-indigo hover:bg-sky-500 text-white font-mono text-xs font-semibold tracking-wider uppercase shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
                Provision Admin &rarr;
            </button>
        </form>
    </div>
</div>
@endsection
