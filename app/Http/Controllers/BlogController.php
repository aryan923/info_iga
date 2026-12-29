<?php

namespace App\Http\Controllers;

use App\Models\Blog;

class BlogController extends Controller
{
    public function index()
    {
        $posts = collect();
        try {
            $posts = Blog::where('status', 'published')
                ->orderByDesc('id')
                ->get();
        } catch (\Throwable $e) {
            $posts = collect();
        }

        return view('blog', compact('posts'));
    }

    public function show(string $slug)
    {
        $post = Blog::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        return view('blog-show', compact('post'));
    }
}
