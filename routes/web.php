<?php

use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\CategoryAdminController;
use App\Http\Controllers\Admin\CategoryProductController;
use App\Http\Controllers\Admin\CollaborationController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\TransactionController as AdminTransactionController;
use App\Http\Controllers\Auth\GoogleController;
use App\Http\Controllers\Guest\CartController;
use App\Http\Controllers\Guest\CheckoutController;
use App\Http\Controllers\Guest\GuestController;
use App\Http\Controllers\Guest\ProductReviewController;
use App\Http\Controllers\Guest\TransactionController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [GuestController::class, 'index'])->name('home');

Route::prefix('produk')->name('product.')->group(function () {
    Route::get('/', [GuestController::class, 'product'])->name('index');
    Route::get('/{slug}', [GuestController::class, 'show'])->name('show');
});

Route::middleware('auth')->group(function () {
    Route::prefix('cart')->name('cart.')->group(function () {
        Route::get('/', [CartController::class, 'index'])->name('index');
        Route::post('/', [CartController::class, 'store'])->name('store');
        Route::put('/{id}', [CartController::class, 'update'])->name('update');
        Route::delete('/{id}', [CartController::class, 'destroy'])->name('destroy');
    });

    Route::post('/product-reviews', [ProductReviewController::class, 'store'])->name('product.reviews');
    Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout.page');

    Route::prefix('transaction')->name('transaction.')->group(function () {
        Route::get('/', [TransactionController::class, 'index'])->name('index');
        Route::post('/', [TransactionController::class, 'store'])->name('store');
        Route::get('/{id}', [TransactionController::class, 'show'])->name('show');
        Route::get('/{id}/invoice', [TransactionController::class, 'invoice'])->name('invoice');
    });
});

Route::middleware(['auth', 'CekCategory:1'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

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

    Route::prefix('collaboration')->name('collaboration.')->group(function () {
        Route::get('/', [CollaborationController::class, 'index'])->name('index');
        Route::post('/', [CollaborationController::class, 'store'])->name('store');
        Route::put('/{id}', [CollaborationController::class, 'update'])->name('update');
        Route::delete('/{id}', [CollaborationController::class, 'destroy'])->name('destroy');
    });

    Route::prefix('transaction')->name('transaction.')->group(function () {
        Route::get('/', [AdminTransactionController::class, 'index'])->name('index');
        Route::get('/{id}', [AdminTransactionController::class, 'show'])->name('show');
        Route::put('/{id}', [AdminTransactionController::class, 'update'])->name('update');
    });
});

Route::get('/auth/google/redirect', [GoogleController::class, 'redirect'])->name('login.google.redirect');
Route::get('/login/google/callback', [GoogleController::class, 'callback'])->name('login.google.callback');

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
