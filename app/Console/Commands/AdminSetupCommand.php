<?php

namespace App\Console\Commands;

use App\Models\Role;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class AdminSetupCommand extends Command
{
    /**
     * The name and signature of the console command.
     */
    protected $signature = 'admin:setup';

    /**
     * The console command description.
     */
    protected $description = 'Create an administrator account directly from the SSH CLI';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $name = $this->ask('Admin full name');
        $email = $this->ask('Admin email address');
        $password = $this->secret('Admin password (min 10 characters)');
        $confirm = $this->secret('Confirm password');

        if ($password !== $confirm) {
            $this->error('Passwords do not match.');
            return self::FAILURE;
        }

        $validator = Validator::make(
            ['name' => $name, 'email' => $email, 'password' => $password],
            [
                'name'     => ['required', 'string', 'max:255'],
                'email'    => ['required', 'email', 'max:255'],
                'password' => ['required', 'string', 'min:10'],
            ]
        );

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) {
                $this->error($error);
            }
            return self::FAILURE;
        }

        $adminRole = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['name' => 'Administrator', 'description' => 'Full administrative control over all system modules.', 'status' => 'active']
        );

        $user = User::updateOrCreate(
            ['email' => $email],
            [
                'name'              => $name,
                'password'          => Hash::make($password),
                'email_verified_at' => now(),
                'remember_token'    => Str::random(10),
            ]
        );

        $user->roles()->syncWithoutDetaching([$adminRole->id]);

        $this->info("Administrator account ready for {$user->email}.");

        return self::SUCCESS;
    }
}
