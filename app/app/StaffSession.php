<?php

namespace App;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

final class StaffSession
{
    // Keep each login independent of concurrent writes to the shared browser session.
    private static function key(Request $request, string $tab): string
    {
        return 'staff:'.hash('sha256', $request->session()->getId().':'.$tab);
    }

    public static function start(Request $request, User $user): string
    {
        $tab = Str::random(64);
        $stored = Cache::put(self::key($request, $tab), $user->id, config('session.lifetime') * 60);
        abort_unless($stored, 503);

        return $tab;
    }

    public static function user(Request $request): ?User
    {
        $tab = $request->header('X-Staff-Tab');
        if (! is_string($tab) || strlen($tab) !== 64) {
            return null;
        }

        $key = self::key($request, $tab);
        $id = Cache::get($key);
        if (! $id) {
            return null;
        }

        $user = User::where('active', true)->whereIn('role', ['admin', 'kasir', 'barista'])->find($id);
        if (! $user) {
            Cache::forget($key);

            return null;
        }

        return Cache::touch($key, config('session.lifetime') * 60) ? $user : null;
    }

    public static function end(Request $request): void
    {
        Cache::forget(self::key($request, $request->header('X-Staff-Tab')));
    }
}
