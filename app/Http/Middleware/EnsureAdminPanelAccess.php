<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminPanelAccess
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        if (! $user) {
            abort(403, 'Unauthorized.');
        }

        $user->loadMissing('roles.permissions');

        if ($user->hasRole('admin') || $user->roles->flatMap->permissions->isNotEmpty()) {
            return $next($request);
        }

        abort(403, 'Your account does not have admin panel access.');
    }
}
