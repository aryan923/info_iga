<?php

namespace Database\Seeders;

use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Seed Default Roles (Admin user is intentionally NOT seeded — use `php artisan admin:setup-link` or `php artisan admin:setup` via SSH)
        $adminRole = \App\Models\Role::updateOrCreate(
            ['slug' => 'admin'],
            ['name' => 'Administrator', 'description' => 'Full administrative control over all system modules.', 'status' => 'active']
        );

        $leadManagerRole = \App\Models\Role::updateOrCreate(
            ['slug' => 'lead-manager'],
            ['name' => 'Lead Manager', 'description' => 'Manages incoming client enquiries, lead triage, and CRM configuration.', 'status' => 'active']
        );

        $supportRole = \App\Models\Role::updateOrCreate(
            ['slug' => 'customer-support'],
            ['name' => 'Customer Support', 'description' => 'Reviews incoming enquiries and supports client communications.', 'status' => 'active']
        );

        $editorRole = \App\Models\Role::updateOrCreate(
            ['slug' => 'content-editor'],
            ['name' => 'Content & SEO Editor', 'description' => 'Creates, edits, and publishes blog articles and SEO content.', 'status' => 'active']
        );

        // Clean up legacy unused generic 'user' role if no users are attached
        \App\Models\Role::where('slug', 'user')->whereDoesntHave('users')->delete();

        // Seed Default Permissions
        $permissions = [
            // User Management
            ['name' => 'View Users', 'slug' => 'view_users', 'group' => 'User Management', 'description' => 'View system user list and details.'],
            ['name' => 'Create Users', 'slug' => 'create_users', 'group' => 'User Management', 'description' => 'Create new system users.'],
            ['name' => 'Edit Users', 'slug' => 'edit_users', 'group' => 'User Management', 'description' => 'Update existing user details.'],
            ['name' => 'Delete Users', 'slug' => 'delete_users', 'group' => 'User Management', 'description' => 'Delete system users.'],

            // Role Management
            ['name' => 'View Roles', 'slug' => 'view_roles', 'group' => 'Role Management', 'description' => 'View role list and permission mappings.'],
            ['name' => 'Create Roles', 'slug' => 'create_roles', 'group' => 'Role Management', 'description' => 'Create new user roles.'],
            ['name' => 'Edit Roles', 'slug' => 'edit_roles', 'group' => 'Role Management', 'description' => 'Update existing roles and permissions.'],
            ['name' => 'Delete Roles', 'slug' => 'delete_roles', 'group' => 'Role Management', 'description' => 'Delete existing roles.'],

            // Permissions
            ['name' => 'View Permissions', 'slug' => 'view_permissions', 'group' => 'Permissions', 'description' => 'View available system permissions.'],

            // Blogs
            ['name' => 'View Blogs', 'slug' => 'view_blogs', 'group' => 'Blogs', 'description' => 'View blog articles list.'],
            ['name' => 'Create Blogs', 'slug' => 'create_blogs', 'group' => 'Blogs', 'description' => 'Create new blog articles.'],
            ['name' => 'Edit Blogs', 'slug' => 'edit_blogs', 'group' => 'Blogs', 'description' => 'Update existing blog articles.'],
            ['name' => 'Delete Blogs', 'slug' => 'delete_blogs', 'group' => 'Blogs', 'description' => 'Delete blog articles.'],

            // Enquiries
            ['name' => 'View Enquiries', 'slug' => 'view_enquiries', 'group' => 'Enquiries', 'description' => 'View customer enquiries and submission details.'],
            ['name' => 'Delete Enquiries', 'slug' => 'delete_enquiries', 'group' => 'Enquiries', 'description' => 'Delete customer enquiries.'],

            // Settings
            ['name' => 'View Settings', 'slug' => 'view_settings', 'group' => 'Settings', 'description' => 'View application settings.'],
            ['name' => 'Edit Settings', 'slug' => 'edit_settings', 'group' => 'Settings', 'description' => 'Update application settings.'],
        ];

        $permissionMap = [];
        foreach ($permissions as $perm) {
            $createdPerm = \App\Models\Permission::updateOrCreate(
                ['slug' => $perm['slug']],
                ['name' => $perm['name'], 'group' => $perm['group'], 'description' => $perm['description']]
            );
            $permissionMap[$perm['slug']] = $createdPerm->id;
        }

        // Attach permissions to roles
        $adminRole->permissions()->sync(array_values($permissionMap));

        $leadManagerRole->permissions()->sync(array_values(array_intersect_key($permissionMap, array_flip([
            'view_enquiries',
            'delete_enquiries',
            'view_settings',
        ]))));

        $supportRole->permissions()->sync(array_values(array_intersect_key($permissionMap, array_flip([
            'view_enquiries',
        ]))));

        $editorRole->permissions()->sync(array_values(array_intersect_key($permissionMap, array_flip([
            'view_blogs',
            'create_blogs',
            'edit_blogs',
            'delete_blogs',
        ]))));

        // Seed default site settings
        $defaultSettings = [
            'site_name'       => 'Info IGA',
            'contact_email'   => 'contact@infoiga.com',
            'contact_phone'   => '+1 (555) 019-2834',
            'contact_address' => '123 Integration Way, Silicon Valley, CA',
            'footer_text'     => '© ' . date('Y') . ' Info IGA. All rights reserved.',
            'per_page'        => '10',
        ];

        foreach ($defaultSettings as $key => $value) {
            \App\Models\Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }
    }
}
