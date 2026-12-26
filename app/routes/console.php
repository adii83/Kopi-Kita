<?php

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

Artisan::command('kedai:akun', function () {
    if (! app()->environment('local')) {
        $this->error('Khusus lab lokal');

        return 1;
    }
    $file = base_path('.env.akun-lokal');
    $roles = ['admin', 'kasir', 'barista'];
    $emails = collect($roles)->mapWithKeys(fn ($role) => [$role => $role.'@kopikita.lan']);
    if (DB::table('users')->whereIn('email', $emails->values())->count() === count($roles)) {
        $this->info('Akun sudah disiapkan.');

        return;
    }
    $known = collect(file_exists($file) ? file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) : [])
        ->mapWithKeys(function ($line) {
            [$email, $password] = array_pad(preg_split('/\s+/', trim($line), 2), 2, null);

            return [$email => $password];
        });
    $lines = $known->map(fn ($password, $email) => $email.'   '.$password)->values()->all();
    DB::transaction(function () use (&$lines) {
        foreach (['admin', 'kasir', 'barista'] as $role) {
            $email = $role.'@kopikita.lan';
            if (DB::table('users')->where('email', $email)->exists()) {
                continue;
            }
            $pass = collect($lines)->first(fn ($line) => str_starts_with($line, $email.'   '));
            $pass = $pass ? preg_replace('/^'.preg_quote($email, '/').'\s+/', '', $pass) : Str::random(20);
            DB::table('users')->insert(['name' => ucfirst($role), 'email' => $email, 'password' => Hash::make($pass), 'role' => $role, 'created_at' => now(), 'updated_at' => now()]);
            if (! collect($lines)->contains(fn ($line) => str_starts_with($line, $email.'   '))) {
                $lines[] = $email.'   '.$pass;
            }
        }
    });
    if ($lines) {
        file_put_contents($file, implode(PHP_EOL, $lines));
    }
    $this->info('Akun lokal tersimpan di app/.env.akun-lokal');
});
