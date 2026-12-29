<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>@yield('title', 'Admin Dashboard') | Infographic Agency</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- Vite Assets -->
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-obsidian text-slate-100 min-h-screen flex antialiased selection:bg-neon-indigo selection:text-white relative">
    <!-- Ambient glowing backgrounds -->
    <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-indigo/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-cyan/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>

    <!-- Sidebar Navigation -->
    <aside class="w-64 min-h-screen border-r border-slate-900 bg-obsidian/85 backdrop-blur-md flex flex-col p-6 space-y-8 z-10 shrink-0">
        <!-- Logo -->
        <a href="/" class="flex items-center space-x-3 group">
            <div class="relative w-8 h-8 flex items-center justify-center">
                <svg class="w-6 h-6 text-neon-indigo" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="12" class="fill-neon-indigo/20 stroke-neon-indigo stroke-[4]" />
                    <circle cx="20" cy="20" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="80" cy="25" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="50" cy="85" r="8" class="fill-neon-amber/20 stroke-neon-amber stroke-[4]" />
                    <path d="M50 38 L20 20 M50 38 L80 25 M50 62 L50 85" class="stroke-neon-indigo/50 stroke-[3]" />
                </svg>
            </div>
            <span class="font-sans font-extrabold text-lg tracking-tight text-white group-hover:text-neon-cyan transition-colors">
                INFO<span class="text-neon-indigo">IGA</span>
            </span>
        </a>

        <!-- Sidebar Navigation List -->
        <nav class="flex-grow space-y-1">
            <span class="text-[10px] text-slate-500 font-mono tracking-wider uppercase block mb-3">// NAVIGATION</span>
            
            <!-- Overview -->
            <a href="{{ route('admin.dashboard') }}" class="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-sans font-medium transition-all {{ request()->routeIs('admin.dashboard') ? 'bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/20 shadow-[0_0_12px_rgba(34,211,238,0.1)]' : 'text-slate-400 hover:text-white hover:bg-slate-900/40' }}">
                <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                <span>Overview</span>
            </a>

            <!-- Enquiries -->
            @if(auth()->user()->hasRole('admin') || auth()->user()->hasPermission('view_enquiries'))
                <a href="{{ route('admin.enquiries') }}" class="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-sans font-medium transition-all {{ request()->routeIs('admin.enquiries') ? 'bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/20 shadow-[0_0_12px_rgba(34,211,238,0.1)]' : 'text-slate-400 hover:text-white hover:bg-slate-900/40' }}">
                    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
                    <span>Enquiries</span>
                </a>
            @endif

            <!-- Blog -->
            @if(auth()->user()->hasRole('admin') || auth()->user()->hasPermission('view_blogs'))
                <a href="{{ route('blog.index') }}" class="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-sans font-medium transition-all {{ request()->routeIs('blog.*') ? 'bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/20 shadow-[0_0_12px_rgba(34,211,238,0.1)]' : 'text-slate-400 hover:text-white hover:bg-slate-900/40' }}">
                    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 012 2v8a2 2 0 01-2 2h-3l-2-2H8"></path></svg>
                    <span>Blog Posts</span>
                </a>
            @endif

            <!-- CRM -->
            @if(auth()->user()->hasRole('admin') || auth()->user()->hasPermission('view_settings'))
                <a href="{{ route('crm.index') }}" class="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-sans font-medium transition-all {{ request()->routeIs('crm.*') ? 'bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/20 shadow-[0_0_12px_rgba(34,211,238,0.1)]' : 'text-slate-400 hover:text-white hover:bg-slate-900/40' }}">
                    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
                    <span>CRM Settings</span>
                </a>
            @endif

            <!-- Access Control (RBAC) -->
            @if(auth()->user()->hasRole('admin'))
                <a href="{{ route('admin.access.index') }}" class="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-sans font-medium transition-all {{ request()->routeIs('admin.access.*') ? 'bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/20 shadow-[0_0_12px_rgba(34,211,238,0.1)]' : 'text-slate-400 hover:text-white hover:bg-slate-900/40' }}">
                    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                    <span>Access Control</span>
                </a>
            @endif
        </nav>

        <!-- Footer / Session Status -->
        <div class="pt-4 border-t border-slate-900 space-y-4">
            <div class="flex items-center space-x-3">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)] animate-pulse"></span>
                <span class="text-xs text-slate-400 font-mono tracking-wider">// SECURE NODE</span>
            </div>
            
            <form action="{{ route('logout') }}" method="POST" class="w-full">
                @csrf
                <button type="submit" class="w-full py-2 bg-rose-600/10 hover:bg-rose-600/20 text-rose-500 border border-rose-500/20 rounded-xl text-xs font-mono tracking-wider transition-all duration-200 uppercase">
                    LOGOUT
                </button>
            </form>
        </div>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-grow p-8 md:p-12 overflow-y-auto z-10 w-full">
        <!-- Toast Notifications -->
        @if(session('success'))
            <div class="mb-8 p-4 glass glass-glow-cyan border-neon-cyan/20 text-neon-cyan rounded-2xl flex items-center justify-between font-mono text-xs">
                <span>{{ session('success') }}</span>
                <button onclick="this.parentElement.remove()" class="text-slate-400 hover:text-white">&times;</button>
            </div>
        @endif

        <div class="max-w-7xl mx-auto">
            @yield('content')
        </div>
    </main>
</body>
</html>
