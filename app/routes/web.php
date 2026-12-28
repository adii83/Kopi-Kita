<?php

use App\Http\Controllers\CafeController as Cafe;
use App\Http\Controllers\StaffController as Staff;
use Illuminate\Support\Facades\Route;

Route::get('/', [Cafe::class, 'home'])->name('home');
Route::get('/meja/{seat}', [Cafe::class, 'home'])->whereNumber('seat');
Route::inertia('/identitas', 'Identitas')->name('brand');
Route::inertia('/staf', 'Staf')->name('login');
Route::post('/pesanan', [Cafe::class, 'place'])->middleware('throttle:30,1');
Route::get('/pesanan', [Cafe::class, 'mine']);
Route::post('/pesanan/{id}/ulasan', [Cafe::class, 'review'])->whereNumber('id')->middleware('throttle:10,1');
Route::post('/masuk', [Staff::class, 'login'])->middleware('throttle:8,1');
Route::middleware('auth:staff')->group(function () {
    Route::post('/keluar', [Staff::class, 'logout']);
    Route::get('/panel', [Staff::class, 'panel']);
    Route::post('/shift', [Staff::class, 'shift']);
    Route::post('/proses/{id}', [Staff::class, 'process'])->whereNumber('id');
    Route::post('/kelola/{section}', [Staff::class, 'save']);
});
