<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CategoryProduct;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class CategoryProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories = CategoryProduct::select('id', 'name')->get();
        return Inertia::render('admin/categoryProduct/Index', ['categories' => $categories]);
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
            ],
            [
                'name.required' => 'Nama kategori wajib diisi.',
                'name.string' => 'Nama kategori harus berupa teks.',
                'name.max' => 'Nama kategori maksimal 255 karakter.',
            ]
        );

        $category = CategoryProduct::create([
            'name' => $request->name,
        ]);

        if ($category) {
            return back()->with('success', 'data kategori Produk berhasil ditambahkan');
        } else {
            return back()->with('error', 'data kategori Produk gagal ditambahkan');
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
            $request->validate([
                'name' => 'required|string|max:255',
            ], [
                'name.required' => 'Nama kategori wajib diisi.',
                'name.string' => 'Nama kategori harus berupa teks.',
                'name.max' => 'Nama kategori maksimal 255 karakter.',
            ]);

            $category = CategoryProduct::find($id);

            if (!$category) {
                return back()->with('error', 'Data kategori Produk tidak ditemukan');
            }

            $category->update([
                'name' => $request->name,
            ]);

            return back()->with('success', 'Data kategori Produk berhasil diubah');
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
            $category = CategoryProduct::findOrFail($id);
            $category->delete();
            return Redirect::back()->with('success', 'Data Category Produk berhasil dihapus');
        } catch (ModelNotFoundException $e) {
            return Redirect::back()->with('error', 'Data Category Produk tidak ditemukan');
        }
    }
}
