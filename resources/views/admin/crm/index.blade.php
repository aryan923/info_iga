@extends('layouts.admin')

@section('title', 'CRM Settings // Secured Node')

@section('content')
<div class="space-y-12">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-slate-900 pb-6">
        <div class="space-y-1">
            <span class="font-mono text-xs text-neon-cyan font-bold tracking-widest uppercase">// SECURED CLIENT ENVIRONMENT</span>
            <h1 class="font-sans font-extrabold text-3xl text-white">CRM & Settings</h1>
        </div>
    </div>

    <!-- Settings Form Section -->
    <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6 max-w-4xl">
        <div class="border-b border-slate-800/80 pb-4">
            <h3 class="font-sans font-bold text-lg text-white tracking-wide uppercase">Global Website Settings</h3>
            <span class="text-xs text-slate-400 font-mono">// UPDATE DYNAMIC SITE FIELDS</span>
        </div>

        <form action="{{ route('crm.update') }}" method="POST" class="space-y-6">
            @csrf

            <!-- Site Name -->
            <div class="space-y-1">
                <label for="site_name" class="text-xs text-slate-400 font-mono uppercase">Website Name</label>
                <input type="text" id="site_name" name="site_name" value="{{ $settings['site_name'] }}" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Contact Email -->
                <div class="space-y-1">
                    <label for="contact_email" class="text-xs text-slate-400 font-mono uppercase">Contact Email</label>
                    <input type="email" id="contact_email" name="contact_email" value="{{ $settings['contact_email'] }}" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
                </div>

                <!-- Contact Phone -->
                <div class="space-y-1">
                    <label for="contact_phone" class="text-xs text-slate-400 font-mono uppercase">Contact Phone</label>
                    <input type="text" id="contact_phone" name="contact_phone" value="{{ $settings['contact_phone'] }}" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
                </div>
            </div>

            <!-- Contact Address -->
            <div class="space-y-1">
                <label for="contact_address" class="text-xs text-slate-400 font-mono uppercase">Contact Address</label>
                <input type="text" id="contact_address" name="contact_address" value="{{ $settings['contact_address'] }}" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
            </div>

            <!-- Footer Copyright Text -->
            <div class="space-y-1">
                <label for="footer_text" class="text-xs text-slate-400 font-mono uppercase">Footer Copyright Text</label>
                <textarea id="footer_text" name="footer_text" rows="3" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200 font-mono leading-relaxed">{{ $settings['footer_text'] }}</textarea>
            </div>

            <!-- Global Pagination Limit -->
            <div class="space-y-1">
                <label for="per_page" class="text-xs text-slate-400 font-mono uppercase">Global Pagination (Items Per Page)</label>
                <input type="number" id="per_page" name="per_page" min="1" max="500" value="{{ $settings['per_page'] }}" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
                <span class="text-[11px] text-slate-500 font-mono">// Controls items per page across all administrative tables & listings</span>
            </div>

            <div class="pt-4 flex items-center space-x-4">
                <button type="submit" class="px-6 py-3 bg-neon-cyan text-obsidian font-bold tracking-wider rounded-xl shadow-neon-cyan transition-all duration-300 hover:scale-105 active:scale-95 uppercase text-xs">
                    Apply & Update Settings
                </button>
            </div>
        </form>
    </div>
</div>
@endsection
