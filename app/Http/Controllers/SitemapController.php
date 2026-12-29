<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function index(): Response
    {
        $staticUrls = [
            ['loc' => url('/'), 'priority' => '1.0', 'changefreq' => 'weekly'],
            ['loc' => url('/solutions'), 'priority' => '0.9', 'changefreq' => 'monthly'],
            ['loc' => url('/case-studies'), 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['loc' => url('/about'), 'priority' => '0.7', 'changefreq' => 'monthly'],
            ['loc' => url('/blog'), 'priority' => '0.8', 'changefreq' => 'weekly'],
            ['loc' => url('/contact'), 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['loc' => url('/privacy-policy'), 'priority' => '0.4', 'changefreq' => 'yearly'],
            ['loc' => url('/terms'), 'priority' => '0.4', 'changefreq' => 'yearly'],
        ];

        foreach (PageController::serviceSlugs() as $slug) {
            $staticUrls[] = ['loc' => url('/services/' . $slug), 'priority' => '0.85', 'changefreq' => 'monthly'];
        }

        foreach (PageController::industrySlugs() as $slug) {
            $staticUrls[] = ['loc' => url('/industries/' . $slug), 'priority' => '0.8', 'changefreq' => 'monthly'];
        }

        $posts = collect();
        try {
            $posts = Blog::where('status', 'published')
                ->orderByDesc('updated_at')
                ->get(['slug', 'updated_at']);
        } catch (\Throwable $e) {
            $posts = collect();
        }

        $xml = '<' . '?xml version="1.0" encoding="UTF-8"?' . ">\n"
            . view('sitemap', compact('staticUrls', 'posts'))->render();

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }
}
