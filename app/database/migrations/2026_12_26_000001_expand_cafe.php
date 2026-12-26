<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->unsignedTinyInteger('rating')->nullable();
            $table->string('highlight')->nullable();
        });

        $menu = [
            ['Americano', 'Kopi', 18000, 'Espresso dan air mineral dengan sentuhan pahit yang ringan.', 3],
            ['Caffè Latte', 'Kopi', 26000, 'Espresso lembut dengan susu segar dan lapisan busa tipis.', 4],
            ['Kopi Susu Vanila', 'Kopi', 27000, 'Kopi susu dingin dengan aroma vanila yang lembut.', 5],
            ['Cokelat Susu', 'Nonkopi', 25000, 'Cokelat pekat dengan susu segar dan taburan kakao.', 6],
            ['Teh Lemon', 'Nonkopi', 18000, 'Teh hitam, perasan lemon, dan irisan lemon segar.', 7],
            ['Roti Kayu Manis', 'Roti', 23000, 'Roti gulung lembut berisi gula cokelat dan kayu manis.', 8],
            ['Roti Pisang', 'Roti', 20000, 'Sepotong roti pisang panggang dengan remah yang lembut.', 9],
            ['Jus Jeruk', 'Nonkopi', 21000, 'Jeruk peras segar dengan rasa manis dan asam yang seimbang.', 10],
            ['Kukis Cokelat', 'Roti', 15000, 'Kukis mentega dengan potongan cokelat dan sedikit garam laut.', 11],
        ];
        foreach ($menu as [$name, $category, $price, $description, $photo]) {
            if (! DB::table('products')->where('name', $name)->exists()) {
                DB::table('products')->insert(compact('name', 'category', 'price', 'description', 'photo'));
            }
        }
    }

    public function down(): void
    {
        // Preserve menu edits and products referenced by historical orders.
        Schema::table('orders', fn (Blueprint $table) => $table->dropColumn(['rating', 'highlight']));
    }
};
