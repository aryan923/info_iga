@extends('layouts.admin')

@section('title', 'Access Control & RBAC')

@section('content')
<div class="space-y-10">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-900 pb-6">
        <div class="space-y-1">
            <span class="font-mono text-xs text-sky-400 font-bold tracking-widest uppercase">// ACCESS CONTROL (RBAC)</span>
            <h1 class="font-sans font-extrabold text-3xl text-white">Users, Roles &amp; Permissions</h1>
            <p class="text-xs text-slate-400">Manage team accounts, assign roles, and control granular permissions across the admin panel.</p>
        </div>
    </div>

    @if ($errors->any())
        <div class="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-400 font-mono space-y-1">
            @foreach ($errors->all() as $error)
                <div>&times; {{ $error }}</div>
            @endforeach
        </div>
    @endif

    <!-- Team Users & Create User -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Users Table -->
        <div class="lg:col-span-8 glass rounded-3xl p-6 space-y-5 overflow-x-auto">
            <div class="flex items-center justify-between">
                <h2 class="font-sans font-bold text-lg text-white">Team Accounts ({{ $users->count() }})</h2>
                <span class="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Role Assignment</span>
            </div>

            <table class="w-full text-left border-collapse min-w-[540px]">
                <thead>
                    <tr class="border-b border-white/[0.07] font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                        <th class="py-3 px-3">User</th>
                        <th class="py-3 px-3">Assigned Role</th>
                        <th class="py-3 px-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-white/[0.06] text-xs">
                    @foreach ($users as $user)
                        @php $currentRoleId = optional($user->roles->first())->id; @endphp
                        <tr class="hover:bg-white/[0.02]">
                            <td class="py-3.5 px-3">
                                <div class="font-semibold text-white">{{ $user->name }}</div>
                                <div class="font-mono text-[11px] text-slate-400">{{ $user->email }}</div>
                            </td>
                            <td class="py-3.5 px-3">
                                <form action="{{ route('admin.access.users.role', $user) }}" method="POST" class="flex items-center gap-2">
                                    @csrf
                                    @method('PATCH')
                                    <select name="role_id" class="bg-[#040509] border border-white/[0.1] rounded-lg px-2.5 py-1.5 text-xs text-white font-mono">
                                        @foreach ($roles as $role)
                                            <option value="{{ $role->id }}" {{ $currentRoleId === $role->id ? 'selected' : '' }}>
                                                {{ $role->name }}
                                            </option>
                                        @endforeach
                                    </select>
                                    <button type="submit" class="px-2.5 py-1.5 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-300 hover:bg-sky-500/25 font-mono text-[10px] uppercase cursor-pointer">
                                        Save
                                    </button>
                                </form>
                            </td>
                            <td class="py-3.5 px-3 text-right">
                                @if ($user->id !== auth()->id())
                                    <form action="{{ route('admin.access.users.destroy', $user) }}" method="POST" class="inline" onsubmit="return confirm('Remove this user?');">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="px-2.5 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-400 hover:bg-rose-500/20 font-mono text-[10px] uppercase cursor-pointer">
                                            Remove
                                        </button>
                                    </form>
                                @else
                                    <span class="font-mono text-[10px] text-emerald-400">Current Session</span>
                                @endif
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>

        <!-- Add Team User -->
        <div class="lg:col-span-4 glass rounded-3xl p-6 space-y-5">
            <h2 class="font-sans font-bold text-lg text-white">Add Team User</h2>
            <form action="{{ route('admin.access.users.store') }}" method="POST" class="space-y-4">
                @csrf
                <div class="space-y-1">
                    <label class="font-mono text-[10px] text-slate-400 uppercase block">Name</label>
                    <input type="text" name="name" required class="w-full bg-[#040509] border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-sky-400" placeholder="Editor Name">
                </div>
                <div class="space-y-1">
                    <label class="font-mono text-[10px] text-slate-400 uppercase block">Email</label>
                    <input type="email" name="email" required class="w-full bg-[#040509] border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-sky-400" placeholder="editor@infoiga.com">
                </div>
                <div class="space-y-1">
                    <label class="font-mono text-[10px] text-slate-400 uppercase block">Password (min 8 chars)</label>
                    <input type="password" name="password" required class="w-full bg-[#040509] border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-sky-400">
                </div>
                <div class="space-y-1">
                    <label class="font-mono text-[10px] text-slate-400 uppercase block">Role</label>
                    <select name="role_id" class="w-full bg-[#040509] border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs text-white font-mono">
                        @foreach ($roles as $role)
                            <option value="{{ $role->id }}">{{ $role->name }}</option>
                        @endforeach
                    </select>
                </div>
                <button type="submit" class="w-full py-2.5 rounded-xl bg-neon-indigo hover:bg-sky-500 text-white font-mono text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer">
                    Create User &rarr;
                </button>
            </form>
        </div>
    </div>

    <!-- Roles & Permissions Matrix -->
    <div class="space-y-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 class="font-sans font-bold text-xl text-white">Roles &amp; Permission Matrix</h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            @foreach ($roles as $role)
                <form action="{{ route('admin.access.roles.permissions', $role) }}" method="POST" class="glass rounded-3xl p-6 space-y-5">
                    @csrf
                    @method('PUT')
                    <div class="flex items-start justify-between gap-3 border-b border-white/[0.07] pb-4">
                        <div>
                            <div class="flex items-center gap-2">
                                <h3 class="font-sans font-bold text-lg text-white">{{ $role->name }}</h3>
                                <span class="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.1] font-mono text-[10px] text-sky-300">{{ $role->slug }}</span>
                            </div>
                            <p class="text-xs text-slate-400 mt-1">{{ $role->description }}</p>
                        </div>
                        <span class="font-mono text-[11px] text-slate-400 shrink-0">{{ $role->users_count }} users</span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        @foreach ($permissionGroups as $groupName => $perms)
                            <div class="rounded-2xl border border-white/[0.07] bg-[#040509]/80 p-3.5 space-y-2">
                                <div class="font-mono text-[10px] text-sky-400 uppercase tracking-wider">{{ $groupName }}</div>
                                @foreach ($perms as $perm)
                                    <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                                        <input type="checkbox" name="permissions[]" value="{{ $perm->id }}"
                                            {{ $role->permissions->contains('id', $perm->id) ? 'checked' : '' }}
                                            class="rounded border-white/20 bg-black text-sky-500 focus:ring-sky-500">
                                        <span>{{ $perm->name }}</span>
                                    </label>
                                @endforeach
                            </div>
                        @endforeach
                    </div>

                    <button type="submit" class="px-4 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-300 font-mono text-xs uppercase tracking-wider cursor-pointer transition-all">
                        Update {{ $role->name }} Permissions
                    </button>
                </form>
            @endforeach
        </div>

        <!-- Create Custom Role -->
        <form action="{{ route('admin.access.roles.store') }}" method="POST" class="glass rounded-3xl p-6 space-y-5">
            @csrf
            <h3 class="font-sans font-bold text-lg text-white">Create Custom Role</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="space-y-1">
                    <label class="font-mono text-[10px] text-slate-400 uppercase block">Role Name</label>
                    <input type="text" name="name" required placeholder="e.g. Blog Editor" class="w-full bg-[#040509] border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-sky-400">
                </div>
                <div class="space-y-1">
                    <label class="font-mono text-[10px] text-slate-400 uppercase block">Description</label>
                    <input type="text" name="description" placeholder="Can publish and edit blog articles" class="w-full bg-[#040509] border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-sky-400">
                </div>
            </div>
            <div class="flex flex-wrap gap-3 pt-1">
                @foreach ($permissionGroups->flatten() as $perm)
                    <label class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/[0.08] bg-[#040509] text-xs text-slate-300 cursor-pointer">
                        <input type="checkbox" name="permissions[]" value="{{ $perm->id }}" class="rounded border-white/20 bg-black text-sky-500">
                        <span>{{ $perm->name }}</span>
                    </label>
                @endforeach
            </div>
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-neon-indigo hover:bg-sky-500 text-white font-mono text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all">
                Create Role &rarr;
            </button>
        </form>
    </div>
</div>
@endsection
