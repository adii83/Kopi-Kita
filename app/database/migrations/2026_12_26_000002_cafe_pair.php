<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    private const ORIGINAL = ['name' => 'Roti Pisang', 'description' => 'Sepotong roti pisang panggang dengan remah yang lembut.', 'price' => 20000];
    private const PAIR = ['name' => 'Paket Kopi & Kroisan', 'description' => 'Kroisan mentega hangat dan satu kopi susu aren reguler.', 'price' => 42000];

    private function replaceSample(array $from, array $to): void
    {
        if (! DB::table('products')->where('name', $to['name'])->exists()) {
            DB::table('products')->where($from)->where(['category' => 'Roti', 'photo' => 9, 'available' => true, 'archived' => false])->update($to);
        }
    }

    public function up(): void
    {
        $this->replaceSample(self::ORIGINAL, self::PAIR);
    }

    public function down(): void
    {
        $this->replaceSample(self::PAIR, self::ORIGINAL);
    }
};
