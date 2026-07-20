@extends('layouts.admin')

@section('title', 'System Enquiries // Secured Node')

@section('content')
<div class="space-y-12">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-slate-900 pb-6">
        <div class="space-y-1">
            <span class="font-mono text-xs text-neon-cyan font-bold tracking-widest uppercase">// SECURED CLIENT ENVIRONMENT</span>
            <h1 class="font-sans font-extrabold text-3xl text-white">System Enquiries</h1>
        </div>
    </div>

    <!-- Enquiries Table Section -->
    <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6">
        <div class="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <h3 class="font-sans font-bold text-lg text-white tracking-wide uppercase">All Enquiries</h3>
            <span class="text-xs text-slate-400 font-mono">Showing {{ $enquiries->firstItem() ?? 0 }}-{{ $enquiries->lastItem() ?? 0 }} of {{ $enquiries->total() }} entries</span>
        </div>

        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="border-b border-slate-850 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                        <th class="py-3 px-4">ID</th>
                        <th class="py-3 px-4">Name</th>
                        <th class="py-3 px-4">Email</th>
                        <th class="py-3 px-4">Phone</th>
                        <th class="py-3 px-4">Message</th>
                        <th class="py-3 px-4">Source</th>
                        <th class="py-3 px-4">Submitted At</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-900/60 font-mono text-xs text-slate-300">
                    @forelse($enquiries as $enquiry)
                        <tr class="hover:bg-slate-900/20 transition-colors">
                            <td class="py-3 px-4 text-slate-500">#{{ $enquiry->id }}</td>
                            <td class="py-3 px-4 text-white font-medium">{{ $enquiry->name }}</td>
                            <td class="py-3 px-4 text-neon-cyan">{{ $enquiry->email }}</td>
                            <td class="py-3 px-4">{{ $enquiry->phone }}</td>
                            <td class="py-3 px-4 max-w-xs break-words" title="{{ $enquiry->message }}">{{ $enquiry->message }}</td>
                            <td class="py-3 px-4">
                                <span class="px-2 py-0.5 rounded text-[10px] {{ $enquiry->source === 'contact_form' ? 'bg-neon-cyan/10 text-neon-cyan' : 'bg-neon-indigo/10 text-neon-indigo' }}">
                                    {{ $enquiry->source }}
                                </span>
                            </td>
                            <td class="py-3 px-4 text-slate-400">{{ $enquiry->created_at->format('Y-m-d H:i') }}</td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="7" class="py-8 text-center text-slate-500 uppercase tracking-wider">
                                // No enquiries received yet
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        @if($enquiries->hasPages())
            <div class="pt-4 border-t border-slate-800/80">
                {{ $enquiries->links() }}
            </div>
        @endif
    </div>
</div>
@endsection
