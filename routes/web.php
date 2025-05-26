<?php

use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\CategoryAdminController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::prefix('admin')->name('admin.')->group(function () {
        Route::prefix('category-admin')->name('category-admin.')->group(function () {
            Route::get('/', [CategoryAdminController::class, 'index'])->name('index');
            Route::post('/', [CategoryAdminController::class, 'store'])->name('store');
            Route::put('/{id}', [CategoryAdminController::class, 'update'])->name('update');
            Route::delete('/{id}', [CategoryAdminController::class, 'destroy'])->name('destroy');
        });

        Route::prefix('admin-user')->name('admin-user.')->group(function () {
            Route::get('/', [AdminController::class, 'index'])->name('index');
            Route::post('/', [AdminController::class, 'store'])->name('store');
            Route::put('/{id}', [AdminController::class, 'update'])->name('update');
            Route::delete('/{id}', [AdminController::class, 'destroy'])->name('destroy');
        });
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
