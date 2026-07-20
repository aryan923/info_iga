<header class="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
    <nav class="max-w-7xl mx-auto glass glass-glow-indigo rounded-2xl px-6 py-4 flex items-center justify-between transition-all duration-300">
        <!-- Logo -->
        <a href="/" class="flex items-center space-x-3 group">
            <div class="relative w-10 h-10 flex items-center justify-center">
                <!-- Glowing Organic SVG Node Connection -->
                <svg class="w-8 h-8 text-neon-indigo" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="12" class="fill-neon-indigo/20 stroke-neon-indigo stroke-[4]" />
                    <circle cx="20" cy="20" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="80" cy="25" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="50" cy="85" r="8" class="fill-neon-amber/20 stroke-neon-amber stroke-[4]" />
                    <path d="M50 38 L20 20 M50 38 L80 25 M50 62 L50 85" class="stroke-neon-indigo/50 stroke-[3]" />
                </svg>
                <div class="absolute inset-0 bg-neon-indigo/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span class="font-sans font-extrabold text-xl tracking-tight text-white group-hover:text-neon-cyan transition-colors duration-300">
                INFO<span class="text-neon-indigo">IGA</span>
            </span>
        </a>

        <!-- Navigation Links -->
        <div class="hidden md:flex items-center space-x-8">
            <a href="/" class="font-sans text-sm font-semibold tracking-wider transition-colors duration-300 {{ request()->is('/') ? 'text-neon-cyan border-b-2 border-neon-cyan pb-1' : 'text-slate-300 hover:text-white' }}">
                HOME
            </a>
            <a href="/about" class="font-sans text-sm font-semibold tracking-wider transition-colors duration-300 {{ request()->is('about') ? 'text-neon-cyan border-b-2 border-neon-cyan pb-1' : 'text-slate-300 hover:text-white' }}">
                ABOUT
            </a>
            <a href="/solutions" class="font-sans text-sm font-semibold tracking-wider transition-colors duration-300 {{ request()->is('solutions') ? 'text-neon-cyan border-b-2 border-neon-cyan pb-1' : 'text-slate-300 hover:text-white' }}">
                SOLUTIONS
            </a>
            <a href="/case-studies" class="font-sans text-sm font-semibold tracking-wider transition-colors duration-300 {{ request()->is('case-studies') ? 'text-neon-cyan border-b-2 border-neon-cyan pb-1' : 'text-slate-300 hover:text-white' }}">
                CASE STUDIES
            </a>
            <a href="/blog" class="font-sans text-sm font-semibold tracking-wider transition-colors duration-300 {{ request()->is('blog') ? 'text-neon-cyan border-b-2 border-neon-cyan pb-1' : 'text-slate-300 hover:text-white' }}">
                BLOG
            </a>
            @auth
                <a href="/admin" class="font-sans text-sm font-semibold tracking-wider transition-colors duration-300 {{ request()->is('admin') ? 'text-neon-cyan border-b-2 border-neon-cyan pb-1' : 'text-slate-300 hover:text-white' }}">
                    DASHBOARD
                </a>
            @endauth
        </div>

        <!-- Auth Actions / CTA Button -->
        <div class="flex items-center space-x-6">
            @guest
                <a href="/login" class="font-sans text-sm font-semibold tracking-wider text-slate-300 hover:text-white transition-colors duration-200">
                    LOGIN
                </a>
                <a href="/contact" class="px-5 py-2.5 rounded-xl text-sm font-bold tracking-wider transition-all duration-300 {{ request()->is('contact') ? 'bg-neon-cyan text-obsidian shadow-neon-cyan' : 'bg-neon-indigo hover:bg-neon-indigo/90 text-white shadow-neon-indigo' }} hover:scale-105 active:scale-95">
                    CONTACT US
                </a>
            @else
                <form action="{{ route('logout') }}" method="POST" class="inline">
                    @csrf
                    <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold tracking-wider transition-all duration-300 bg-rose-600/10 border border-rose-500/30 text-rose-500 hover:bg-rose-500/20 hover:scale-105 active:scale-95">
                        LOGOUT
                    </button>
                </form>
            @endguest
        </div>
    </nav>
</header>
