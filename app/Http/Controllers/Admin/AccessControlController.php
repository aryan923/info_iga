<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class AccessControlController extends Controller
{
    public function index()
    {
        $users = User::with('roles')->orderByDesc('id')->get();
        $roles = Role::with('permissions')->withCount('users')->orderBy('id')->get();
        $permissionGroups = Permission::orderBy('group')->orderBy('id')->get()->groupBy('group');

        return view('admin.access.index', compact('users', 'roles', 'permissionGroups'));
    }

    public function storeUser(Request $request)
    {
        $validated = $request->validate([
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', Password::min(8)],
            'role_id'  => ['required', 'exists:roles,id'],
        ]);

        $user = User::create([
            'name'              => $validated['name'],
            'email'             => $validated['email'],
            'password'          => Hash::make($validated['password']),
            'email_verified_at' => now(),
            'remember_token'    => Str::random(10),
        ]);

        $user->roles()->sync([$validated['role_id']]);

        return redirect()->route('admin.access.index')->with('success', "User {$user->email} created and role assigned.");
    }

    public function updateUserRole(Request $request, User $user)
    {
        $validated = $request->validate([
            'role_id' => ['required', 'exists:roles,id'],
        ]);

        if ($user->id === auth()->id()) {
            $newRole = Role::find($validated['role_id']);
            if ($newRole && $newRole->slug !== 'admin') {
                return back()->withErrors(['role' => 'You cannot remove your own Administrator role.']);
            }
        }

        $user->roles()->sync([$validated['role_id']]);

        return redirect()->route('admin.access.index')->with('success', "Role updated for {$user->email}.");
    }

    public function deleteUser(User $user)
    {
        if ($user->id === auth()->id()) {
            return back()->withErrors(['user' => 'You cannot delete your own active admin account.']);
        }

        $email = $user->email;
        $user->roles()->detach();
        $user->delete();

        return redirect()->route('admin.access.index')->with('success', "User {$email} removed.");
    }

    public function storeRole(Request $request)
    {
        $validated = $request->validate([
            'name'          => ['required', 'string', 'max:100'],
            'description'   => ['nullable', 'string', 'max:255'],
            'permissions'   => ['nullable', 'array'],
            'permissions.*' => ['exists:permissions,id'],
        ]);

        $slug = Str::slug($validated['name']);
        if (Role::where('slug', $slug)->exists()) {
            $slug .= '-' . rand(100, 999);
        }

        $role = Role::create([
            'name'        => $validated['name'],
            'slug'        => $slug,
            'description' => $validated['description'] ?? '',
            'status'      => 'active',
        ]);

        $role->permissions()->sync($validated['permissions'] ?? []);

        return redirect()->route('admin.access.index')->with('success', "Role '{$role->name}' created.");
    }

    public function updateRolePermissions(Request $request, Role $role)
    {
        $validated = $request->validate([
            'permissions'   => ['nullable', 'array'],
            'permissions.*' => ['exists:permissions,id'],
        ]);

        $role->permissions()->sync($validated['permissions'] ?? []);

        return redirect()->route('admin.access.index')->with('success', "Permissions updated for role '{$role->name}'.");
    }
}
