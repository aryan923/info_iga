@extends('layouts.app')

@section('title', 'Insights & Engineering Blog')
@section('meta_description', 'Engineering guides on Laravel performance, edge caching, clean UI architecture, and conversion-focused web development.')

@section('content')
<section class="bg-white py-14 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-3xl mx-auto text-center space-y-6">
        <span data-reveal="hero" class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest block">Engineering Notes</span>
        <h1 data-reveal="hero" class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#0F172A]">
            Blog &amp; Insights
        </h1>
        <p data-reveal="hero" class="text-[#475569] text-base sm:text-lg leading-relaxed">
            Plain-English guides, frontend performance techniques, and backend architecture notes from our engineering studio.
        </p>

        <div data-reveal="hero" class="flex flex-wrap items-center justify-center gap-2 pt-2">
            <button type="button" data-filter-btn="all" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-[#2563EB] text-white border-[#2563EB] transition-all cursor-pointer">All</button>
            <button type="button" data-filter-btn="architecture" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white text-slate-600 border-slate-200 hover:border-slate-300 transition-all cursor-pointer">Architecture</button>
            <button type="button" data-filter-btn="performance" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white text-slate-600 border-slate-200 hover:border-slate-300 transition-all cursor-pointer">Performance</button>
            <button type="button" data-filter-btn="design" class="px-4 py-1.5 rounded-full text-xs font-mono border bg-white text-slate-600 border-slate-200 hover:border-slate-300 transition-all cursor-pointer">Visual UX</button>
        </div>
    </div>
</section>

<section class="bg-[#F8FAFC] py-16 md:py-20 px-4 md:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
        @if(isset($posts) && $posts->isNotEmpty())
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                @foreach($posts as $post)
                    <article data-filter-item data-filter-tags="architecture,performance" class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-5 group">
                        <div class="space-y-4">
                            @if($post->image)
                                <div class="aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                                    <img src="{{ $post->image }}" alt="{{ $post->title }}" class="w-full h-full object-cover" loading="lazy" />
                                </div>
                            @endif
                            <span class="font-mono text-[10px] text-[#2563EB] tracking-widest uppercase font-semibold block">Published Article</span>
                            <h2 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                                <a href="{{ route('public.blog.show', $post->slug) }}">{{ $post->title }}</a>
                            </h2>
                            <p class="text-[#475569] text-xs leading-relaxed">
                                {{ \Illuminate\Support\Str::limit(strip_tags($post->content), 140) }}
                            </p>
                        </div>
                        <div class="pt-4 border-t border-slate-100 flex justify-between items-center text-xs font-mono">
                            <span class="text-slate-500">{{ optional($post->created_at)->format('M d, Y') }}</span>
                            <a href="{{ route('public.blog.show', $post->slug) }}" class="text-[#2563EB] font-semibold hover:underline">Read Article &rarr;</a>
                        </div>
                    </article>
                @endforeach
            </div>
        @endif

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article data-filter-item data-filter-tags="architecture,performance" class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-5 group">
                <div class="space-y-3">
                    <span class="font-mono text-[10px] text-[#2563EB] tracking-widest uppercase font-semibold block">Architecture</span>
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        Building Sub-400ms Laravel + Vite Experiences
                    </h2>
                    <p class="text-[#475569] text-sm leading-relaxed">
                        How asset pre-bundling, route caching, and clean front-end engineering replace bloated stacks with near-instant responsiveness.
                    </p>
                </div>
                <div class="pt-4 border-t border-slate-100 flex justify-between items-center text-xs font-mono">
                    <span class="text-slate-500">5 min read</span>
                    <a href="/contact" class="text-[#2563EB] font-semibold hover:underline">Discuss Stack &rarr;</a>
                </div>
            </article>

            <article data-filter-item data-filter-tags="performance" class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-5 group">
                <div class="space-y-3">
                    <span class="font-mono text-[10px] text-[#2563EB] tracking-widest uppercase font-semibold block">Performance</span>
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        Making Websites Load Instantly with Edge Caching
                    </h2>
                    <p class="text-[#475569] text-sm leading-relaxed">
                        Practical caching strategies, database query indexing, and asset compression techniques that keep response times fast under traffic spikes.
                    </p>
                </div>
                <div class="pt-4 border-t border-slate-100 flex justify-between items-center text-xs font-mono">
                    <span class="text-slate-500">4 min read</span>
                    <a href="/case-studies" class="text-[#2563EB] font-semibold hover:underline">See Benchmarks &rarr;</a>
                </div>
            </article>

            <article data-filter-item data-filter-tags="design,performance" class="clean-card glass-spotlight rounded-2xl p-6 flex flex-col justify-between space-y-5 group">
                <div class="space-y-3">
                    <span class="font-mono text-[10px] text-[#2563EB] tracking-widest uppercase font-semibold block">Visual UX</span>
                    <h2 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        Conversion-First UI Without Visual Bloat
                    </h2>
                    <p class="text-[#475569] text-sm leading-relaxed">
                        Why crisp light-mode hierarchy, clear typography, and interactive product previews outperform heavy decorative animations.
                    </p>
                </div>
                <div class="pt-4 border-t border-slate-100 flex justify-between items-center text-xs font-mono">
                    <span class="text-slate-500">4 min read</span>
                    <a href="/solutions" class="text-[#2563EB] font-semibold hover:underline">Explore UI &rarr;</a>
                </div>
            </article>
        </div>
    </div>
</section>
@endsection
