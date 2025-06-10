<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Transaction;
use App\Models\TransactionDetail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class TransactionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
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
        $user = Auth::user();
        $cartIds = $request->input('cart_ids', []);
        $address = $request->input('address');
        $notes   = $request->input('notes');

        if (!$cartIds || !$address) {
            return back()->with('error', 'Cart atau alamat tidak boleh kosong.');
        }

        $cartItems = Cart::with('product')
            ->where('user_id', $user->id)
            ->whereIn('id', $cartIds)
            ->get();

        $errors = [];
        foreach ($cartItems as $cart) {
            if (!$cart->product || $cart->product->stock < $cart->quantity) {
                $errors[] = [
                    'name'  => $cart->product->name ?? 'Produk tidak ditemukan',
                    'stock' => $cart->product->stock ?? 0,
                ];
            }
        }
        if (!empty($errors)) {
            $errStr = collect($errors)->map(
                fn($e) =>
                $e['name'] . ' (Sisa: ' . $e['stock'] . ')'
            )->join(', ');
            return back()->with('error', 'Stock tidak cukup untuk: ' . $errStr);
        }

        DB::beginTransaction();
        try {
            $trx = Transaction::create([
                'user_id' => $user->id,
                'code'    => 'INV' . now()->format('YmdHis') . rand(100, 999),
                'total'   => $cartItems->sum(fn($c) => $c->quantity * $c->product->price),
                'status'  => 'pending',
                'address' => $address,
                'notes'   => $notes,
            ]);
            foreach ($cartItems as $cart) {
                TransactionDetail::create([
                    'transaction_id'  => $trx->id,
                    'product_id'      => $cart->product->id,
                    'product_name'    => $cart->product->name,
                    'product_price'   => $cart->product->price,
                    'quantity'        => $cart->quantity,
                    'subtotal'        => $cart->quantity * $cart->product->price,
                ]);
                $cart->delete();
            }
            DB::commit();
            return redirect()->route('home', $trx->id)
                ->with('success', 'Transaksi berhasil!');
        } catch (\Throwable $e) {
            DB::rollBack();
            return back()->with('error', 'Terjadi kesalahan transaksi: ' . $e->getMessage());
        }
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
