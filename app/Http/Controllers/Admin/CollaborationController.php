<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Collaboration;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\Storage;

class CollaborationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $collaboration = Collaboration::all();
        // dd($collaboration);
        return Inertia::render('admin/collaboration/Index', [
            'collaborations' => $collaboration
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
        $request->validate(
            [
                'name' => 'required|string|max:255',
                'image' => 'required|image|mimes:jpg,jpeg,png,gif|max:2048',
            ],
            [
                'name.required' => 'Nama Client wajib diisi.',
                'image.required' => 'Gambar wajib diisi.',
                'image.image' => 'File harus berupa gambar.',
                'image.max' => 'Ukuran gambar maksimal 2MB.',
            ]
        );

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('collaboration', 'public');
        }

        $collaboration = Collaboration::create([
            'name' => $request->name,
            'image' => $imagePath,
        ]);

        if ($collaboration) {
            return back()->with('success', 'Collaboration berhasil ditambahkan.');
        } else {
            return back()->with('error', 'Collaboration gagal ditambahkan.');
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

            $collaboration = Collaboration::findOrFail($id);

            $imagePath = $collaboration->image;
            if ($request->hasFile('image')) {
                if ($imagePath && Storage::disk('public')->exists($imagePath)) {
                    Storage::disk('public')->delete($imagePath);
                }

                $imagePath = $request->file('image')->store('products', 'public');
            }

            $collaboration->update([
                'name' => $request->name,
                'image' => $imagePath,
            ]);

            return back()->with('success', 'Collaboration berhasil diperbarui.');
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
            $collaboration = Collaboration::findOrFail($id);
            $collaboration->delete();
            return Redirect::back()->with('success', 'Data Collaboration berhasil dihapus');
        } catch (ModelNotFoundException $e) {
            return Redirect::back()->with('error', 'Data Collaboration tidak ditemukan');
        }
    }
}
