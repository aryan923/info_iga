@extends('layouts.app')

@section('title', $industry['title'] . ' Solutions')
@section('meta_description', $industry['meta_description'])

@section('content')
<section class="bg-white py-14 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-3xl mx-auto text-center space-y-5">
        <span data-reveal="hero" class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest block">{{ $industry['eyebrow'] }}</span>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#0F172A]">
            {{ $industry['title'] }}
        </h1>
        <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg leading-relaxed">
            {{ $industry['subtitle'] }}
        </p>
        <div data-reveal="hero" class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2 max-w-xs sm:max-w-none mx-auto">
            <a href="/contact" class="px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold text-center shadow-sm transition-all">
                Discuss Your Project &rarr;
            </a>
            <a href="/case-studies" class="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-sm font-semibold text-[#0F172A] text-center">
                View Case Studies
            </a>
        </div>
    </div>
</section>

<section class="bg-[#F8FAFC] py-16 md:py-20 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="clean-card rounded-2xl p-7 md:p-8 space-y-5">
                <span class="font-mono text-xs text-slate-500 uppercase tracking-widest block">Common Bottlenecks</span>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">What Slows Teams Down</h2>
                <ul class="space-y-3 text-sm text-[#475569]">
                    @foreach ($industry['challenges'] as $challenge)
                        <li class="flex items-start gap-2.5">
                            <span class="text-slate-400 mt-0.5">&bull;</span>
                            <span>{{ $challenge }}</span>
                        </li>
                    @endforeach
                </ul>
            </div>

            <div class="clean-card border-[#2563EB]/30 rounded-2xl p-7 md:p-8 space-y-5">
                <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest block">How Info IGA Solves It</span>
                <h2 class="font-[family-name:var(--font-display)] font-bold text-2xl text-[#0F172A]">What We Engineer</h2>
                <ul class="space-y-3 text-sm text-[#0F172A]">
                    @foreach ($industry['solutions'] as $solution)
                        <li class="flex items-start gap-2.5">
                            <span class="text-[#2563EB] font-bold mt-0.5">&#10003;</span>
                            <span>{{ $solution }}</span>
                        </li>
                    @endforeach
                </ul>
            </div>
        </div>

        <div class="clean-card rounded-2xl p-7 space-y-4">
            <h3 class="font-[family-name:var(--font-display)] font-bold text-lg text-[#0F172A]">Other Industries We Build For</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                @foreach ($allIndustries as $key => $other)
                    @if ($key !== $slug)
                        <a href="{{ route('industries.show', $key) }}" class="px-4 py-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#2563EB] text-xs font-mono text-[#0F172A] flex items-center justify-between transition-all">
                            <span>{{ $other['title'] }}</span>
                            <span class="text-[#2563EB]">&rarr;</span>
                        </a>
                    @endif
                @endforeach
            </div>
        </div>
    </div>
</section>
@endsection
