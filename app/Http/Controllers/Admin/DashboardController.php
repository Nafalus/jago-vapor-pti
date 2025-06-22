<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $currentYear = now()->year;
        $year = $request->input('year', $currentYear);
        $month = now()->month;

        $availableYears = collect(range($currentYear - 5, $currentYear + 5))->sortDesc()->values();

        $totalTransactions = Transaction::where('is_stock_reduced', 1)
            ->whereYear('created_at', $year)
            ->count();

        $totalSales = Transaction::where('is_stock_reduced', 1)
            ->whereYear('created_at', $year)
            ->whereMonth('created_at', $month)
            ->sum('total');

        $topProducts = DB::table('transaction_details')
            ->join('products', 'transaction_details.product_id', '=', 'products.id')
            ->join('transactions', 'transaction_details.transaction_id', '=', 'transactions.id')
            ->select('products.name', DB::raw('SUM(transaction_details.quantity) as total_sold'))
            ->where('transactions.is_stock_reduced', 1)
            ->whereYear('transactions.created_at', $year)
            ->whereMonth('transactions.created_at', $month)
            ->groupBy('products.name')
            ->orderByDesc('total_sold')
            ->limit(5)
            ->get();

        $salesChart = Transaction::where('is_stock_reduced', 1)
            ->selectRaw('MONTH(created_at) as month, SUM(total) as total')
            ->whereYear('created_at', $year)
            ->groupByRaw('MONTH(created_at)')
            ->pluck('total', 'month');

        return Inertia::render('dashboard', [
            'year' => (int) $year,
            'availableYears' => $availableYears,
            'totalTransactions' => $totalTransactions,
            'totalSales' => $totalSales,
            'topProducts' => $topProducts,
            'salesChart' => $salesChart,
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
