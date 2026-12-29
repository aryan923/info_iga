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
use App\Http\Controllers\PageController;
use App\Http\Controllers\SitemapController;
use App\Http\Controllers\Admin\AccessControlController;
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
Route::get('/services/{slug}', [PageController::class, 'service'])->name('services.show');
Route::get('/industries/{slug}', [PageController::class, 'industry'])->name('industries.show');
Route::get('/privacy-policy', [PageController::class, 'privacy'])->name('privacy');
Route::get('/terms', [PageController::class, 'terms'])->name('terms');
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

// Protected Dashboard & Admin Routes (Role & Permission Enforced)
Route::middleware(['auth', 'admin.access'])->prefix('admin')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('admin.dashboard');
    Route::get('/enquiries', [DashboardController::class, 'enquiries'])
        ->middleware('permission:view_enquiries')
        ->name('admin.enquiries');

    // Blog management (single-page CRUD resource)
    Route::get('/blog', [\App\Http\Controllers\Admin\AdminBlogController::class, 'index'])
        ->middleware('permission:view_blogs')
        ->name('blog.index');
    Route::post('/blog', [\App\Http\Controllers\Admin\AdminBlogController::class, 'store'])
        ->middleware('permission:create_blogs')
        ->name('blog.store');
    Route::put('/blog/{blog}', [\App\Http\Controllers\Admin\AdminBlogController::class, 'update'])
        ->middleware('permission:edit_blogs')
        ->name('blog.update');
    Route::delete('/blog/{blog}', [\App\Http\Controllers\Admin\AdminBlogController::class, 'destroy'])
        ->middleware('permission:delete_blogs')
        ->name('blog.destroy');

    // CRM / Settings management
    Route::get('/crm', [\App\Http\Controllers\Admin\SettingController::class, 'index'])
        ->middleware('permission:view_settings')
        ->name('crm.index');
    Route::post('/crm', [\App\Http\Controllers\Admin\SettingController::class, 'update'])
        ->middleware('permission:edit_settings')
        ->name('crm.update');

    // Access Control (Users, Roles & Permissions — Administrator role only)
    Route::middleware('role:admin')->prefix('access')->group(function () {
        Route::get('/', [AccessControlController::class, 'index'])->name('admin.access.index');
        Route::post('/users', [AccessControlController::class, 'storeUser'])->name('admin.access.users.store');
        Route::patch('/users/{user}/role', [AccessControlController::class, 'updateUserRole'])->name('admin.access.users.role');
        Route::delete('/users/{user}', [AccessControlController::class, 'deleteUser'])->name('admin.access.users.destroy');
        Route::post('/roles', [AccessControlController::class, 'storeRole'])->name('admin.access.roles.store');
        Route::put('/roles/{role}/permissions', [AccessControlController::class, 'updateRolePermissions'])->name('admin.access.roles.permissions');
    });
});




