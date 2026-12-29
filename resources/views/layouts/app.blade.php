<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>@yield('title', 'Fast, Interactive Web Engineering') | Info IGA</title>

    <!-- Meta Descriptions & Canonical for SEO -->
    <meta name="description" content="@yield('meta_description', 'High-craft web development, interactive interfaces, and full-stack cloud systems built for speed and conversion.')">
    <meta name="robots" content="@yield('robots', 'index, follow')">
    <link rel="canonical" href="@yield('canonical', url()->current())">

    <!-- Open Graph / Social Previews -->
    <meta property="og:type" content="@yield('og_type', 'website')">
    <meta property="og:site_name" content="Info IGA">
    <meta property="og:title" content="@yield('title', 'Fast, Interactive Web Engineering') | Info IGA">
    <meta property="og:description" content="@yield('meta_description', 'High-craft web development, interactive interfaces, and full-stack cloud systems built for speed and conversion.')">
    <meta property="og:url" content="@yield('canonical', url()->current())">
    <meta property="og:image" content="@yield('og_image', asset('images/projects/project-fintech.jpg'))">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="@yield('title', 'Fast, Interactive Web Engineering') | Info IGA">
    <meta name="twitter:description" content="@yield('meta_description', 'High-craft web development, interactive interfaces, and full-stack cloud systems built for speed and conversion.')">
    <meta name="twitter:image" content="@yield('og_image', asset('images/projects/project-fintech.jpg'))">

    <!-- Structured Data (JSON-LD) -->
    @php
        $orgSchema = [
            '@context' => 'https://schema.org',
            '@type' => 'Organization',
            'name' => 'Info IGA',
            'url' => url('/'),
            'email' => \App\Models\Setting::getValue('contact_email', 'contact@infoiga.com'),
            'description' => 'Custom web engineering, interactive UI/UX, e-commerce platforms, and full-stack cloud systems.',
        ];
    @endphp
    <script type="application/ld+json">{!! json_encode($orgSchema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
    @stack('schema')

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- Vite Assets -->
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-black text-[#F4F6FB] min-h-screen flex flex-col antialiased selection:bg-neon-indigo selection:text-white relative">

    <!-- Subtle Spatial Stardust & Deep-Space Horizon Atmosphere -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div class="absolute -top-[24%] left-1/2 -translate-x-1/2 w-[78%] h-[46%] bg-sky-500/[0.032] rounded-full blur-[170px]"></div>
        <div class="absolute top-[36%] -left-[12%] w-[42%] h-[42%] bg-sky-400/[0.022] rounded-full blur-[160px]"></div>
        <div class="absolute -bottom-[20%] -right-[10%] w-[46%] h-[44%] bg-sky-500/[0.035] rounded-full blur-[160px]"></div>
    </div>
    <canvas id="spatial-stardust" class="fixed inset-0 w-full h-full pointer-events-none -z-10 block" aria-hidden="true"></canvas>

    <!-- Lusion-style Floating Cursor Pill for Featured Projects -->
    <div id="project-cursor-pill" class="fixed top-0 left-0 z-[70] pointer-events-none opacity-0 scale-90 transition-[opacity,transform] duration-200 hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[11px] font-mono font-semibold tracking-wider text-white uppercase">
        <span>VIEW CASE</span>
        <svg class="w-3.5 h-3.5 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16" />
        </svg>
    </div>

    <!-- Header Navigation -->
    @include('layouts.navbar')

    <!-- Main Content -->
    <main class="flex-grow pt-24 md:pt-28 pb-0">
        @yield('content')
    </main>

    <!-- Footer -->
    @include('layouts.footer')
</body>
</html>
