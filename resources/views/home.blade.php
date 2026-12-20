@extends('layouts.app')

@section('title', 'Fast, Interactive Web Engineering')

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8">

    <!-- 1. HERO SECTION (Centered in Initial Viewport + Fanned Smoked-Glass Blades) -->
    <section class="min-h-[calc(100svh-7.5rem)] py-4 md:py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
        <!-- Left Copy -->
        <div class="lg:col-span-6 space-y-5 lg:-mt-4">
            <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.04] tracking-[-0.035em] text-gradient-hero">
                Websites built to explain, move, and convert.
            </h1>

            <p data-reveal="hero" class="text-[#A1A8B8] text-base sm:text-lg max-w-lg leading-relaxed">
                We build fast web applications, interactive interfaces, and custom digital products designed for measurable growth.
            </p>

            <div data-reveal="hero" class="flex flex-wrap items-center gap-4 pt-2">
                <a href="/contact" class="px-5 py-3 rounded-[14px] bg-neon-indigo hover:bg-indigo-500 text-white text-sm font-semibold tracking-tight shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
                    Start a Project
                </a>
                <a href="#work" class="glass-pill px-5 py-3 rounded-[14px] text-sm font-semibold text-white inline-flex items-center gap-2">
                    <span>Explore Work</span>
                    <span class="text-slate-400">&rarr;</span>
                </a>
            </div>
        </div>

        <!-- Right Visual: Live Playable 3D Obsidian App Canvas (Design / Motion / Build on #000000) -->
        <div data-reveal="hero" class="lg:col-span-6 relative lg:-mt-2">
            <div id="hero-canvas-container" class="hero-canvas-stage relative w-full py-6 sm:py-8 px-2 sm:px-4 cursor-grab select-none flex items-center justify-center">
                <!-- Soft studio glow behind the tilted slab -->
                <div class="absolute inset-8 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.16)_0%,rgba(6,182,212,0.06)_45%,transparent_72%)] blur-2xl pointer-events-none"></div>

                <!-- 3D Preserve-3D Assembly -->
                <div id="hero-canvas-3d" class="hero-canvas-3d relative w-full max-w-[510px] sm:max-w-[550px] mb-3">

                    <!-- Layer 0: Deep Recessed Architectural Chassis -->
                    <div data-depth="-0.5" data-base-z="-34" class="hero-depth-layer absolute inset-0 rounded-2xl border border-white/[0.06] bg-[#050508] pointer-events-none shadow-[0_40px_90px_rgba(0,0,0,0.95)]"
                         style="background-image: radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px); background-size: 18px 18px;">
                    </div>

                    <!-- Layer 1: Primary Smoked-Obsidian Interactive App Frame -->
                    <div data-depth="0.15" data-base-z="0" class="hero-depth-layer relative rounded-2xl border border-white/[0.14] bg-gradient-to-b from-[#0E1018] to-[#08090E] overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)]">
                        <!-- Dynamic Specular Glare Overlay -->
                        <div id="hero-canvas-sheen" class="absolute inset-0 pointer-events-none transition-opacity duration-300"></div>

                        <!-- Interactive Header Chrome + Segmented Tab Switcher -->
                        <div class="relative z-20 flex items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 border-b border-white/[0.07] bg-white/[0.02]">
                            <div class="flex items-center gap-1.5 shrink-0">
                                <span class="w-2 h-2 rounded-full bg-white/15"></span>
                                <span class="w-2 h-2 rounded-full bg-white/15"></span>
                                <span class="w-2 h-2 rounded-full bg-white/15"></span>
                            </div>

                            <!-- Playable Tabs inside 3D Frame -->
                            <div role="tablist" aria-label="Interactive showcase tabs" class="flex items-center gap-1 p-0.5 rounded-full bg-black/60 border border-white/[0.08]">
                                <button type="button" role="tab" aria-selected="true" data-hero-tab="design"
                                        class="px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-medium border border-white/[0.16] bg-white/[0.12] text-white cursor-pointer">
                                    Design
                                </button>
                                <button type="button" role="tab" aria-selected="false" data-hero-tab="motion"
                                        class="px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-medium border border-transparent text-slate-400 hover:text-white cursor-pointer">
                                    Motion
                                </button>
                                <button type="button" role="tab" aria-selected="false" data-hero-tab="build"
                                        class="px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-medium border border-transparent text-slate-400 hover:text-white cursor-pointer">
                                    Build
                                </button>
                            </div>

                            <span class="hidden sm:inline-block text-[10px] font-mono text-slate-500">live</span>
                        </div>

                        <!-- Interactive Panel Stage -->
                        <div class="relative z-10 p-3.5 sm:p-5 min-h-[248px] sm:min-h-[268px] flex flex-col justify-between">

                            <!-- TAB 1: DESIGN (Live Mini-Site + Theme Accent Switcher) -->
                            <div data-hero-panel="design" class="hero-panel-enter space-y-3.5">
                                <div class="relative rounded-xl border border-white/[0.08] bg-[#06070B] p-4 overflow-hidden">
                                    <div id="hero-preview-glow" class="absolute inset-0 pointer-events-none"
                                         style="background: radial-gradient(circle at 30% 20%, rgba(99, 102, 241, 0.28), transparent 70%);"></div>

                                    <div class="relative z-10 flex items-center justify-between mb-3">
                                        <span id="hero-preview-pill" class="px-2 py-0.5 rounded-full text-[10px] font-mono border border-indigo-400/35 text-indigo-300">
                                            Editorial Grid
                                        </span>
                                        <!-- Live Accent Swatches -->
                                        <div class="flex items-center gap-2">
                                            <button type="button" data-hero-swatch="indigo" aria-label="Indigo accent"
                                                    class="w-3.5 h-3.5 rounded-full bg-indigo-500 ring-2 ring-white/80 scale-110 cursor-pointer"></button>
                                            <button type="button" data-hero-swatch="cyan" aria-label="Cyan accent"
                                                    class="w-3.5 h-3.5 rounded-full bg-cyan-400 cursor-pointer"></button>
                                            <button type="button" data-hero-swatch="amber" aria-label="Amber accent"
                                                    class="w-3.5 h-3.5 rounded-full bg-amber-400 cursor-pointer"></button>
                                        </div>
                                    </div>

                                    <div class="relative z-10 space-y-2 mb-3.5">
                                        <div class="text-sm sm:text-base font-display font-semibold text-white tracking-tight">
                                            Structured clarity in dark glass.
                                        </div>
                                        <div class="text-[11px] text-slate-400 leading-relaxed max-w-[300px]">
                                            Custom interfaces crafted with tactile depth and responsive rhythm.
                                        </div>
                                    </div>

                                    <div class="relative z-10 flex items-center gap-2">
                                        <span id="hero-preview-cta" class="inline-flex items-center px-3 py-1 rounded-md text-[11px] font-medium text-white bg-indigo-500">
                                            Launch View
                                        </span>
                                        <span class="inline-flex items-center px-3 py-1 rounded-md text-[11px] text-slate-300 border border-white/[0.1] bg-white/[0.04]">
                                            Case Preview
                                        </span>
                                    </div>
                                </div>

                                <!-- Mini Bento Row inside Design Preview -->
                                <div class="grid grid-cols-3 gap-2.5">
                                    <div class="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                                        <div class="w-4 h-1 rounded-full bg-indigo-400/70 mb-2"></div>
                                        <div class="text-[10px] font-medium text-slate-300">Hierarchy</div>
                                    </div>
                                    <div class="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                                        <div class="w-4 h-1 rounded-full bg-cyan-400/70 mb-2"></div>
                                        <div class="text-[10px] font-medium text-slate-300">Glass Depth</div>
                                    </div>
                                    <div class="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                                        <div class="w-4 h-1 rounded-full bg-white/40 mb-2"></div>
                                        <div class="text-[10px] font-medium text-slate-300">Typography</div>
                                    </div>
                                </div>
                            </div>

                            <!-- TAB 2: MOTION (Interactive Spring Curve Playground) -->
                            <div data-hero-panel="motion" class="hidden space-y-3.5">
                                <div class="rounded-xl border border-white/[0.08] bg-[#06070B] p-3.5 sm:p-4">
                                    <div class="flex items-center justify-between gap-2 mb-2">
                                        <span class="text-[11px] font-mono text-slate-400">Easing Curve</span>
                                        <div class="flex items-center gap-1.5">
                                            <button type="button" data-hero-preset="snappy"
                                                    class="px-2 py-0.5 rounded text-[10px] font-mono border border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white cursor-pointer">
                                                Snappy
                                            </button>
                                            <button type="button" data-hero-preset="smooth"
                                                    class="px-2 py-0.5 rounded text-[10px] font-mono border border-indigo-400/50 bg-indigo-500/25 text-white cursor-pointer">
                                                Smooth
                                            </button>
                                            <button type="button" data-hero-preset="elastic"
                                                    class="px-2 py-0.5 rounded text-[10px] font-mono border border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white cursor-pointer">
                                                Elastic
                                            </button>
                                        </div>
                                    </div>

                                    <svg viewBox="0 0 200 105" class="w-full h-28 sm:h-32 overflow-visible my-1">
                                        <defs>
                                            <linearGradient id="heroCurveGrad" x1="0" y1="0" x2="1" y2="0">
                                                <stop offset="0%" stop-color="#6366f1" />
                                                <stop offset="100%" stop-color="#22d3ee" />
                                            </linearGradient>
                                        </defs>
                                        <line x1="0" y1="52" x2="200" y2="52" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3 3" />
                                        <line x1="100" y1="5" x2="100" y2="100" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3 3" />
                                        <path id="hero-motion-base" d="M 8 88 C 56 88, 68 24, 104 52 C 138 78, 152 20, 192 22"
                                              fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2" stroke-linecap="round" class="transition-all duration-300" />
                                        <path id="hero-motion-glow" d="M 8 88 C 56 88, 68 24, 104 52 C 138 78, 152 20, 192 22"
                                              fill="none" stroke="url(#heroCurveGrad)" stroke-width="2.5" stroke-linecap="round"
                                              class="animate-bezier-travel" />
                                        <circle cx="8" cy="88" r="3" fill="#6366f1" />
                                        <circle id="hero-motion-orb" cx="104" cy="52" r="4" fill="#a5b4fc" class="transition-all duration-300" />
                                        <circle cx="192" cy="22" r="3" fill="#22d3ee" />
                                    </svg>

                                    <div class="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1">
                                        <span>scroll + cursor choreography</span>
                                        <span class="text-cyan-400">spring</span>
                                    </div>
                                </div>
                            </div>

                            <!-- TAB 3: BUILD (Clean Code + Interactive Feature Toggles) -->
                            <div data-hero-panel="build" class="hidden">
                                <div class="grid grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
                                    <div class="col-span-6 rounded-xl bg-black/55 border border-white/[0.07] p-2.5 sm:p-3.5 font-mono text-[9px] sm:text-[11px] leading-relaxed text-slate-400 overflow-hidden whitespace-nowrap">
                                        <div class="text-slate-500">export function App() {</div>
                                        <div class="pl-2 sm:pl-3"><span class="text-indigo-400">return</span> (</div>
                                        <div class="pl-3.5 sm:pl-6 text-slate-200">&lt;Surface</div>
                                        <div class="pl-5 sm:pl-9"><span class="text-cyan-400">tone</span>=<span class="text-slate-300">"obsidian"</span></div>
                                        <div class="pl-5 sm:pl-9"><span class="text-cyan-400">ease</span>=<span class="text-slate-300">"spring"</span></div>
                                        <div class="pl-5 sm:pl-9"><span class="text-cyan-400">depth</span>=&#123;<span class="text-indigo-300">3</span>&#125;</div>
                                        <div class="pl-3.5 sm:pl-6 text-slate-200">/&gt;</div>
                                        <div class="pl-2 sm:pl-3">);</div>
                                        <div class="text-slate-500">}</div>
                                    </div>

                                    <div class="col-span-6 flex flex-col justify-between gap-2">
                                        <button type="button" data-hero-toggle data-enabled="true"
                                                class="flex items-center justify-between px-3 py-2.5 rounded-xl border border-indigo-400/40 bg-indigo-500/10 text-left cursor-pointer">
                                            <span class="text-[11px] font-medium text-slate-200">Edge Caching</span>
                                            <span data-toggle-dot class="w-2 h-2 rounded-full bg-cyan-400"></span>
                                        </button>
                                        <button type="button" data-hero-toggle data-enabled="true"
                                                class="flex items-center justify-between px-3 py-2.5 rounded-xl border border-indigo-400/40 bg-indigo-500/10 text-left cursor-pointer">
                                            <span class="text-[11px] font-medium text-slate-200">Zero Layout Shift</span>
                                            <span data-toggle-dot class="w-2 h-2 rounded-full bg-cyan-400"></span>
                                        </button>
                                        <button type="button" data-hero-toggle data-enabled="false"
                                                class="flex items-center justify-between px-3 py-2.5 rounded-xl border border-white/[0.07] bg-black/40 text-left cursor-pointer">
                                            <span class="text-[11px] font-medium text-slate-300">WebGL Layers</span>
                                            <span data-toggle-dot class="w-2 h-2 rounded-full bg-slate-600"></span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Persistent Footer Status Strip -->
                            <div class="pt-3 mt-3 border-t border-white/[0.06] flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                    <span class="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                                    <span id="hero-active-mode" class="text-[11px] font-medium text-slate-300">Surface System</span>
                                </div>
                                <span class="text-[10px] font-mono text-slate-500">click tabs inside frame</span>
                            </div>
                        </div>
                    </div>

                    <!-- Layer 2: Floating Top-Right Obsidian Glass Chip (Connected Node Graph) -->
                    <div data-depth="0.95" data-base-z="38" class="hero-depth-layer hidden sm:flex items-center gap-3 absolute -top-5 -right-4 rounded-xl border border-white/[0.16] bg-[#10121B]/90 backdrop-blur-xl px-3.5 py-2.5 shadow-[0_24px_48px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.22)] pointer-events-none">
                        <svg viewBox="0 0 36 32" class="w-7 h-6 shrink-0">
                            <line x1="7" y1="8" x2="29" y2="8" stroke="rgba(255,255,255,0.25)" stroke-width="1.5" />
                            <line x1="7" y1="8" x2="18" y2="25" stroke="rgba(255,255,255,0.25)" stroke-width="1.5" />
                            <line x1="29" y1="8" x2="18" y2="25" stroke="rgba(255,255,255,0.25)" stroke-width="1.5" />
                            <circle cx="7" cy="8" r="3" fill="#22d3ee" />
                            <circle cx="29" cy="8" r="3" fill="#818cf8" />
                            <circle cx="18" cy="25" r="3" fill="#f59e0b" />
                        </svg>
                        <div>
                            <div class="text-[11px] font-medium text-white leading-tight">System Graph</div>
                            <div class="text-[10px] font-mono text-slate-400">3 linked nodes</div>
                        </div>
                    </div>

                    <!-- Layer 3: Floating Bottom-Left Obsidian Glass Chip (Surface Swatches) -->
                    <div data-depth="1.25" data-base-z="54" class="hero-depth-layer hidden sm:flex items-center gap-3 absolute -bottom-8 -left-4 rounded-xl border border-indigo-400/25 bg-[#0D0F18]/95 backdrop-blur-md px-3.5 py-2 shadow-[0_28px_54px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.22)] pointer-events-none">
                        <div class="flex items-center -space-x-1">
                            <span class="w-4 h-4 rounded-full bg-black border border-white/25"></span>
                            <span class="w-4 h-4 rounded-full bg-indigo-500 border border-white/25"></span>
                            <span class="w-4 h-4 rounded-full bg-cyan-400 border border-white/25"></span>
                        </div>
                        <div class="text-[11px] font-medium text-slate-200">
                            Interactive Preview
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>

    <!-- 2. CORE STACK STRIP -->
    <section data-reveal="up" class="relative py-8 border-y border-white/[0.07]">
        <span class="hidden md:block absolute -top-2.5 left-0 font-mono text-xs text-slate-600 select-none">+</span>
        <span class="hidden md:block absolute -top-2.5 right-0 font-mono text-xs text-slate-600 select-none">+</span>
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <span class="text-xs text-slate-500 uppercase tracking-widest shrink-0">
                Built with modern tools
            </span>
            <div class="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono text-slate-400">
                <span class="hover:text-white transition-colors">LARAVEL 10</span>
                <span class="hover:text-white transition-colors">TAILWIND V4</span>
                <span class="hover:text-white transition-colors">VITE</span>
                <span class="hover:text-white transition-colors">THREE.JS</span>
                <span class="hover:text-white transition-colors">GSAP + LENIS</span>
                <span class="hover:text-white transition-colors">MYSQL 8</span>
            </div>
        </div>
    </section>

    <!-- 3. FEATURED WORK -->
    <section id="work" class="py-24 md:py-28 space-y-14">
        <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="space-y-2">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Featured Work
                </h2>
            </div>
            <div class="max-w-sm space-y-3">
                <p class="text-sm text-[#A1A8B8] leading-relaxed">
                    Selected web platforms, interactive dashboards, and conversion-focused storefronts.
                </p>
                <a href="/case-studies" class="inline-flex items-center gap-2 text-xs font-mono text-white hover:text-neon-cyan transition-colors uppercase tracking-wider">
                    <span>Explore all case studies</span>
                    <span>&rarr;</span>
                </a>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14 items-start">
            <!-- Left Column -->
            <div class="space-y-14">
                <!-- Project 1 -->
                <a href="/case-studies" data-reveal="up" data-cursor-label="VIEW CASE" class="project-card group block space-y-4">
                    <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#070709]">
                        <img src="/images/projects/project-fintech.jpg" alt="PulseFin Analytics Dashboard" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-transparent pointer-events-none"></div>
                        <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-emerald-300">
                            +310% Engagement
                        </div>
                    </div>
                    <div class="space-y-1.5 px-1">
                        <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                            Web &bull; Data Viz &bull; Laravel &bull; Motion
                        </div>
                        <div class="flex items-center justify-between gap-4">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white group-hover:text-neon-cyan transition-colors">
                                PulseFin Analytics
                            </h3>
                            <span class="project-card-arrow text-slate-400 group-hover:text-neon-cyan text-xl">&#8599;</span>
                        </div>
                    </div>
                </a>

                <!-- Project 3 -->
                <a href="/case-studies" data-reveal="up" data-cursor-label="VIEW CASE" class="project-card group block space-y-4">
                    <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#070709]">
                        <img src="/images/projects/project-commerce.jpg" alt="Veloce Commerce Storefront" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-transparent pointer-events-none"></div>
                        <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-amber-300">
                            4.8% Checkout Rate
                        </div>
                    </div>
                    <div class="space-y-1.5 px-1">
                        <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                            E-Commerce &bull; Checkout &bull; Speed &bull; SEO
                        </div>
                        <div class="flex items-center justify-between gap-4">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white group-hover:text-neon-amber transition-colors">
                                Veloce Commerce
                            </h3>
                            <span class="project-card-arrow text-slate-400 group-hover:text-neon-amber text-xl">&#8599;</span>
                        </div>
                    </div>
                </a>
            </div>

            <!-- Right Column (Subtle Lusion-style Parallax Offset on Desktop) -->
            <div data-parallax-col class="space-y-14 md:pt-10">
                <!-- Project 2 -->
                <a href="/case-studies" data-reveal="up" data-cursor-label="VIEW CASE" class="project-card group block space-y-4">
                    <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#070709]">
                        <img src="/images/projects/project-cloud.jpg" alt="Aether Cloud Console Architecture" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-transparent pointer-events-none"></div>
                        <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-cyan-300">
                            350ms Load Time
                        </div>
                    </div>
                    <div class="space-y-1.5 px-1">
                        <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                            Systems &bull; UI/UX &bull; Architecture &bull; API
                        </div>
                        <div class="flex items-center justify-between gap-4">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white group-hover:text-neon-cyan transition-colors">
                                Aether Cloud Console
                            </h3>
                            <span class="project-card-arrow text-slate-400 group-hover:text-neon-cyan text-xl">&#8599;</span>
                        </div>
                    </div>
                </a>

                <!-- Project 4 -->
                <a href="/case-studies" data-reveal="up" data-cursor-label="VIEW CASE" class="project-card group block space-y-4">
                    <div class="relative aspect-video rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#070709]">
                        <img src="/images/projects/project-ai-ops.jpg" alt="Nexus AI Operations Pipeline" class="project-card-media w-full h-full object-cover" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-transparent pointer-events-none"></div>
                        <div class="absolute top-4 right-4 glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-indigo-300">
                            -64% Manual Ops
                        </div>
                    </div>
                    <div class="space-y-1.5 px-1">
                        <div class="font-mono text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                            Automation &bull; Pipeline &bull; Full-Stack
                        </div>
                        <div class="flex items-center justify-between gap-4">
                            <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white group-hover:text-neon-indigo transition-colors">
                                Nexus AI Ops
                            </h3>
                            <span class="project-card-arrow text-slate-400 group-hover:text-neon-indigo text-xl">&#8599;</span>
                        </div>
                    </div>
                </a>
            </div>
        </div>
    </section>

    <!-- 4. ENGINEERING CAPABILITIES BENTO -->
    <section id="capabilities" class="py-20 md:py-24 border-t border-white/[0.07] space-y-12">
        <div data-reveal="up" class="max-w-3xl space-y-3">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                Built for speed, clarity, and scale.
            </h2>
            <p class="text-[#A1A8B8] text-base leading-relaxed">
                Every website we deliver combines clean backend engineering with smooth motion and interactive data storytelling.
            </p>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- Left Wide Interactive Tabbed Bento Card -->
            <div data-reveal-item class="lg:col-span-7 glass-panel glass-spotlight rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-6">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
                    <div>
                        <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">How Info IGA Elevates Your Stack</h3>
                    </div>
                    <div class="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                        <button type="button" data-bento-tab="speed" class="px-3 py-1.5 rounded-lg text-xs font-mono bg-white/10 text-white border border-white/20 transition-all">Speed</button>
                        <button type="button" data-bento-tab="visuals" class="px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 border border-transparent hover:text-white transition-all">Infographics</button>
                        <button type="button" data-bento-tab="security" class="px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 border border-transparent hover:text-white transition-all">Security</button>
                    </div>
                </div>

                <!-- Tab 1: Speed -->
                <div data-bento-panel="speed" class="space-y-5">
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Route/config caching, optimized Eloquent queries, and lightweight Vite bundles eliminate bloated JS payloads—delivering sub-400ms interactions.
                    </p>
                    <div class="rounded-2xl bg-[#000000]/80 border border-white/[0.07] p-4 space-y-3 font-mono text-xs">
                        <div class="flex items-center justify-between text-slate-400">
                            <span>Legacy Monolith</span>
                            <span class="text-rose-400">2,840 ms</span>
                        </div>
                        <div class="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                            <div class="h-full w-full bg-rose-500/60 rounded-full"></div>
                        </div>
                        <div class="flex items-center justify-between text-slate-200 pt-1">
                            <span>Info IGA Optimized Build</span>
                            <span class="text-emerald-400 font-semibold">350 ms (-87.6%)</span>
                        </div>
                        <div class="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                            <div class="h-full w-[14%] bg-gradient-to-r from-neon-indigo to-neon-cyan rounded-full"></div>
                        </div>
                    </div>
                </div>

                <!-- Tab 2: Infographics -->
                <div data-bento-panel="visuals" class="hidden space-y-5">
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Instead of burying value behind paragraphs, we craft interactive SVG diagrams, live ROI calculators, and glassmorphic product walkthroughs.
                    </p>
                    <div class="rounded-2xl bg-[#000000]/80 border border-white/[0.07] p-4 flex items-center justify-between gap-4">
                        <svg class="w-full h-24" viewBox="0 0 360 80" fill="none">
                            <path d="M10 64 C 70 60, 100 26, 170 36 C 230 44, 270 14, 350 16" class="stroke-neon-cyan stroke-[2.5]" />
                            <path d="M10 64 C 70 60, 100 26, 170 36 C 230 44, 270 14, 350 16" class="stroke-white/40 stroke-[1] animate-cyber-flow" />
                            <circle cx="170" cy="36" r="4.5" class="fill-neon-indigo" />
                            <circle cx="350" cy="16" r="5" class="fill-neon-cyan" />
                        </svg>
                        <div class="shrink-0 text-right font-mono">
                            <div class="text-xs text-slate-500">AVG SESSION</div>
                            <div class="text-lg font-bold text-neon-cyan">+40% Time</div>
                        </div>
                    </div>
                </div>

                <!-- Tab 3: Security -->
                <div data-bento-panel="security" class="hidden space-y-5">
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Role-based access control, CSRF/XSS hardening, encrypted TLS delivery, and automated database backups built into every production deploy.
                    </p>
                    <div class="rounded-2xl bg-[#000000]/80 border border-white/[0.07] p-4 grid grid-cols-2 gap-3 font-mono text-xs">
                        <div class="flex items-center gap-2 text-emerald-400"><span>&#10003;</span><span>SSL / HSTS Active</span></div>
                        <div class="flex items-center gap-2 text-emerald-400"><span>&#10003;</span><span>RBAC Permissions</span></div>
                        <div class="flex items-center gap-2 text-emerald-400"><span>&#10003;</span><span>Zero `.env` Exposure</span></div>
                        <div class="flex items-center gap-2 text-emerald-400"><span>&#10003;</span><span>Daily Automated Backups</span></div>
                    </div>
                </div>
            </div>

            <!-- Right Standards Card -->
            <div data-reveal-item class="lg:col-span-5 glass-panel glass-spotlight rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-6">
                <div class="space-y-2">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Delivered Production-Ready</h3>
                    <p class="text-sm text-[#A1A8B8]">
                        Clean source code, fast page rendering, and reliable deployment on your own hosting or cloud.
                    </p>
                </div>

                <div class="space-y-3 pt-4 border-t border-white/[0.07] text-xs font-mono">
                    <div class="flex items-center justify-between rounded-xl bg-[#000000]/75 border border-white/[0.06] px-4 py-3">
                        <span class="text-slate-400">Proposal Turnaround</span>
                        <span class="text-white font-semibold">Within 24 hours</span>
                    </div>
                    <div class="flex items-center justify-between rounded-xl bg-[#000000]/75 border border-white/[0.06] px-4 py-3">
                        <span class="text-slate-400">Code Ownership</span>
                        <span class="text-emerald-400 font-semibold">100% Yours</span>
                    </div>
                    <div class="flex items-center justify-between rounded-xl bg-[#000000]/75 border border-white/[0.06] px-4 py-3">
                        <span class="text-slate-400">Post-Launch Support</span>
                        <span class="text-neon-cyan font-semibold">Included</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 5. SPECIALIZED DIGITAL SERVICES -->
    <section id="services" class="py-20 md:py-24 border-t border-white/[0.07] space-y-12">
        <div data-reveal="up" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="space-y-3 max-w-2xl">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
                    Specialized Digital Services
                </h2>
                <p class="text-[#A1A8B8] text-base leading-relaxed">
                    End-to-end engineering, UI/UX design, and optimization focused on traffic and conversion.
                </p>
            </div>
            <a href="/solutions" class="glass-pill px-4 py-2.5 rounded-xl text-xs font-mono text-white uppercase tracking-wider shrink-0 self-start md:self-auto">
                View Pricing Plans &rarr;
            </a>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Service 1 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-indigo/10 border border-neon-indigo/25 flex items-center justify-center text-neon-indigo">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Website Development</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Custom, fast websites built with Laravel 10 and Tailwind CSS, tuned for responsiveness and SEO visibility.
                    </p>
                </div>
                <button type="button" onclick="selectService('Website Development')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-indigo border border-white/[0.08] hover:border-neon-indigo text-slate-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all">
                    Enquire For Web Dev &rarr;
                </button>
            </div>

            <!-- Service 2 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-cyan/10 border border-neon-cyan/25 flex items-center justify-center text-neon-cyan">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">App Development</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Native and cross-platform iOS &amp; Android apps powered by clean REST APIs and real-time notifications.
                    </p>
                </div>
                <button type="button" onclick="selectService('App Development')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-cyan border border-white/[0.08] hover:border-neon-cyan text-slate-200 hover:text-[#000000] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For App Dev &rarr;
                </button>
            </div>

            <!-- Service 3 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-amber/10 border border-neon-amber/25 flex items-center justify-center text-neon-amber">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">UI/UX &amp; Motion Design</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Interactive prototypes, glassmorphic design systems, and smooth scroll animations tailored for clarity.
                    </p>
                </div>
                <button type="button" onclick="selectService('UI/UX Design')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-amber border border-white/[0.08] hover:border-neon-amber text-slate-200 hover:text-[#000000] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For UI/UX &rarr;
                </button>
            </div>

            <!-- Service 4 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-indigo/10 border border-neon-indigo/25 flex items-center justify-center text-neon-indigo">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">E-Commerce Systems</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        High-converting storefronts with streamlined one-page checkouts, payment gateways, and inventory syncing.
                    </p>
                </div>
                <button type="button" onclick="selectService('E-Commerce Website Development')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-indigo border border-white/[0.08] hover:border-neon-indigo text-slate-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all">
                    Enquire For E-Commerce &rarr;
                </button>
            </div>

            <!-- Service 5 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-cyan/10 border border-neon-cyan/25 flex items-center justify-center text-neon-cyan">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">Brand &amp; Visual Systems</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Vector brand marks, custom product mockups, and cohesive visual identity systems for digital clarity.
                    </p>
                </div>
                <button type="button" onclick="selectService('Logo and Graphic Design')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-cyan border border-white/[0.08] hover:border-neon-cyan text-slate-200 hover:text-[#000000] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For Branding &rarr;
                </button>
            </div>

            <!-- Service 6 -->
            <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-6 flex flex-col justify-between space-y-6 group">
                <div class="space-y-4">
                    <div class="w-11 h-11 rounded-xl bg-neon-amber/10 border border-neon-amber/25 flex items-center justify-center text-neon-amber">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    </div>
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">SEO &amp; Conversion Growth</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Technical SEO audits, Core Web Vitals optimization, and funnel tracking that turn visits into leads.
                    </p>
                </div>
                <button type="button" onclick="selectService('SEO & Digital Marketing')" class="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-neon-amber border border-white/[0.08] hover:border-neon-amber text-slate-200 hover:text-[#000000] text-xs font-mono font-semibold uppercase tracking-wider transition-all">
                    Enquire For SEO &rarr;
                </button>
            </div>

            <!-- Service 7 Full Width Managed Care -->
            <div data-reveal-item class="lg:col-span-3 glass-panel glass-spotlight rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div class="space-y-3 max-w-2xl">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">Website Maintenance &amp; Managed Support</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">
                        Continuous uptime monitoring, automated database backups, security patching, and speed tuning so your site stays fast and reliable.
                    </p>
                </div>
                <button type="button" onclick="selectService('Website Maintenance')" class="glass-pill px-6 py-3 rounded-xl text-xs font-mono font-semibold text-white uppercase tracking-wider whitespace-nowrap self-start md:self-center">
                    Enquire For Care Plan &rarr;
                </button>
            </div>
        </div>
    </section>

</div>

<!-- 6. QUICK ENQUIRY SECTION -->
<section id="quick-enquiry" class="relative w-full border-t border-white/[0.07] bg-[#030304] overflow-hidden mt-8">
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_25%_50%,rgba(99,102,241,0.12),transparent_70%),radial-gradient(ellipse_50%_50%_at_80%_30%,rgba(6,182,212,0.09),transparent_65%)] pointer-events-none"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Left Copy -->
        <div data-reveal="up" class="lg:col-span-6 space-y-6">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero leading-tight">
                Let's build something fast and unforgettable.
            </h2>
            <p class="text-[#A1A8B8] text-base leading-relaxed max-w-lg">
                Share your product goals and timeline. Our team will reply within 24 hours with a clear technical roadmap and scope.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 max-w-lg">
                <div class="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-4 space-y-1">
                    <div class="font-mono text-xs text-white font-semibold">24h Turnaround</div>
                    <div class="text-xs text-[#A1A8B8]">Itemized roadmap &amp; timeline</div>
                </div>
                <div class="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-4 space-y-1">
                    <div class="font-mono text-xs text-white font-semibold">Direct Contact</div>
                    <div class="text-xs text-[#A1A8B8]">{{ \App\Models\Setting::getValue('contact_email', 'admin@infoiga.com') }}</div>
                </div>
            </div>
        </div>

        <!-- Right Minimal Glass Form -->
        <div data-reveal="up" class="lg:col-span-6">
            <div class="glass-panel rounded-3xl p-6 md:p-8 space-y-5">
                <div class="border-b border-white/[0.07] pb-4">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Request a Project Quote</h3>
                    <p class="text-xs text-[#A1A8B8] mt-0.5">Select any service above or fill in your requirements below.</p>
                </div>

                <form action="{{ route('enquiry.store') }}" method="POST" class="space-y-4">
                    @csrf
                    <input type="hidden" name="source" value="homepage_quick_enquiry">

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="name" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Full Name *</label>
                            <input type="text" id="name" name="name" required placeholder="Alex Rivera" class="w-full px-3.5 py-2.5 bg-[#000000]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="email" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Email Address *</label>
                            <input type="email" id="email" name="email" required placeholder="alex@company.com" class="w-full px-3.5 py-2.5 bg-[#000000]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors" />
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="space-y-1.5">
                            <label for="phone" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Phone Number *</label>
                            <input type="text" id="phone" name="phone" required placeholder="+1 (555) 000-0000" class="w-full px-3.5 py-2.5 bg-[#000000]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors" />
                        </div>
                        <div class="space-y-1.5">
                            <label for="service_select" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Interested Service *</label>
                            <select id="service_select" name="service" class="w-full px-3.5 py-2.5 bg-[#000000] border border-white/[0.09] rounded-xl text-white text-xs focus:outline-none focus:border-neon-indigo transition-colors">
                                <option value="Website Development">Website Development</option>
                                <option value="App Development">App Development</option>
                                <option value="UI/UX Design">UI/UX Design</option>
                                <option value="E-Commerce Website Development">E-Commerce Website Development</option>
                                <option value="Logo and Graphic Design">Logo and Graphic Design</option>
                                <option value="SEO & Digital Marketing">SEO &amp; Digital Marketing</option>
                                <option value="Website Maintenance">Website Maintenance</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <label for="message" class="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Project Details *</label>
                        <textarea id="message" name="message" rows="3" required placeholder="Tell us about your project goals, target launch, and key features..." class="w-full px-3.5 py-2.5 bg-[#000000]/80 border border-white/[0.09] rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-neon-indigo transition-colors"></textarea>
                    </div>

                    <button type="submit" class="w-full py-3 px-5 rounded-xl bg-neon-indigo hover:bg-indigo-500 text-white font-semibold text-xs tracking-wider uppercase shadow-neon-indigo transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
                        Submit Project Enquiry &rarr;
                    </button>
                </form>
            </div>
        </div>
    </div>
</section>

<script>
    function selectService(serviceName) {
        const select = document.getElementById('service_select');
        const message = document.getElementById('message');
        const enquirySection = document.getElementById('quick-enquiry');

        if (select) {
            for (let option of select.options) {
                if (option.value.toLowerCase().includes(serviceName.toLowerCase()) || serviceName.toLowerCase().includes(option.value.toLowerCase())) {
                    option.selected = true;
                    break;
                }
            }
        }

        if (message && !message.value) {
            message.value = `Hi, I am interested in your ${serviceName} service. Please get back to me with pricing and timeline details.`;
        }

        if (enquirySection) {
            enquirySection.scrollIntoView({ behavior: 'smooth' });
        }
    }
</script>
@endsection
