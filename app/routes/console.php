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
    if (file_exists($file)) {
        $this->info('Akun sudah disiapkan.');

        return;
    }
    $lines = [];
    DB::transaction(function () use (&$lines) {
        foreach (['admin', 'kasir', 'barista'] as $role) {
            $email = $role.'@kopikita.lan';
            if (DB::table('users')->where('email', $email)->exists()) {
                continue;
            }
            $pass = Str::random(20);
            DB::table('users')->insert(['name' => ucfirst($role), 'email' => $email, 'password' => Hash::make($pass), 'role' => $role, 'created_at' => now(), 'updated_at' => now()]);
            $lines[] = $email.'   '.$pass;
        }
    });
    if ($lines) {
        file_put_contents($file, implode(PHP_EOL, $lines));
    }
    $this->info('Akun lokal tersimpan di app/.env.akun-lokal');
});
