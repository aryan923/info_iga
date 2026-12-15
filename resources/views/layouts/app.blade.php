<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>@yield('title', 'Cyber-Organic Tech') | Infographic Agency</title>
    
    <!-- Meta Descriptions for SEO -->
    <meta name="description" content="@yield('meta_description', 'High-contrast, cyber-organic data-forward solutions connecting front-end, back-end, and cloud automation.')">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- Vite Assets -->
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-obsidian text-slate-100 min-h-screen flex flex-col antialiased selection:bg-neon-indigo selection:text-white relative">
    
    <!-- Ambient glowing backgrounds -->
    <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-indigo/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-cyan/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>

    <!-- Header Navigation -->
    @include('layouts.navbar')

    <!-- Main Content -->
    <main class="flex-grow pt-36 md:pt-44 pb-0">
        @yield('content')
    </main>

    <!-- Footer -->
    @include('layouts.footer')
</body>
</html>
