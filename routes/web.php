<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

use App\Http\Controllers\AdminSetupController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\SitemapController;
use App\Http\Controllers\Admin\DashboardController;


Route::post('/enquiry', [EnquiryController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('enquiry.store');


Route::get('/', function () {
    return view('home');
})->name('home');


Route::get('/about', function () {
    return view('about');
});

Route::get('/solutions', function () {
    return view('solutions');
});

Route::get('/case-studies', function () {
    return view('casestudies');
});

Route::get('/blog', [BlogController::class, 'index'])->name('public.blog.index');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('public.blog.show');
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');

Route::get('/contact', function () {
    return view('contact');
});

// Authentication Routes
Route::get('/login', [AuthController::class, 'showLoginForm'])->name('login');
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// One-Time Signed Admin Setup Routes (Generated via `php artisan admin:setup-link`)
Route::get('/admin/setup', [AdminSetupController::class, 'show'])
    ->middleware('signed')
    ->name('admin.setup.show');
Route::post('/admin/setup', [AdminSetupController::class, 'store'])
    ->middleware(['signed', 'throttle:10,1'])
    ->name('admin.setup.store');

// Protected Dashboard & Admin Routes
Route::middleware('auth')->prefix('admin')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('admin.dashboard');
    Route::get('/enquiries', [DashboardController::class, 'enquiries'])->name('admin.enquiries');
    
    // Blog management (single-page CRUD resource)
    Route::resource('/blog', \App\Http\Controllers\Admin\AdminBlogController::class)->names([
        'index' => 'blog.index',
        'store' => 'blog.store',
        'update' => 'blog.update',
        'destroy' => 'blog.destroy',
    ])->only(['index', 'store', 'update', 'destroy']);

    // CRM / Settings management
    Route::get('/crm', [\App\Http\Controllers\Admin\SettingController::class, 'index'])->name('crm.index');
    Route::post('/crm', [\App\Http\Controllers\Admin\SettingController::class, 'update'])->name('crm.update');
});




