@extends('layouts.admin')

@section('title', 'Blog Management // Secured Node')

@section('content')
<div class="space-y-12">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-slate-900 pb-6">
        <div class="space-y-1">
            <span class="font-mono text-xs text-neon-cyan font-bold tracking-widest uppercase">// SECURED CLIENT ENVIRONMENT</span>
            <h1 class="font-sans font-extrabold text-3xl text-white">Blog Management</h1>
        </div>

        <button onclick="showCreateForm()" class="px-5 py-2.5 bg-neon-cyan text-obsidian font-bold tracking-wider rounded-xl shadow-neon-cyan transition-all duration-300 hover:scale-105 active:scale-95 uppercase text-xs">
            + Create New Post
        </button>
    </div>

    <!-- Create / Edit Form Section (Initially Hidden) -->
    <div id="blog-form-section" class="hidden glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6">
        <div class="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <h3 id="form-title" class="font-sans font-bold text-lg text-white tracking-wide uppercase">Create New Blog Post</h3>
            <button onclick="hideForm()" class="text-slate-400 hover:text-white font-mono text-xs uppercase">// CLOSE</button>
        </div>

        <form id="blog-form" action="{{ route('blog.store') }}" method="POST" class="space-y-6">
            @csrf
            <div id="method-field"></div>
            <input type="hidden" id="blog-id" name="id">

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <!-- Title -->
                <div class="md:col-span-2 space-y-1">
                    <label for="title" class="text-xs text-slate-400 font-mono uppercase">Title</label>
                    <input type="text" id="title" name="title" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
                </div>

                <!-- Status -->
                <div class="space-y-1">
                    <label for="status" class="text-xs text-slate-400 font-mono uppercase">Status</label>
                    <select id="status" name="status" class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-neon-cyan transition-colors duration-200">
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                    </select>
                </div>
            </div>

            <!-- Optional Image URL -->
            <div class="space-y-1">
                <label for="image" class="text-xs text-slate-400 font-mono uppercase">Image URL (Optional)</label>
                <input type="text" id="image" name="image" placeholder="https://example.com/image.jpg" class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200">
            </div>

            <!-- Content -->
            <div class="space-y-1">
                <label for="content" class="text-xs text-slate-400 font-mono uppercase">Content</label>
                <textarea id="content" name="content" rows="10" required class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors duration-200 font-mono leading-relaxed" placeholder="Write in markdown or plain text..."></textarea>
            </div>

            <div class="flex items-center space-x-4">
                <button type="submit" class="px-6 py-3 bg-neon-cyan text-obsidian font-bold tracking-wider rounded-xl shadow-neon-cyan transition-all duration-300 hover:scale-105 active:scale-95 uppercase text-xs">
                    Save Post
                </button>
                <button type="button" onclick="hideForm()" class="px-6 py-3 border border-slate-800 hover:bg-slate-900/40 text-slate-400 hover:text-white rounded-xl text-xs font-mono tracking-wider transition-all duration-200">
                    Cancel
                </button>
            </div>
        </form>
    </div>

    <!-- Blog Posts Table -->
    <div class="glass glass-glow-indigo rounded-3xl p-6 md:p-8 space-y-6">
        <div class="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <h3 class="font-sans font-bold text-lg text-white tracking-wide uppercase">All Blog Posts</h3>
            <span class="text-xs text-slate-400 font-mono">Showing {{ $blogs->firstItem() ?? 0 }}-{{ $blogs->lastItem() ?? 0 }} of {{ $blogs->total() }} entries</span>
        </div>

        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="border-b border-slate-850 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                        <th class="py-3 px-4">ID</th>
                        <th class="py-3 px-4">Title</th>
                        <th class="py-3 px-4">Slug</th>
                        <th class="py-3 px-4">Status</th>
                        <th class="py-3 px-4">Created At</th>
                        <th class="py-3 px-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-900/60 font-mono text-xs text-slate-300">
                    @forelse($blogs as $blog)
                        <tr class="hover:bg-slate-900/20 transition-colors">
                            <td class="py-3 px-4 text-slate-500">#{{ $blog->id }}</td>
                            <td class="py-3 px-4 text-white font-medium">{{ $blog->title }}</td>
                            <td class="py-3 px-4 text-slate-400">{{ $blog->slug }}</td>
                            <td class="py-3 px-4">
                                <span class="px-2 py-0.5 rounded text-[10px] {{ $blog->status === 'published' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-amber-400/10 text-amber-400' }}">
                                    {{ $blog->status }}
                                </span>
                            </td>
                            <td class="py-3 px-4 text-slate-400">{{ $blog->created_at->format('Y-m-d H:i') }}</td>
                            <td class="py-3 px-4 text-right">
                                <div class="inline-flex items-center space-x-3">
                                    <!-- Edit Button -->
                                    <button 
                                        onclick="showEditForm({{ $blog->id }}, {{ json_encode($blog->title) }}, {{ json_encode($blog->content) }}, '{{ $blog->status }}', '{{ $blog->image }}')"
                                        class="text-neon-cyan hover:text-white transition-colors"
                                        title="Edit"
                                    >
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                    </button>

                                    <!-- Delete Form -->
                                    <form action="{{ route('blog.destroy', $blog->id) }}" method="POST" class="inline" onsubmit="return confirm('Are you sure you want to delete this post?');">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="text-rose-500 hover:text-white transition-colors" title="Delete">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="6" class="py-8 text-center text-slate-500 uppercase tracking-wider">
                                // No blog posts created yet
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        @if($blogs->hasPages())
            <div class="pt-4 border-t border-slate-800/80">
                {{ $blogs->links() }}
            </div>
        @endif
    </div>
</div>

<script>
    function showCreateForm() {
        document.getElementById('blog-form-section').classList.remove('hidden');
        document.getElementById('form-title').innerText = 'Create New Blog Post';
        document.getElementById('blog-form').action = "{{ route('blog.store') }}";
        document.getElementById('method-field').innerHTML = '';
        
        // Reset fields
        document.getElementById('blog-id').value = '';
        document.getElementById('title').value = '';
        document.getElementById('content').value = '';
        document.getElementById('status').value = 'published';
        document.getElementById('image').value = '';
        
        // Scroll to form
        document.getElementById('blog-form-section').scrollIntoView({ behavior: 'smooth' });
    }

    function showEditForm(id, title, content, status, image) {
        document.getElementById('blog-form-section').classList.remove('hidden');
        document.getElementById('form-title').innerText = 'Edit Blog Post: ' + title;
        document.getElementById('blog-form').action = "/admin/blog/" + id;
        document.getElementById('method-field').innerHTML = '<input type="hidden" name="_method" value="PUT">';
        
        // Populate fields
        document.getElementById('blog-id').value = id;
        document.getElementById('title').value = title;
        document.getElementById('content').value = content;
        document.getElementById('status').value = status;
        document.getElementById('image').value = image || '';
        
        // Scroll to form
        document.getElementById('blog-form-section').scrollIntoView({ behavior: 'smooth' });
    }

    function hideForm() {
        document.getElementById('blog-form-section').classList.add('hidden');
    }
</script>
@endsection
