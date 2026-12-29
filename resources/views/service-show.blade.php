@extends('layouts.app')

@section('title', $service['title'])
@section('meta_description', $service['meta_description'])

@push('schema')
@php
    $serviceSchema = [
        '@context' => 'https://schema.org',
        '@type' => 'Service',
        'name' => $service['title'],
        'description' => $service['meta_description'],
        'provider' => [
            '@type' => 'Organization',
            'name' => 'Info IGA',
            'url' => url('/'),
        ],
        'url' => url()->current(),
    ];
@endphp
<script type="application/ld+json">{!! json_encode($serviceSchema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
@endpush

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-16 md:space-y-24 pb-20">
    <!-- Hero -->
    <section class="pt-8 max-w-3xl space-y-5">
        <span data-reveal="hero" class="font-mono text-xs text-sky-400 uppercase tracking-widest block">{{ $service['eyebrow'] }}</span>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-gradient-hero">
            {{ $service['title'] }}
        </h1>
        <p data-reveal="hero" class="text-[#A1A8B8] text-base sm:text-lg leading-relaxed">
            {{ $service['subtitle'] }}
        </p>
        <div data-reveal="hero" class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a href="/contact" class="px-6 py-3 rounded-[14px] bg-neon-indigo hover:bg-sky-500 text-white text-sm font-semibold text-center shadow-neon-indigo transition-all">
                Start This Build &rarr;
            </a>
            <a href="/solutions" class="glass-pill px-6 py-3 rounded-[14px] text-sm font-semibold text-white text-center">
                View Packages &amp; Pricing
            </a>
        </div>
    </section>

    <!-- Deliverables Grid -->
    <section class="space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.07] pb-5">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-white">What Is Included</h2>
            <span class="font-mono text-xs text-sky-300">Typical Timeline: {{ $service['timeline'] }}</span>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @foreach ($service['deliverables'] as $item)
                <div data-reveal-item class="glass-panel glass-spotlight rounded-3xl p-7 space-y-3">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">{{ $item['title'] }}</h3>
                    <p class="text-sm text-[#A1A8B8] leading-relaxed">{{ $item['desc'] }}</p>
                </div>
            @endforeach
        </div>
    </section>

    <!-- Stack & Other Services -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-5 glass-panel rounded-3xl p-7 space-y-4">
            <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Core Stack Used</h3>
            <div class="flex flex-wrap gap-2 font-mono text-xs text-slate-300">
                @foreach ($service['stack'] as $tech)
                    <span class="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">{{ $tech }}</span>
                @endforeach
            </div>
        </div>

        <div class="lg:col-span-7 glass-panel rounded-3xl p-7 space-y-4">
            <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Explore Other Services</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                @foreach ($allServices as $key => $other)
                    @if ($key !== $slug)
                        <a href="{{ route('services.show', $key) }}" class="px-4 py-3 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:border-sky-400/40 text-xs font-mono text-slate-300 hover:text-white flex items-center justify-between transition-all">
                            <span>{{ $other['title'] }}</span>
                            <span class="text-sky-400">&rarr;</span>
                        </a>
                    @endif
                @endforeach
            </div>
        </div>
    </section>
</div>
@endsection
