@extends('layouts.app')

@section('title', 'Initial Admin Setup')

@section('content')
<div class="bg-[#F8FAFC] px-4 md:px-8 min-h-[75vh] flex items-center justify-center py-12">
    <div class="w-full max-w-md clean-card rounded-3xl p-7 md:p-8 space-y-6">
        <div class="text-center space-y-2 border-b border-slate-200 pb-5">
            <div class="flex justify-center">
                <svg class="w-10 h-10 text-[#2563EB]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="12" class="fill-[#EFF6FF] stroke-[#2563EB] stroke-[5]" />
                    <circle cx="20" cy="20" r="8" class="fill-[#EFF6FF] stroke-[#0F172A] stroke-[5]" />
                    <circle cx="80" cy="25" r="8" class="fill-[#EFF6FF] stroke-[#2563EB] stroke-[5]" />
                    <circle cx="50" cy="85" r="8" class="fill-[#EFF6FF] stroke-[#0F172A] stroke-[5]" />
                    <path d="M50 38 L20 20 M50 38 L80 25 M50 62 L50 85" class="stroke-slate-400 stroke-[3.5]" />
                </svg>
            </div>
            <h1 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">Create Admin Account</h1>
            <span class="font-mono text-[11px] text-[#2563EB] font-semibold tracking-wide block">One-Time SSH Verified Setup</span>
        </div>

        @if ($errors->any())
            <div class="bg-rose-50 border border-rose-200 rounded-xl p-4 text-xs text-rose-700 space-y-1">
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
                <label for="name" class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Full Name</label>
                <input type="text" name="name" id="name" required value="{{ old('name') }}" placeholder="Alex Rivera"
                    class="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#2563EB] transition-colors">
            </div>

            <div class="space-y-1.5">
                <label for="email" class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Admin Email</label>
                <input type="email" name="email" id="email" required value="{{ old('email') }}" placeholder="you@infoiga.com"
                    class="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#2563EB] transition-colors">
            </div>

            <div class="space-y-1.5">
                <label for="password" class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Password (10+ chars, mixed case &amp; number)</label>
                <input type="password" name="password" id="password" required
                    class="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] transition-colors">
            </div>

            <div class="space-y-1.5">
                <label for="password_confirmation" class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Confirm Password</label>
                <input type="password" name="password_confirmation" id="password_confirmation" required
                    class="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] transition-colors">
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono text-xs font-semibold tracking-wider uppercase shadow-sm transition-all cursor-pointer">
                Provision Admin &rarr;
            </button>
        </form>
    </div>
</div>
@endsection
