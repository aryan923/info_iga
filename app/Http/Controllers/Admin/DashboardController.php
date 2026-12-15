<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use App\Models\Enquiries;
use App\Models\Setting;
use App\Models\User;
use App\Models\Role;
use App\Models\Permission;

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
        $perPage = (int) Setting::getValue('per_page', 10);
        $enquiries = Enquiries::orderBy('id', 'desc')->paginate($perPage);
        return view('admin.enquiries.index', compact('enquiries'));
    }

    public function counts()
    {
        $enquiries = Enquiries::count();
        return view('admin.dashboard', compact('enquiries'));
    }

    public function list()
    {
        $perPage = (int) Setting::getValue('per_page', 10);
        $enquiries = Enquiries::orderBy('id', 'desc')->paginate($perPage);
        return view('admin.dashboard', compact('enquiries'));
    }

    public function createUsers(Request $request){

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
            'role_id' => 'required|exists:roles,id',
        ]);

        unset($validated['role_id']);

        $user = User::create($validated);
        $user->roles()->sync($validated['role_id']);

        return response()->json([
            'success' => true,
            'message' => 'User created successfully.',
        ]);


    }

    public function updateUser(Request $request, $id){

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $id,
            'password' => 'nullable|string|min:6',
            'role_id' => 'required|exists:roles,id',
        ]);

        unset($validated['role_id']);

        $user = User::findOrFail($id);
        $user->update($validated);
        $user->roles()->sync($validated['role_id']);

        return response()->json([
            'success' => true,
            'message' => 'User updated successfully.',
        ]);
        
    }

    public function deleteUser($id){

        $user = User::findOrFail($id);
        $user->delete();

        return response()->json([
            'success' => true,
            'message' => 'User deleted successfully.',
        ]);
        
    }
    public function getUsers(){

        $perPage = (int) Setting::getValue('per_page', 10);

        $user = User::with('roles')->latest()->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $user,
        ]);
        
    }

    public function searchUsers(Request $request){

        $search = $request->input('search');
        $user = User::with('roles')->where('name', 'like', "%{$search}%")
        ->orWhere('email', 'like', "%{$search}%")
        ->latest()
        ->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $user,
        ]);
        
    }

    public function createRoles(Request $request){

        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:roles,name',
            'status' => 'required|in:active,inactive',
            'permissions' => 'nullable|array',
            'description' => 'nullable|string',
        ]);

        $permissions = $validated['permissions'] ?? [];
        unset($validated['permissions']);

        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['name']);
        }

        $role = Role::create($validated);
        if (!empty($permissions)) {
            $role->permissions()->sync($permissions);
        }

        return response()->json([
            'success' => true,
            'message' => 'Role created successfully.',
            'role' => $role,
        ]);
        
    }

    public function getRoles(){

        $perPage = (int) Setting::getValue('per_page', 10);

        $roles = Role::with('permissions')->latest()->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $roles,
        ]);
        
    }

    public function updateRole(Request $request, $id){

        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:roles,name,' . $id,
            'status' => 'required|in:active,inactive',
            'permissions' => 'nullable|array',
            'description' => 'nullable|string',
        ]);

        $permissions = $validated['permissions'] ?? [];
        unset($validated['permissions']);

        $role = Role::findOrFail($id);
        $role->update($validated);
        $role->permissions()->sync($permissions);

        return response()->json([
            'success' => true,
            'message' => 'Role updated successfully.',
        ]);
        
    }

    public function deleteRole($id){

        $role = Role::findOrFail($id);
        $role->delete();

        return response()->json([
            'success' => true,
            'message' => 'Role deleted successfully.',
        ]);
        
    }

    public function getPermissions(){

        $permissions = Permission::orderBy('group', 'asc')->orderBy('name', 'asc')->get();

        return response()->json([
            'success' => true,
            'data' => $permissions,
        ]);
        
    }
}



