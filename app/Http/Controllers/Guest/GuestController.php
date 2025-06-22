<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\CategoryProduct;
use App\Models\Collaboration;
use App\Models\Product;
use App\Models\ProductReview;
use App\Models\TransactionDetail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class GuestController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $topProductIds = TransactionDetail::select('product_id', DB::raw('SUM(quantity) as total_qty'))
            ->groupBy('product_id')
            ->orderByDesc('total_qty')
            ->limit(3)
            ->pluck('product_id')
            ->toArray();
        if (!empty($topProductIds)) {
            $product = Product::whereIn('id', $topProductIds)
                ->with('categoryProduct:id,name')
                ->get(['id', 'image', 'name', 'category_id', 'stock', 'price', 'description', 'slug']);
        } else {
            $product = Product::with('categoryProduct:id,name')
                ->latest()
                ->take(3)
                ->get(['id', 'image', 'name', 'category_id', 'stock', 'price', 'description', 'slug']);
        }

        $collaborations = Collaboration::select('name as alt', 'image')->get()
            ->map(function ($item) {
                return [
                    'alt' => $item->alt,
                    'src' => asset('storage/' . $item->image),
                ];
            });

        return Inertia::render('welcome', [
            'product' => $product,
            'collaborations' => $collaborations,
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
    public function product(Request $request)
    {
        $categorySlug = $request->get('category');

        $products = Product::with('categoryProduct')
            ->withAvg('reviews', 'rating')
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
        $product = Product::with('categoryProduct')->where('slug', $slug)->firstOrFail();

        $reviews = ProductReview::with('media', 'user')
            ->where('product_id', $product->id)
            ->latest()
            ->paginate(5);

        $avgRating = (float) ProductReview::where('product_id', $product->id)->avg('rating') ?? 0;
        $reviewsCount = ProductReview::where('product_id', $product->id)->count();

        return Inertia::render('guest/product/show', [
            'product' => $product,
            'reviews' => $reviews,
            'avgRating' => $avgRating,
            'reviewsCount' => $reviewsCount,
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
