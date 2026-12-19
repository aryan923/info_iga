<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>@yield('title', 'Fast, Interactive Web Engineering') | Info IGA</title>

    <!-- Meta Descriptions for SEO -->
    <meta name="description" content="@yield('meta_description', 'High-craft web development, interactive infographics, and full-stack cloud systems built for speed and conversion.')">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- Vite Assets -->
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-black text-[#F4F6FB] min-h-screen flex flex-col antialiased selection:bg-neon-indigo selection:text-white relative">

    <!-- Resend-style whisper-subtle studio light bloom -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div class="absolute -top-[22%] left-1/2 -translate-x-1/2 w-[70%] h-[45%] bg-white/[0.025] rounded-full blur-[160px]"></div>
        <div class="absolute -bottom-[20%] -right-[10%] w-[40%] h-[40%] bg-neon-indigo/[0.045] rounded-full blur-[150px]"></div>
    </div>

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
