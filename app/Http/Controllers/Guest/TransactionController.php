<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Transaction;
use App\Models\TransactionDetail;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class TransactionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = Auth::user();

        $transactions = Transaction::with('details')
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->get();

        return Inertia::render('guest/transaction/index', [
            'transactions' => $transactions,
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
        $user = Auth::user();
        $cartIds = $request->input('cart_ids', []);
        $address = $request->input('address');
        $notes   = $request->input('notes');
        
        if (!$cartIds || !$address) {
            return response()->json([
                'success' => false,
                'error' => 'Cart atau alamat tidak boleh kosong.',
            ], 422);
        }

        $cartItems = Cart::with('product')
            ->where('user_id', $user->id)
            ->whereIn('id', $cartIds)
            ->get();

        if ($cartItems->isEmpty()) {
            return response()->json([
                'success' => false,
                'error' => 'Keranjang kosong atau produk tidak ditemukan.',
            ], 422);
        }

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
                fn($e) => $e['name'] . ' (Sisa: ' . $e['stock'] . ')'
            )->join(', ');
            return response()->json([
                'success' => false,
                'error' => 'Stock tidak cukup untuk: ' . $errStr,
            ], 422);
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
            return response()->json([
                'success' => true,
                'transaction_id' => $trx->id,
            ]);
        } catch (\Throwable $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'error' => 'Terjadi kesalahan transaksi: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function invoice($id)
    {
        $transaction = Transaction::with('details', 'user')->findOrFail($id);
        $pdf = Pdf::loadView('invoices.transaction', compact('transaction'));
        return $pdf->download('invoice-' . $transaction->code . '.pdf');
    }

    public function show($invoice)
    {
        $transaction = Transaction::with('details')
            ->where('code', $invoice)
            ->firstOrFail();

        return Inertia::render('guest/transaction/show', [
            'transaction' => $transaction,
        ]);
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
