<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $t) {
            $t->string('role')->nullable();
            $t->boolean('active')->default(true);
        });
        Schema::create('products', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('category');
            $t->integer('price');
            $t->string('description');
            $t->integer('photo');
            $t->boolean('available')->default(true);
            $t->boolean('archived')->default(false);
        });
        DB::table('products')->insert([
            ['name' => 'Kopi Susu Aren', 'category' => 'Kopi', 'price' => 24000, 'description' => 'Espresso, susu segar, dan gula aren cair.', 'photo' => 0],
            ['name' => 'Matcha Susu', 'category' => 'Nonkopi', 'price' => 28000, 'description' => 'Matcha kocok dengan susu segar dan es.', 'photo' => 1],
            ['name' => 'Kroisan Mentega', 'category' => 'Roti', 'price' => 22000, 'description' => 'Pastri berlapis dengan mentega, disajikan hangat.', 'photo' => 2],
        ]);
        Schema::create('cafe_settings', function (Blueprint $t) {
            $t->id();
            $t->integer('tables');
            $t->string('address')->nullable();
            $t->string('hours')->nullable();
            $t->string('contact')->nullable();
            $t->integer('discount')->default(0);
        });
        DB::table('cafe_settings')->insert(['tables' => 12]);
        Schema::create('shifts', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->constrained();
            $t->dateTime('opened');
            $t->dateTime('closed')->nullable();
        });
        Schema::create('orders', function (Blueprint $t) {
            $t->id();
            $t->uuid('request_id')->unique();
            $t->string('owner')->index();
            $t->string('customer');
            $t->integer('seat');
            $t->string('note')->nullable();
            $t->json('items');
            $t->integer('discount');
            $t->bigInteger('total');
            $t->string('method');
            $t->bigInteger('received')->nullable();
            $t->foreignId('shift_id')->nullable()->constrained();
            $t->dateTime('paid_at')->nullable()->index();
            $t->string('status')->default('pending')->index();
            $t->timestamps();
        });
        Schema::create('activities', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->constrained();
            $t->string('event');
            $t->dateTime('at');
        });
    }

    public function down(): void
    {
        foreach (['activities', 'orders', 'shifts', 'cafe_settings', 'products'] as $table) {
            Schema::dropIfExists($table);
        }
        Schema::table('users', fn (Blueprint $t) => $t->dropColumn(['role', 'active']));
    }
};
