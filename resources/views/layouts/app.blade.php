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
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- Vite Assets -->
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-white text-[#0F172A] min-h-screen flex flex-col antialiased selection:bg-[#2563EB] selection:text-white relative">

    <!-- Header Navigation -->
    @include('layouts.navbar')

    <!-- Main Content -->
    <main class="flex-grow pt-16 pb-0">
        @yield('content')
    </main>

    <!-- Footer -->
    @include('layouts.footer')
</body>
</html>
