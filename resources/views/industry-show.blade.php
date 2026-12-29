@extends('layouts.app')

@section('title', $industry['title'] . ' Solutions')
@section('meta_description', $industry['meta_description'])

@section('content')
<div class="max-w-7xl mx-auto px-4 md:px-8 space-y-16 md:space-y-24 pb-20">
    <!-- Hero -->
    <section class="pt-8 max-w-3xl space-y-5">
        <span data-reveal="hero" class="font-mono text-xs text-sky-400 uppercase tracking-widest block">{{ $industry['eyebrow'] }}</span>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-gradient-hero">
            {{ $industry['title'] }}
        </h1>
        <p data-reveal="hero" class="text-[#A1A8B8] text-base sm:text-lg leading-relaxed">
            {{ $industry['subtitle'] }}
        </p>
        <div data-reveal="hero" class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a href="/contact" class="px-6 py-3 rounded-[14px] bg-neon-indigo hover:bg-sky-500 text-white text-sm font-semibold text-center shadow-neon-indigo transition-all">
                Discuss Your Project &rarr;
            </a>
            <a href="/case-studies" class="glass-pill px-6 py-3 rounded-[14px] text-sm font-semibold text-white text-center">
                View Case Studies
            </a>
        </div>
    </section>

    <!-- Challenges vs Engineered Solutions -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="glass-panel rounded-3xl p-7 md:p-8 space-y-5">
            <span class="font-mono text-xs text-slate-400 uppercase tracking-widest block">Common Bottlenecks</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">What Slows Teams Down</h2>
            <ul class="space-y-3 text-sm text-[#A1A8B8]">
                @foreach ($industry['challenges'] as $challenge)
                    <li class="flex items-start gap-2.5">
                        <span class="text-slate-500 mt-0.5">&bull;</span>
                        <span>{{ $challenge }}</span>
                    </li>
                @endforeach
            </ul>
        </div>

        <div class="glass-panel border-beam rounded-3xl p-7 md:p-8 space-y-5">
            <span class="font-mono text-xs text-sky-400 uppercase tracking-widest block">How Info IGA Solves It</span>
            <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-white">What We Engineer</h2>
            <ul class="space-y-3 text-sm text-slate-200">
                @foreach ($industry['solutions'] as $solution)
                    <li class="flex items-start gap-2.5">
                        <span class="text-sky-400 mt-0.5">&#10003;</span>
                        <span>{{ $solution }}</span>
                    </li>
                @endforeach
            </ul>
        </div>
    </section>

    <!-- Other Verticals -->
    <section class="glass-panel rounded-3xl p-7 space-y-4">
        <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Other Industries We Build For</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            @foreach ($allIndustries as $key => $other)
                @if ($key !== $slug)
                    <a href="{{ route('industries.show', $key) }}" class="px-4 py-3 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:border-sky-400/40 text-xs font-mono text-slate-300 hover:text-white flex items-center justify-between transition-all">
                        <span>{{ $other['title'] }}</span>
                        <span class="text-sky-400">&rarr;</span>
                    </a>
                @endif
            @endforeach
        </div>
    </section>
</div>
@endsection
