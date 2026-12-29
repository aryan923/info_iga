<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Str;

class AdminSetupLinkCommand extends Command
{
    /**
     * The name and signature of the console command.
     */
    protected $signature = 'admin:setup-link {--minutes=15 : Link expiration time in minutes}';

    /**
     * The console command description.
     */
    protected $description = 'Generate a one-time, time-limited signed URL to create an administrator account';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $minutes = max(1, min(60, (int) $this->option('minutes')));
        $rawToken = Str::random(64);
        $tokenHash = hash('sha256', $rawToken);

        Cache::put("admin_setup:{$tokenHash}", true, now()->addMinutes($minutes));

        $signedUrl = URL::temporarySignedRoute(
            'admin.setup.show',
            now()->addMinutes($minutes),
            ['token' => $rawToken]
        );

        $this->newLine();
        $this->info('One-Time Admin Setup Link Generated');
        $this->line("Expires in: {$minutes} minutes (single-use only)");
        $this->newLine();
        $this->line($signedUrl);
        $this->newLine();

        return self::SUCCESS;
    }
}
