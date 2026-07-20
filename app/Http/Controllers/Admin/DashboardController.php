<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Enquiries;

class DashboardController extends Controller
{
    public function index()
    {
        return $this->overview();
    }

    public function overview()
    {
        $enquiriesCount = Enquiries::count();
        $blogsCount = \App\Models\Blog::count();
        $recentEnquiries = Enquiries::orderBy('id', 'desc')->take(3)->get();
        
        return view('admin.dashboard', compact('enquiriesCount', 'blogsCount', 'recentEnquiries'));
    }

    public function enquiries()
    {
        $enquiries = Enquiries::orderBy('id', 'desc')->paginate(10);
        return view('admin.enquiries.index', compact('enquiries'));
    }

    public function counts()
    {
        $enquiries = Enquiries::count();
        return view('admin.dashboard', compact('enquiries'));
    }

    public function list()
    {
        $enquiries = Enquiries::orderBy('id', 'desc')->paginate(10);
        return view('admin.dashboard', compact('enquiries'));
    }
}



