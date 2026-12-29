@extends('layouts.app')

@section('title', $title)
@section('meta_description', $metaDescription)

@section('content')
<div class="max-w-4xl mx-auto px-4 md:px-8 space-y-10 pb-20">
    <section class="pt-8 space-y-3 border-b border-white/[0.07] pb-6">
        <span class="font-mono text-xs text-sky-400 uppercase tracking-widest block">Legal &amp; Compliance</span>
        <h1 class="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-gradient-hero">
            {{ $title }}
        </h1>
        <p class="font-mono text-xs text-slate-500">Last updated: {{ $updated }}</p>
    </section>

    <div class="glass-panel rounded-3xl p-7 sm:p-10 space-y-8">
        @foreach ($sections as $section)
            <section class="space-y-2.5">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-xl text-white">{{ $section['heading'] }}</h2>
                <p class="text-sm text-[#A1A8B8] leading-relaxed">{{ $section['body'] }}</p>
            </section>
        @endforeach
    </div>
</div>
@endsection
