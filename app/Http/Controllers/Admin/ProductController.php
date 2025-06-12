<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $product = Product::select('id', 'image', 'name', 'category_id', 'stock', 'price', 'description')->with('categoryProduct:id,name')->get();
        return Inertia::render('admin/product/Index', ['product' => $product]);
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
        $request->validate(
            [
                'name' => 'required|string|max:255',
                'description' => 'required|string',
                'category_id' => 'required|exists:category_products,id',
                'stock' => 'required|numeric|min:0',
                'price' => 'required|numeric|min:0',
                'image' => 'required|image|mimes:jpg,jpeg,png,gif|max:2048',
            ],
            [
                'name.required' => 'Nama produk wajib diisi.',
                'description.required' => 'Deskripsi produk wajib diisi.',
                'category_id.required' => 'Kategori wajib dipilih.',
                'stock.required' => 'Stok wajib diisi.',
                'price.required' => 'Harga wajib diisi.',
                'image.required' => 'Gambar wajib diisi.',
                'image.image' => 'File harus berupa gambar.',
                'image.max' => 'Ukuran gambar maksimal 2MB.',
            ]
        );

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('products', 'public');
        }

        $product = Product::create([
            'name' => $request->name,
            'description' => $request->description,
            'category_id' => $request->category_id,
            'stock' => $request->stock,
            'price' => $request->price,
            'image' => $imagePath,
        ]);

        if ($product) {
            return back()->with('success', 'Produk berhasil ditambahkan.');
        } else {
            return back()->with('error', 'Produk gagal ditambahkan.');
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
        try {
            $imageRule = $request->hasFile('image') ? 'image|mimes:jpg,jpeg,png,gif|max:2048' : 'nullable';

            $request->validate(
                [
                    'name' => 'required|string|max:255',
                    'description' => 'required|string',
                    'category_id' => 'required|exists:category_products,id',
                    'stock' => 'required|numeric|min:0',
                    'price' => 'required|numeric|min:0',
                    'image' => $imageRule,
                ],
                [
                    'name.required' => 'Nama produk wajib diisi.',
                    'description.required' => 'Deskripsi produk wajib diisi.',
                    'category_id.required' => 'Kategori wajib dipilih.',
                    'stock.required' => 'Stok wajib diisi.',
                    'price.required' => 'Harga wajib diisi.',
                    'image.image' => 'File harus berupa gambar.',
                    'image.max' => 'Ukuran gambar maksimal 2MB.',
                ]
            );

            $product = Product::findOrFail($id);

            $imagePath = $product->image;
            if ($request->hasFile('image')) {
                if ($imagePath && Storage::disk('public')->exists($imagePath)) {
                    Storage::disk('public')->delete($imagePath);
                }

                $imagePath = $request->file('image')->store('products', 'public');
            }

            $product->update([
                'name' => $request->name,
                'description' => $request->description,
                'category_id' => $request->category_id,
                'stock' => $request->stock,
                'price' => $request->price,
                'image' => $imagePath,
            ]);

            return back()->with('success', 'Produk berhasil diperbarui.');
        } catch (\Exception $e) {
            return back()->with('error', 'Terjadi kesalahan: ' . $e->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $product = Product::findOrFail($id);
            $product->delete();
            return Redirect::back()->with('success', 'Data Produk berhasil dihapus');
        } catch (ModelNotFoundException $e) {
            return Redirect::back()->with('error', 'Data Produk tidak ditemukan');
        }
    }
}
