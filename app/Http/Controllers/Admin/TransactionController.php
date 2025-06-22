<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class TransactionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $transaction = Transaction::orderBy('created_at', 'desc')->get();

        return Inertia::render('admin/transaction/Index', [
            'transaction' => $transaction,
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
    public function show($invoice)
    {
        $transaction = Transaction::with(['details', 'user'])
            ->where('code', $invoice)
            ->firstOrFail();

        if (!$transaction->is_read) {
            $transaction->is_read = true;
            $transaction->save();
        }

        return Inertia::render('admin/transaction/show', [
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
        $transaction = Transaction::with('details')->findOrFail($id);

        if (!$request->has('status')) {
            return back()->with('error', 'Status transaksi gagal diperbarui');
        }

        $newStatus = $request->status;
        $shouldProcessStock = in_array($newStatus, ['paid', 'selesai']);

        DB::beginTransaction();
        try {
            if ($shouldProcessStock && !$transaction->is_stock_reduced) {
                foreach ($transaction->details as $detail) {
                    $product = Product::findOrFail($detail->product_id);

                    if ($product->stock < $detail->quantity) {
                        DB::rollBack();
                        return back()->with('error', "Stok produk '{$product->name}' tidak mencukupi. Sisa stok: {$product->stock}");
                    }
                }

                foreach ($transaction->details as $detail) {
                    $product = Product::findOrFail($detail->product_id);
                    $product->decrement('stock', $detail->quantity);
                }

                $transaction->is_stock_reduced = true;
            }

            $transaction->status = $newStatus;
            $transaction->save();

            DB::commit();
            return back()->with('success', 'Status transaksi berhasil diperbarui');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Gagal memperbarui status transaksi: ' . $e->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
