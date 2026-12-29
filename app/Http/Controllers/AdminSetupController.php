<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class AdminSetupController extends Controller
{
    public function show(Request $request)
    {
        $token = (string) $request->query('token', '');
        $tokenHash = hash('sha256', $token);

        if ($token === '' || !Cache::has("admin_setup:{$tokenHash}")) {
            abort(403, 'This admin setup link has expired or has already been used.');
        }

        return view('auth.setup', [
            'token'     => $token,
            'actionUrl' => $request->fullUrl(),
        ]);
    }

    public function store(Request $request)
    {
        $token = (string) $request->query('token', '');
        $tokenHash = hash('sha256', $token);

        if ($token === '' || !Cache::pull("admin_setup:{$tokenHash}")) {
            abort(403, 'This admin setup link has expired or has already been used.');
        }

        $validated = $request->validate([
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'email', 'max:255'],
            'password' => ['required', 'confirmed', Password::min(10)->mixedCase()->numbers()],
        ]);

        $adminRole = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['name' => 'Administrator', 'description' => 'Full administrative control over all system modules.', 'status' => 'active']
        );

        $user = User::updateOrCreate(
            ['email' => $validated['email']],
            [
                'name'              => $validated['name'],
                'password'          => Hash::make($validated['password']),
                'email_verified_at' => now(),
                'remember_token'    => Str::random(10),
            ]
        );

        $user->roles()->syncWithoutDetaching([$adminRole->id]);

        auth()->login($user);
        $request->session()->regenerate();

        return redirect()->route('admin.dashboard');
    }
}
