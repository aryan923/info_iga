@extends('layouts.app')

@section('title', $post->title)
@section('meta_description', \Illuminate\Support\Str::limit(strip_tags($post->content), 155))
@section('og_type', 'article')
@if($post->image)
    @section('og_image', $post->image)
@endif

@push('schema')
@php
    $articleSchema = [
        '@context' => 'https://schema.org',
        '@type' => 'Article',
        'headline' => $post->title,
        'description' => \Illuminate\Support\Str::limit(strip_tags($post->content), 155),
        'datePublished' => optional($post->created_at)->toIso8601String(),
        'dateModified' => optional($post->updated_at)->toIso8601String(),
        'author' => [
            '@type' => 'Organization',
            'name' => 'Info IGA',
        ],
        'mainEntityOfPage' => url()->current(),
    ];
@endphp
<script type="application/ld+json">{!! json_encode($articleSchema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
@endpush

@section('content')
<div class="max-w-4xl mx-auto px-4 md:px-8 space-y-10 pb-20">
    <div class="pt-6">
        <a href="/blog" class="inline-flex items-center gap-2 font-mono text-xs text-sky-400 hover:text-white transition-colors uppercase tracking-wider">
            <span>&larr;</span>
            <span>Back to Blog</span>
        </a>
    </div>

    <article class="glass-panel rounded-3xl p-7 sm:p-10 space-y-8">
        <header class="space-y-4 border-b border-white/[0.07] pb-6">
            <div class="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-400">
                <span class="text-sky-400 uppercase tracking-widest">Engineering Note</span>
                <span>&bull;</span>
                <span>{{ optional($post->created_at)->format('M d, Y') }}</span>
            </div>
            <h1 class="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-gradient-hero leading-tight">
                {{ $post->title }}
            </h1>
        </header>

        @if($post->image)
            <div class="aspect-video rounded-2xl overflow-hidden border border-white/[0.08] bg-[#040509]">
                <img src="{{ $post->image }}" alt="{{ $post->title }}" class="w-full h-full object-cover">
            </div>
        @endif

        <div class="text-[#C7CDD9] text-base leading-relaxed whitespace-pre-line space-y-4">
            {{ $post->content }}
        </div>
    </article>

    <div class="glass-panel rounded-3xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
            <h2 class="font-[family-name:var(--font-display)] font-bold text-lg text-white">Need help engineering a similar system?</h2>
            <p class="text-xs text-[#A1A8B8]">Talk directly with our engineering team and get an itemized roadmap.</p>
        </div>
        <a href="/contact" class="px-5 py-2.5 rounded-xl bg-neon-indigo hover:bg-sky-500 text-white text-xs font-mono font-semibold uppercase tracking-wider shadow-neon-indigo transition-all shrink-0 text-center">
            Start a Project &rarr;
        </a>
    </div>
</div>
@endsection
