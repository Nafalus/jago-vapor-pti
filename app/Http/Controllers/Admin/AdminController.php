<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CategoryAdmin;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class AdminController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories = CategoryAdmin::select('id', 'name')->whereIn('id', [1, 2])->get();
        $admins = User::with('categoryAdmin:id,name')
            ->select('id', 'name', 'username', 'email', 'password', 'category_id')
            ->whereIn('category_id', [1, 2])
            ->get();
        return Inertia::render('admin/admin/Index', ['categories' => $categories, 'admins' => $admins]);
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
        $request->validate([
            'name'        => 'required|string|max:255',
            'username'    => 'required|string|max:255|unique:users,username',
            'email'       => 'required|email|max:255|unique:users,email',
            'password'    => 'required|string|min:6|confirmed',
            'category_id' => 'required|exists:category_admins,id',
        ]);

        $user = User::create([
            'name'        => $request['name'],
            'username'    => $request['username'],
            'email'       => $request['email'],
            'password'    => bcrypt($request['password']),
            'category_id' => $request['category_id'],
        ]);

        if ($user) {
            return back()->with('success', 'User berhasil ditambahkan.');
        } else {
            return back()->with('error', 'User gagal ditambahkan');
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
            // Validasi input dengan pesan khusus
            $request->validate([
                'name' => 'required|string|max:255',
                'username' => 'required|string|max:255|unique:users,username,' . $id,
                'email' => 'required|email|unique:users,email,' . $id,
                'category_id' => 'required|exists:category_admins,id',
            ], [
                'name.required' => 'Nama lengkap wajib diisi.',
                'name.string' => 'Nama lengkap harus berupa teks.',
                'name.max' => 'Nama lengkap maksimal 255 karakter.',

                'username.required' => 'Username wajib diisi.',
                'username.string' => 'Username harus berupa teks.',
                'username.max' => 'Username maksimal 255 karakter.',
                'username.unique' => 'Username sudah digunakan.',

                'email.required' => 'Email wajib diisi.',
                'email.email' => 'Format email tidak valid.',
                'email.unique' => 'Email sudah digunakan.',

                'category_id.required' => 'Kategori admin wajib dipilih.',
                'category_id.exists' => 'Kategori admin tidak valid.',
            ]);

            $user = User::find($id);

            if (!$user) {
                return back()->with('error', 'Data admin tidak ditemukan.');
            }

            // Update data dasar
            $user->fill([
                'name' => $request->name,
                'username' => $request->username,
                'email' => $request->email,
                'category_id' => $request->category_id,
            ]);

            // Update password jika diisi
            if ($request->filled('password')) {
                $request->validate([
                    'password' => 'confirmed|min:6',
                ], [
                    'password.confirmed' => 'Konfirmasi password tidak cocok.',
                    'password.min' => 'Password minimal 6 karakter.',
                ]);

                $user->password = bcrypt($request->password);
            }

            $user->save();

            return back()->with('success', 'Data admin berhasil diperbarui.');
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
            $user = User::findOrFail($id);
            $user->delete();
            return Redirect::back()->with('success', 'Data kategori admin berhasil dihapus');
        } catch (ModelNotFoundException $e) {
            return Redirect::back()->with('error', 'Data kategori admin tidak ditemukan');
        }
    }
}
