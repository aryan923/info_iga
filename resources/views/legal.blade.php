@extends('layouts.app')

@section('title', $title)
@section('meta_description', $metaDescription)

@section('content')
<section class="bg-white py-14 md:py-20 px-4 md:px-8 border-b border-slate-200">
    <div class="max-w-3xl mx-auto text-center space-y-3">
        <span class="font-mono text-xs text-[#2563EB] font-semibold uppercase tracking-widest block">Legal &amp; Compliance</span>
        <h1 class="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl tracking-[-0.03em] text-[#0F172A]">
            {{ $title }}
        </h1>
        <p class="font-mono text-xs text-slate-500">Last updated: {{ $updated }}</p>
    </div>
</section>

<section class="bg-[#F8FAFC] py-14 md:py-20 px-4 md:px-8">
    <div class="max-w-4xl mx-auto clean-card rounded-3xl p-7 sm:p-10 space-y-8">
        @foreach ($sections as $section)
            <section class="space-y-2.5">
                <h2 class="font-[family-name:var(--font-display)] font-bold text-xl text-[#0F172A]">{{ $section['heading'] }}</h2>
                <p class="text-sm text-[#475569] leading-relaxed">{{ $section['body'] }}</p>
            </section>
        @endforeach
    </div>
</section>
@endsection
