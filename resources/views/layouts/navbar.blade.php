<header id="main-navbar" class="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#05070D]/45 backdrop-blur-xl transition-all duration-300">
    <nav class="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <!-- Brand Mark -->
        <a href="/" class="flex items-center space-x-2.5 group shrink-0">
            <div class="relative w-8 h-8 flex items-center justify-center">
                <svg class="w-7 h-7 text-neon-indigo" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="12" class="fill-neon-indigo/20 stroke-neon-indigo stroke-[4]" />
                    <circle cx="20" cy="20" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="80" cy="25" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="50" cy="85" r="8" class="fill-neon-amber/20 stroke-neon-amber stroke-[4]" />
                    <path d="M50 38 L20 20 M50 38 L80 25 M50 62 L50 85" class="stroke-neon-indigo/55 stroke-[3]" />
                </svg>
                <div class="absolute inset-0 bg-neon-indigo/25 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span class="font-[family-name:var(--font-display)] font-extrabold text-lg tracking-tight text-white">
                INFO<span class="text-neon-indigo">IGA</span>
            </span>
        </a>

        <!-- Desktop Navigation Links -->
        <div class="hidden md:flex items-center space-x-7">
            <a href="/" class="text-[13px] font-medium transition-colors duration-200 {{ request()->is('/') ? 'text-white' : 'text-slate-400 hover:text-white' }}">
                Home
            </a>
            <a href="/solutions" class="text-[13px] font-medium transition-colors duration-200 {{ request()->is('solutions') ? 'text-white' : 'text-slate-400 hover:text-white' }}">
                Solutions & Pricing
            </a>
            <a href="/case-studies" class="text-[13px] font-medium transition-colors duration-200 {{ request()->is('case-studies') ? 'text-white' : 'text-slate-400 hover:text-white' }}">
                Case Studies
            </a>
            <a href="/about" class="text-[13px] font-medium transition-colors duration-200 {{ request()->is('about') ? 'text-white' : 'text-slate-400 hover:text-white' }}">
                About
            </a>
            <a href="/blog" class="text-[13px] font-medium transition-colors duration-200 {{ request()->is('blog') ? 'text-white' : 'text-slate-400 hover:text-white' }}">
                Blog
            </a>
            @auth
                <a href="/admin" class="text-[13px] font-medium text-neon-cyan hover:text-white transition-colors duration-200">
                    Dashboard
                </a>
            @endauth
        </div>

        <!-- Auth Actions & Resend-style Glass CTA -->
        <div class="hidden md:flex items-center space-x-5">
            @guest
                <a href="/login" class="text-[13px] font-medium text-slate-400 hover:text-white transition-colors duration-200">
                    Log in
                </a>
                <a href="/contact" class="glass-pill px-4 py-2 rounded-xl text-[13px] font-semibold text-white inline-flex items-center gap-1.5">
                    <span>Start a Project</span>
                    <span class="text-slate-400 text-xs">&rarr;</span>
                </a>
            @else
                <form action="{{ route('logout') }}" method="POST" class="inline">
                    @csrf
                    <button type="submit" class="px-4 py-2 rounded-xl text-[13px] font-semibold bg-rose-500/10 border border-rose-500/25 text-rose-400 hover:bg-rose-500/20 transition-colors">
                        Logout
                    </button>
                </form>
            @endguest
        </div>

        <!-- Mobile Menu Button -->
        <button id="mobile-nav-toggle" type="button" aria-label="Toggle Menu" aria-expanded="false" class="md:hidden p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 hover:text-white">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
        </button>
    </nav>

    <!-- Mobile Drawer -->
    <div id="mobile-nav-drawer" class="hidden md:hidden border-t border-white/[0.06] bg-[#05070D]/95 backdrop-blur-2xl px-4 py-5 space-y-3">
        <div class="flex flex-col space-y-2.5 text-sm">
            <a href="/" class="py-1.5 {{ request()->is('/') ? 'text-white font-semibold' : 'text-slate-400' }}">Home</a>
            <a href="/solutions" class="py-1.5 {{ request()->is('solutions') ? 'text-white font-semibold' : 'text-slate-400' }}">Solutions & Pricing</a>
            <a href="/case-studies" class="py-1.5 {{ request()->is('case-studies') ? 'text-white font-semibold' : 'text-slate-400' }}">Case Studies</a>
            <a href="/about" class="py-1.5 {{ request()->is('about') ? 'text-white font-semibold' : 'text-slate-400' }}">About</a>
            <a href="/blog" class="py-1.5 {{ request()->is('blog') ? 'text-white font-semibold' : 'text-slate-400' }}">Blog</a>
            @auth
                <a href="/admin" class="py-1.5 text-neon-cyan">Dashboard</a>
            @endauth
        </div>
        <div class="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
            @guest
                <a href="/login" class="text-sm text-slate-400 hover:text-white">Log in</a>
                <a href="/contact" class="glass-pill px-4 py-2 rounded-xl text-xs font-semibold text-white">Start a Project &rarr;</a>
            @else
                <form action="{{ route('logout') }}" method="POST" class="w-full">
                    @csrf
                    <button type="submit" class="w-full py-2 rounded-xl text-xs font-semibold bg-rose-500/10 border border-rose-500/25 text-rose-400">
                        Logout
                    </button>
                </form>
            @endguest
        </div>
    </div>
</header>
