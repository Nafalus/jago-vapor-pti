<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $cartIds = explode(',', $request->input('cart_ids', ''));
        $carts = Cart::with('product')
            ->where('user_id', Auth::id())
            ->whereIn('id', $cartIds)
            ->get();

        $stockIssues = [];
        foreach ($carts as $cart) {
            if (!$cart->product || $cart->product->stock < $cart->quantity) {
                $stockIssues[] = [
                    'name'  => $cart->product->name ?? 'Produk tidak ditemukan',
                    'stock' => $cart->product->stock ?? 0,
                    'qty'   => $cart->quantity,
                ];
            }
        }

        if (!empty($stockIssues)) {
            $msg = collect($stockIssues)->map(
                fn($item) =>
                "{$item['name']} (Sisa: {$item['stock']}, Quantity di cart: {$item['qty']})"
            )->implode(', ');
            return redirect()->route('cart.index')->with('error', "Stock tidak cukup untuk: $msg");
        }

        return Inertia::render('guest/transaction/checkout', [
            'carts'    => $carts,
            'cart_ids' => $cartIds,
            'csrf_token' => csrf_token(),
            'flash' => session()->only(['success', 'error', 'invoice_filename']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
