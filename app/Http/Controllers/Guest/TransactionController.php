<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\ProductReview;
use App\Models\Transaction;
use App\Models\TransactionDetail;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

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
        $notes = $request->input('notes');

        if (!$cartIds || !$address) {
            return back()->with('error', 'Cart atau alamat tidak boleh kosong.');
        }

        $cartItems = Cart::with('product')
            ->where('user_id', $user->id)
            ->whereIn('id', $cartIds)
            ->get();

        if ($cartItems->isEmpty()) {
            return back()->with('error', 'Tidak ada produk yang diproses.');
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
                    'transaction_id' => $trx->id,
                    'product_id'     => $cart->product->id,
                    'product_name'   => $cart->product->name,
                    'product_price'  => $cart->product->price,
                    'quantity'       => $cart->quantity,
                    'subtotal'       => $cart->quantity * $cart->product->price,
                ]);
                $cart->delete();
            }

            DB::commit();

            $pdf = Pdf::loadView('invoices.transaction', ['transaction' => $trx]);
            $filename = 'Invoice-' . $trx->code . '-' . Str::random(6) . '.pdf';
            Storage::disk('public')->put("invoices/{$filename}", $pdf->output());

            return redirect()->route('checkout.page')->with([
                'success' => 'Transaksi berhasil.',
                'invoice_filename' => $filename,
            ]);
        } catch (\Throwable $e) {
            DB::rollBack();
            return back()->with('error', 'Terjadi kesalahan transaksi: ' . $e->getMessage());
        }
    }

    public function show($invoice)
    {
        $transaction = Transaction::with('details')->where('code', $invoice)->firstOrFail();

        $userId = Auth::id();
        $productIds = $transaction->details->pluck('product_id')->toArray();
        $transactionId = $transaction->id;

        $reviews = ProductReview::with('media')
            ->where('user_id', $userId)
            ->whereIn('product_id', $productIds)
            ->where('transaction_id', $transactionId)
            ->get()
            ->keyBy('product_id');

        foreach ($transaction->details as $detail) {
            $review = $reviews->get($detail->product_id);
            $detail->setRelation('review', $review);
        }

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
