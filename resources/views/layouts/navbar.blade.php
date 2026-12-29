<header id="main-navbar" class="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-black/55 backdrop-blur-xl transition-all duration-300">
    <nav class="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <!-- Brand Mark -->
        <a href="/" class="flex items-center space-x-2.5 group shrink-0">
            <div class="relative w-8 h-8 flex items-center justify-center">
                <svg class="w-7 h-7 text-sky-400" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="12" class="fill-sky-400/20 stroke-sky-400 stroke-[4]" />
                    <circle cx="20" cy="20" r="8" class="fill-sky-300/20 stroke-sky-300 stroke-[4]" />
                    <circle cx="80" cy="25" r="8" class="fill-sky-400/20 stroke-sky-400 stroke-[4]" />
                    <circle cx="50" cy="85" r="8" class="fill-sky-500/20 stroke-sky-500 stroke-[4]" />
                    <path d="M50 38 L20 20 M50 38 L80 25 M50 62 L50 85" class="stroke-sky-400/60 stroke-[3]" />
                </svg>
                <div class="absolute inset-0 bg-sky-400/25 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span class="font-[family-name:var(--font-display)] font-extrabold text-lg tracking-tight text-white">
                INFO<span class="text-sky-400">IGA</span>
            </span>
        </a>

        <!-- Desktop Navigation Links with Hover Dropdowns -->
        <div class="hidden md:flex items-center space-x-6 lg:space-x-7">
            <!-- Services Dropdown -->
            <div class="relative group py-2">
                <a href="/#services" class="inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-200 {{ request()->is('services/*') ? 'text-white' : 'text-slate-400 group-hover:text-white' }}">
                    <span>Services</span>
                    <svg class="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </a>
                <div class="absolute left-0 top-full pt-2 w-72 opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                    <div class="rounded-2xl border border-white/[0.1] bg-[#04060B]/95 backdrop-blur-2xl p-2 shadow-[0_24px_60px_rgba(0,0,0,0.95)] space-y-0.5">
                        <a href="/services/website-development" class="block px-3.5 py-2.5 rounded-xl hover:bg-white/[0.05] transition-colors">
                            <div class="text-xs font-semibold text-white">Website Development</div>
                            <div class="text-[11px] text-slate-400">Sub-400ms Laravel &amp; Tailwind builds</div>
                        </a>
                        <a href="/services/ecommerce-development" class="block px-3.5 py-2.5 rounded-xl hover:bg-white/[0.05] transition-colors">
                            <div class="text-xs font-semibold text-white">E-Commerce &amp; Storefronts</div>
                            <div class="text-[11px] text-slate-400">Catalogs, checkouts &amp; inventory ops</div>
                        </a>
                        <a href="/services/mvp-ai-development" class="block px-3.5 py-2.5 rounded-xl hover:bg-white/[0.05] transition-colors">
                            <div class="text-xs font-semibold text-white">MVP &amp; AI Systems</div>
                            <div class="text-[11px] text-slate-400">Custom web apps, APIs &amp; automation</div>
                        </a>
                        <a href="/services/ui-ux-design" class="block px-3.5 py-2.5 rounded-xl hover:bg-white/[0.05] transition-colors">
                            <div class="text-xs font-semibold text-white">Interactive UI/UX &amp; Motion</div>
                            <div class="text-[11px] text-slate-400">GSAP choreography &amp; Three.js WebGL</div>
                        </a>
                        <a href="/services/seo-performance" class="block px-3.5 py-2.5 rounded-xl hover:bg-white/[0.05] transition-colors">
                            <div class="text-xs font-semibold text-white">Technical SEO &amp; Speed</div>
                            <div class="text-[11px] text-slate-400">Core Web Vitals, schema &amp; caching</div>
                        </a>
                        <a href="/services/website-maintenance" class="block px-3.5 py-2.5 rounded-xl hover:bg-white/[0.05] transition-colors">
                            <div class="text-xs font-semibold text-white">Maintenance &amp; Care</div>
                            <div class="text-[11px] text-slate-400">Backups, patches &amp; ongoing updates</div>
                        </a>
                    </div>
                </div>
            </div>

            <!-- Industries Dropdown -->
            <div class="relative group py-2">
                <a href="/#industries" class="inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-200 {{ request()->is('industries/*') ? 'text-white' : 'text-slate-400 group-hover:text-white' }}">
                    <span>Industries</span>
                    <svg class="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </a>
                <div class="absolute left-0 top-full pt-2 w-60 opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                    <div class="rounded-2xl border border-white/[0.1] bg-[#04060B]/95 backdrop-blur-2xl p-2 shadow-[0_24px_60px_rgba(0,0,0,0.95)] space-y-0.5">
                        <a href="/industries/startups" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">SaaS &amp; Startups</a>
                        <a href="/industries/ecommerce" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">E-Commerce &amp; Retail</a>
                        <a href="/industries/healthcare" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">Healthcare &amp; Clinics</a>
                        <a href="/industries/finance" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">Finance &amp; FinTech</a>
                        <a href="/industries/real-estate" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">Real Estate &amp; Property</a>
                        <a href="/industries/education" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">Education &amp; Travel</a>
                    </div>
                </div>
            </div>

            <a href="/solutions" class="text-[13px] font-medium transition-colors duration-200 {{ request()->is('solutions') ? 'text-white' : 'text-slate-400 hover:text-white' }}">
                Solutions &amp; Pricing
            </a>

            <a href="/case-studies" class="text-[13px] font-medium transition-colors duration-200 {{ request()->is('case-studies') ? 'text-white' : 'text-slate-400 hover:text-white' }}">
                Case Studies
            </a>

            <!-- Company Dropdown -->
            <div class="relative group py-2">
                <a href="/about" class="inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-200 {{ request()->is('about', 'blog*') ? 'text-white' : 'text-slate-400 group-hover:text-white' }}">
                    <span>Company</span>
                    <svg class="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </a>
                <div class="absolute left-0 top-full pt-2 w-56 opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                    <div class="rounded-2xl border border-white/[0.1] bg-[#04060B]/95 backdrop-blur-2xl p-2 shadow-[0_24px_60px_rgba(0,0,0,0.95)] space-y-0.5">
                        <a href="/about" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">About Us</a>
                        <a href="/#process" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">How We Ship</a>
                        <a href="/blog" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">Engineering Blog</a>
                        <a href="/#faq" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.05]">FAQs</a>
                        <a href="/contact" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-sky-400 hover:text-white hover:bg-white/[0.05]">ROI Calculator &amp; Contact</a>
                    </div>
                </div>
            </div>

            @auth
                <a href="/admin" class="text-[13px] font-medium text-sky-400 hover:text-white transition-colors duration-200">
                    Dashboard
                </a>
            @endauth
        </div>

        <!-- Auth Actions & Glass CTA -->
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
                    <button type="submit" class="px-4 py-2 rounded-xl text-[13px] font-semibold bg-rose-500/10 border border-rose-500/25 text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer">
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
    <div id="mobile-nav-drawer" class="hidden md:hidden border-t border-white/[0.06] bg-black/95 backdrop-blur-2xl px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
        <div class="flex flex-col space-y-2 text-sm">
            <a href="/" class="py-1.5 {{ request()->is('/') ? 'text-white font-semibold' : 'text-slate-400' }}">Home</a>
            <a href="/solutions" class="py-1.5 {{ request()->is('solutions') ? 'text-white font-semibold' : 'text-slate-400' }}">Solutions &amp; Pricing</a>
            <a href="/case-studies" class="py-1.5 {{ request()->is('case-studies') ? 'text-white font-semibold' : 'text-slate-400' }}">Case Studies</a>
            <a href="/about" class="py-1.5 {{ request()->is('about') ? 'text-white font-semibold' : 'text-slate-400' }}">About</a>
            <a href="/blog" class="py-1.5 {{ request()->is('blog*') ? 'text-white font-semibold' : 'text-slate-400' }}">Blog</a>

            <div class="pt-2 border-t border-white/[0.06]">
                <span class="font-mono text-[10px] text-sky-400 uppercase tracking-widest block mb-1.5">Services</span>
                <div class="grid grid-cols-1 gap-1 pl-2 text-xs text-slate-400">
                    <a href="/services/website-development" class="py-1 hover:text-white">Website Development</a>
                    <a href="/services/ecommerce-development" class="py-1 hover:text-white">E-Commerce &amp; Storefronts</a>
                    <a href="/services/mvp-ai-development" class="py-1 hover:text-white">MVP &amp; AI Systems</a>
                    <a href="/services/ui-ux-design" class="py-1 hover:text-white">Interactive UI/UX &amp; Motion</a>
                    <a href="/services/seo-performance" class="py-1 hover:text-white">Technical SEO &amp; Speed</a>
                </div>
            </div>

            <div class="pt-2 border-t border-white/[0.06]">
                <span class="font-mono text-[10px] text-sky-400 uppercase tracking-widest block mb-1.5">Industries</span>
                <div class="grid grid-cols-2 gap-1 pl-2 text-xs text-slate-400">
                    <a href="/industries/startups" class="py-1 hover:text-white">SaaS &amp; Startups</a>
                    <a href="/industries/ecommerce" class="py-1 hover:text-white">E-Commerce</a>
                    <a href="/industries/healthcare" class="py-1 hover:text-white">Healthcare</a>
                    <a href="/industries/finance" class="py-1 hover:text-white">Finance</a>
                    <a href="/industries/real-estate" class="py-1 hover:text-white">Real Estate</a>
                    <a href="/industries/education" class="py-1 hover:text-white">Education</a>
                </div>
            </div>

            @auth
                <a href="/admin" class="py-1.5 text-sky-400">Dashboard</a>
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
