<header id="main-navbar" class="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-all duration-200">
    <nav class="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <!-- Brand Mark -->
        <a href="/" class="flex items-center space-x-2.5 group shrink-0">
            <div class="relative w-8 h-8 flex items-center justify-center">
                <svg class="w-7 h-7 text-[#2563EB]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="12" class="fill-[#EFF6FF] stroke-[#2563EB] stroke-[5]" />
                    <circle cx="20" cy="20" r="8" class="fill-[#EFF6FF] stroke-[#0F172A] stroke-[5]" />
                    <circle cx="80" cy="25" r="8" class="fill-[#EFF6FF] stroke-[#2563EB] stroke-[5]" />
                    <circle cx="50" cy="85" r="8" class="fill-[#EFF6FF] stroke-[#0F172A] stroke-[5]" />
                    <path d="M50 38 L20 20 M50 38 L80 25 M50 62 L50 85" class="stroke-slate-400 stroke-[3.5]" />
                </svg>
            </div>
            <span class="font-[family-name:var(--font-display)] font-extrabold text-lg tracking-tight text-[#0F172A]">
                INFO<span class="text-[#2563EB]">IGA</span>
            </span>
        </a>

        <!-- Desktop Navigation Links with Hover Dropdowns -->
        <div class="hidden md:flex items-center space-x-6 lg:space-x-7">
            <!-- Services Dropdown -->
            <div class="relative group py-2">
                <a href="/#services" class="inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-150 {{ request()->is('services/*') ? 'text-[#2563EB]' : 'text-slate-600 group-hover:text-[#0F172A]' }}">
                    <span>Services</span>
                    <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-[#2563EB] transition-transform duration-150 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </a>
                <div class="absolute left-0 top-full pt-2 w-72 opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-150 z-50">
                    <div class="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 space-y-0.5">
                        <a href="/services/website-development" class="block px-3.5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                            <div class="text-xs font-semibold text-[#0F172A]">Website Development</div>
                            <div class="text-[11px] text-slate-500">Custom marketing sites &amp; web platforms</div>
                        </a>
                        <a href="/services/ecommerce-development" class="block px-3.5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                            <div class="text-xs font-semibold text-[#0F172A]">E-Commerce &amp; Storefronts</div>
                            <div class="text-[11px] text-slate-500">Catalogs, checkouts &amp; inventory ops</div>
                        </a>
                        <a href="/services/mvp-ai-development" class="block px-3.5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                            <div class="text-xs font-semibold text-[#0F172A]">MVP &amp; AI Systems</div>
                            <div class="text-[11px] text-slate-500">Custom web apps, APIs &amp; automation</div>
                        </a>
                        <a href="/services/ui-ux-design" class="block px-3.5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                            <div class="text-xs font-semibold text-[#0F172A]">Interactive UI/UX &amp; Motion</div>
                            <div class="text-[11px] text-slate-500">Clean design systems &amp; product UI</div>
                        </a>
                        <a href="/services/seo-performance" class="block px-3.5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                            <div class="text-xs font-semibold text-[#0F172A]">Technical SEO &amp; Speed</div>
                            <div class="text-[11px] text-slate-500">Core Web Vitals, schema &amp; caching</div>
                        </a>
                        <a href="/services/website-maintenance" class="block px-3.5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                            <div class="text-xs font-semibold text-[#0F172A]">Maintenance &amp; Care</div>
                            <div class="text-[11px] text-slate-500">Backups, patches &amp; ongoing updates</div>
                        </a>
                    </div>
                </div>
            </div>

            <!-- Industries Dropdown -->
            <div class="relative group py-2">
                <a href="/#industries" class="inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-150 {{ request()->is('industries/*') ? 'text-[#2563EB]' : 'text-slate-600 group-hover:text-[#0F172A]' }}">
                    <span>Industries</span>
                    <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-[#2563EB] transition-transform duration-150 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </a>
                <div class="absolute left-0 top-full pt-2 w-60 opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-150 z-50">
                    <div class="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 space-y-0.5">
                        <a href="/industries/startups" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">SaaS &amp; Startups</a>
                        <a href="/industries/ecommerce" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">E-Commerce &amp; Retail</a>
                        <a href="/industries/healthcare" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">Healthcare &amp; Clinics</a>
                        <a href="/industries/finance" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">Finance &amp; FinTech</a>
                        <a href="/industries/real-estate" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">Real Estate &amp; Property</a>
                        <a href="/industries/education" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">Education &amp; Travel</a>
                    </div>
                </div>
            </div>

            <a href="/solutions" class="text-[13px] font-medium transition-colors duration-150 {{ request()->is('solutions') ? 'text-[#2563EB]' : 'text-slate-600 hover:text-[#0F172A]' }}">
                Solutions &amp; Pricing
            </a>

            <a href="/case-studies" class="text-[13px] font-medium transition-colors duration-150 {{ request()->is('case-studies') ? 'text-[#2563EB]' : 'text-slate-600 hover:text-[#0F172A]' }}">
                Case Studies
            </a>

            <!-- Company Dropdown -->
            <div class="relative group py-2">
                <a href="/about" class="inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-150 {{ request()->is('about', 'blog*') ? 'text-[#2563EB]' : 'text-slate-600 group-hover:text-[#0F172A]' }}">
                    <span>Company</span>
                    <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-[#2563EB] transition-transform duration-150 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </a>
                <div class="absolute left-0 top-full pt-2 w-56 opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-150 z-50">
                    <div class="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 space-y-0.5">
                        <a href="/about" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">About Us</a>
                        <a href="/#process" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">How We Ship</a>
                        <a href="/blog" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">Engineering Blog</a>
                        <a href="/#faq" class="block px-3.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#2563EB] hover:bg-slate-50">FAQs</a>
                        <a href="/contact" class="block px-3.5 py-2 rounded-xl text-xs font-semibold text-[#2563EB] hover:bg-blue-50">ROI Calculator &amp; Contact</a>
                    </div>
                </div>
            </div>

            @auth
                <a href="/admin" class="text-[13px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors duration-150">
                    Dashboard
                </a>
            @endauth
        </div>

        <!-- Primary CTA & Authenticated Actions -->
        <div class="hidden md:flex items-center space-x-4">
            @guest
                <a href="/contact" class="px-4.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold shadow-sm transition-colors inline-flex items-center gap-1.5">
                    <span>Start a Project</span>
                    <span class="text-blue-200 text-xs">&rarr;</span>
                </a>
            @else
                <form action="{{ route('logout') }}" method="POST" class="inline">
                    @csrf
                    <button type="submit" class="px-4 py-2 rounded-xl text-[13px] font-semibold bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer">
                        Logout
                    </button>
                </form>
            @endguest
        </div>

        <!-- Mobile Menu Button -->
        <button id="mobile-nav-toggle" type="button" aria-label="Toggle Menu" aria-expanded="false" class="md:hidden p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:text-[#0F172A]">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
        </button>
    </nav>

    <!-- Mobile Drawer -->
    <div id="mobile-nav-drawer" class="hidden md:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto shadow-lg">
        <div class="flex flex-col space-y-2 text-sm">
            <a href="/" class="py-1.5 {{ request()->is('/') ? 'text-[#2563EB] font-semibold' : 'text-slate-600' }}">Home</a>
            <a href="/solutions" class="py-1.5 {{ request()->is('solutions') ? 'text-[#2563EB] font-semibold' : 'text-slate-600' }}">Solutions &amp; Pricing</a>
            <a href="/case-studies" class="py-1.5 {{ request()->is('case-studies') ? 'text-[#2563EB] font-semibold' : 'text-slate-600' }}">Case Studies</a>
            <a href="/about" class="py-1.5 {{ request()->is('about') ? 'text-[#2563EB] font-semibold' : 'text-slate-600' }}">About</a>
            <a href="/blog" class="py-1.5 {{ request()->is('blog*') ? 'text-[#2563EB] font-semibold' : 'text-slate-600' }}">Blog</a>

            <div class="pt-2 border-t border-slate-100">
                <span class="font-mono text-[10px] text-[#2563EB] uppercase tracking-widest block mb-1.5">Services</span>
                <div class="grid grid-cols-1 gap-1 pl-2 text-xs text-slate-600">
                    <a href="/services/website-development" class="py-1 hover:text-[#0F172A]">Website Development</a>
                    <a href="/services/ecommerce-development" class="py-1 hover:text-[#0F172A]">E-Commerce &amp; Storefronts</a>
                    <a href="/services/mvp-ai-development" class="py-1 hover:text-[#0F172A]">MVP &amp; AI Systems</a>
                    <a href="/services/ui-ux-design" class="py-1 hover:text-[#0F172A]">Interactive UI/UX &amp; Motion</a>
                    <a href="/services/seo-performance" class="py-1 hover:text-[#0F172A]">Technical SEO &amp; Speed</a>
                </div>
            </div>

            <div class="pt-2 border-t border-slate-100">
                <span class="font-mono text-[10px] text-[#2563EB] uppercase tracking-widest block mb-1.5">Industries</span>
                <div class="grid grid-cols-2 gap-1 pl-2 text-xs text-slate-600">
                    <a href="/industries/startups" class="py-1 hover:text-[#0F172A]">SaaS &amp; Startups</a>
                    <a href="/industries/ecommerce" class="py-1 hover:text-[#0F172A]">E-Commerce</a>
                    <a href="/industries/healthcare" class="py-1 hover:text-[#0F172A]">Healthcare</a>
                    <a href="/industries/finance" class="py-1 hover:text-[#0F172A]">Finance</a>
                    <a href="/industries/real-estate" class="py-1 hover:text-[#0F172A]">Real Estate</a>
                    <a href="/industries/education" class="py-1 hover:text-[#0F172A]">Education</a>
                </div>
            </div>

            @auth
                <a href="/admin" class="py-1.5 text-[#2563EB] font-semibold">Dashboard</a>
            @endauth
        </div>
        <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            @guest
                <a href="/contact" class="w-full text-center px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-semibold">Start a Project &rarr;</a>
            @else
                <form action="{{ route('logout') }}" method="POST" class="w-full">
                    @csrf
                    <button type="submit" class="w-full py-2 rounded-xl text-xs font-semibold bg-rose-50 border border-rose-200 text-rose-600">
                        Logout
                    </button>
                </form>
            @endguest
        </div>
    </div>
</header>
