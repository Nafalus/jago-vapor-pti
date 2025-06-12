<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\CategoryProduct;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class GuestController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $product = Product::select('id', 'image', 'name', 'category_id', 'stock', 'price', 'description', 'slug')->with('categoryProduct:id,name')->take(3)->get();
        return Inertia::render('welcome', ['product' => $product]);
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
    public function product(Request $request)
    {
        $categorySlug = $request->get('category');

        $products = Product::with('categoryProduct')
            ->when($categorySlug, function ($query) use ($categorySlug) {
                $query->whereHas('categoryProduct', function ($q) use ($categorySlug) {
                    $q->where('slug', $categorySlug);
                });
            })
            ->paginate(8)
            ->withQueryString();

        $categories = CategoryProduct::has('products')->get();

        return Inertia::render('guest/product/index', [
            'products' => $products,
            'categories' => $categories,
            'activeCategory' => $categorySlug,
            'isGuest' => !Auth::check(),
        ]);
    }


    /**
     * Display the specified resource.
     */
    public function show($slug)
    {
        // dd($slug);
        $product = Product::where('slug', $slug)->firstOrFail();

        return Inertia::render('guest/product/show', [
            'product' => $product,
            'isGuest' => !Auth::check(),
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
