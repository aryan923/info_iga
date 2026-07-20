<footer class="mt-auto border-t border-slate-900 bg-obsidian py-12 px-4 md:px-8 relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-t from-neon-indigo/5 to-transparent pointer-events-none"></div>
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
        <!-- Brand Info -->
        <div class="space-y-4">
            <div class="flex items-center space-x-3">
                <svg class="w-7 h-7 text-neon-indigo" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="12" class="fill-neon-indigo/20 stroke-neon-indigo stroke-[4]" />
                    <circle cx="20" cy="20" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="80" cy="25" r="8" class="fill-neon-cyan/20 stroke-neon-cyan stroke-[4]" />
                    <circle cx="50" cy="85" r="8" class="fill-neon-amber/20 stroke-neon-amber stroke-[4]" />
                    <path d="M50 38 L20 20 M50 38 L80 25 M50 62 L50 85" class="stroke-neon-indigo/50 stroke-[3]" />
                </svg>
                <span class="font-sans font-extrabold text-lg text-white">
                    INFO<span class="text-neon-indigo">IGA</span>
                </span>
            </div>
            <p class="text-sm text-slate-400 max-w-xs">
                Empowering brands through interactive websites, visual charts, and fast page loading performance.
            </p>
        </div>

        <!-- Links (General) -->
        <div>
            <h4 class="font-sans font-bold text-sm text-white tracking-widest uppercase mb-4">Company</h4>
            <ul class="space-y-2 text-sm text-slate-400">
                <li><a href="/about" class="hover:text-neon-cyan transition-colors duration-200">About Our Journey</a></li>
                <li><a href="/solutions" class="hover:text-neon-cyan transition-colors duration-200">Interactive Visuals</a></li>
                <li><a href="/case-studies" class="hover:text-neon-cyan transition-colors duration-200">Success Stories</a></li>
                <li><a href="/blog" class="hover:text-neon-cyan transition-colors duration-200">Cyber Insights Blog</a></li>
            </ul>
        </div>

        <!-- Solutions Overview -->
        <div>
            <h4 class="font-sans font-bold text-sm text-white tracking-widest uppercase mb-4">Tech Ecosystem</h4>
            <ul class="space-y-2 text-sm text-slate-400">
                <li><span class="hover:text-neon-indigo transition-colors duration-200">PHP 8.2 & Laravel 10</span></li>
                <li><span class="hover:text-neon-indigo transition-colors duration-200">Tailwind CSS Interactivity</span></li>
                <li><span class="hover:text-neon-indigo transition-colors duration-200">High-Performance Nginx</span></li>
                <li><span class="hover:text-neon-indigo transition-colors duration-200">Docker Infrastructure</span></li>
            </ul>
        </div>

        <!-- Live Statistics Highlight -->
        <div class="glass glass-glow-indigo rounded-xl p-5 space-y-3">
            <h4 class="font-sans font-bold text-xs text-neon-cyan tracking-wider uppercase">Live Network Status</h4>
            <div class="flex items-center space-x-2">
                <span class="relative flex h-3.5 w-3.5">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </span>
                <span class="text-xs font-mono text-emerald-400">OPERATIONAL // CLOUD ONLINE</span>
            </div>
            <div class="text-xs text-slate-400 space-y-1">
                <div>Client Requests: <span class="font-mono text-white">40.2k/hr</span></div>
                <div>Server Latency: <span class="font-mono text-white">28ms</span></div>
            </div>
        </div>
    </div>
    <div class="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-900/60 text-center text-xs text-slate-500 font-mono">
        &copy; {{ date('Y') }} {{ \App\Models\Setting::getValue('site_name', 'INFOIGA INC.') }} // {{ \App\Models\Setting::getValue('footer_text', 'ALL SYSTEMS SECURED // CYBER-ORGANIC LABS') }}
    </div>
</footer>
