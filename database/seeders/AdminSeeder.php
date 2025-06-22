<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Admin
        User::create([
            'name' => 'Admin',
            'username' => 'admin',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('123'),
            'category_id' => 1,
        ]);

        // Pelanggan
        User::create([
            'name' => 'Pelanggan',
            'username' => 'pelanggan',
            'email' => 'pelanggan@gmail.com',
            'password' => Hash::make('123'),
            'category_id' => 2,
            'image' => 'default.png',
            'phone' => '081234567890',
            'address' => 'Jl. Contoh No. 123, Indonesia',
        ]);
    }
}
