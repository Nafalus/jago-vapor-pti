<?php

use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\CategoryAdminController;
use App\Http\Controllers\Admin\CategoryProductController;
use App\Http\Controllers\Admin\ProductController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'CekCategory:1'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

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

    Route::prefix('category-product')->name('category-product.')->group(function () {
        Route::get('/', [CategoryProductController::class, 'index'])->name('index');
        Route::post('/', [CategoryProductController::class, 'store'])->name('store');
        Route::put('/{id}', [CategoryProductController::class, 'update'])->name('update');
        Route::delete('/{id}', [CategoryProductController::class, 'destroy'])->name('destroy');
    });

    Route::prefix('product')->name('product.')->group(function () {
        Route::get('/', [ProductController::class, 'index'])->name('index');
        Route::post('/', [ProductController::class, 'store'])->name('store');
        Route::put('/{id}', [ProductController::class, 'update'])->name('update');
        Route::delete('/{id}', [ProductController::class, 'destroy'])->name('destroy');
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
