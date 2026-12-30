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
<section class="bg-white py-14 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-3xl mx-auto text-center space-y-5">
        <span data-reveal="hero" class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest block">{{ $service['eyebrow'] }}</span>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#0F172A]">
            {{ $service['title'] }}
        </h1>
        <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg leading-relaxed">
            {{ $service['subtitle'] }}
        </p>
        <div data-reveal="hero" class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2 max-w-xs sm:max-w-none mx-auto">
            <a href="/contact" class="px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold text-center shadow-sm transition-all">
                Start This Build &rarr;
            </a>
            <a href="/solutions" class="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-sm font-semibold text-[#0F172A] text-center">
                View Packages &amp; Pricing
            </a>
        </div>
    </div>
</section>

<section class="bg-[#F8FAFC] py-16 md:py-20 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div class="max-w-2xl mx-auto text-center space-y-2">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl text-[#0F172A]">What Is Included</h2>
            <span class="font-mono text-xs text-[#2563EB] font-semibold block">Typical Timeline: {{ $service['timeline'] }}</span>
        </div>

        <div data-reveal="stagger" class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @foreach ($service['deliverables'] as $item)
                <div data-reveal-item class="clean-card glass-spotlight rounded-2xl p-7 space-y-3">
                    <h3 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">{{ $item['title'] }}</h3>
                    <p class="text-sm text-[#475569] leading-relaxed">{{ $item['desc'] }}</p>
                </div>
            @endforeach
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div class="lg:col-span-5 clean-card rounded-2xl p-7 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Core Stack Used</h3>
                <div class="flex flex-wrap gap-2 font-mono text-xs text-slate-700">
                    @foreach ($service['stack'] as $tech)
                        <span class="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-slate-200">{{ $tech }}</span>
                    @endforeach
                </div>
            </div>

            <div class="lg:col-span-7 clean-card rounded-2xl p-7 space-y-4">
                <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Explore Other Services</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    @foreach ($allServices as $key => $other)
                        @if ($key !== $slug)
                            <a href="{{ route('services.show', $key) }}" class="px-4 py-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#2563EB] text-xs font-mono text-[#0F172A] flex items-center justify-between transition-all">
                                <span>{{ $other['title'] }}</span>
                                <span class="text-[#2563EB]">&rarr;</span>
                            </a>
                        @endif
                    @endforeach
                </div>
            </div>
        </div>
    </div>
</section>
@endsection
