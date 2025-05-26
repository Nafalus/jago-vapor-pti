import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import AppLayout from '@/layouts/app-layout'
import { Head } from '@inertiajs/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, RefreshCw, Filter } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const produkSembako = [
    { id: 'SB001', kategori: 'Beras', nama: 'Beras Ramos', merk: 'Cap Topi', stok: 120, hargaBeli: 11000, hargaJual: 13000, satuan: 'KG' },
    { id: 'SB002', kategori: 'Minyak', nama: 'Minyak Goreng', merk: 'Tropical', stok: 85, hargaBeli: 14000, hargaJual: 16000, satuan: 'L' },
    { id: 'SB003', kategori: 'Gula', nama: 'Gula Pasir', merk: 'Gulaku', stok: 100, hargaBeli: 12000, hargaJual: 14500, satuan: 'KG' },
];

const Index = () => {
    const [defaultValueTabs, setDefaultValueTabs] = useState(() => {
        return localStorage.getItem("defaultCategoryProduct") || "tableCategoryProduct";
    });

    const [search, setSearch] = useState('');

    useEffect(() => {
        localStorage.setItem("defaultCategoryProduct", defaultValueTabs);
    }, [defaultValueTabs]);

    const filteredData = produkSembako.filter((item) =>
        item.nama.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AppLayout>
            <Head title="Laporan" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Tabs defaultValue={defaultValueTabs} className="mt-6">
                    <TabsList>
                        <TabsTrigger
                            value="tableCategoryProduct"
                            onClick={() => setDefaultValueTabs("tableCategoryProduct")}
                        >
                            Tabel
                        </TabsTrigger>
                        <TabsTrigger
                            value="addCatgoeyProduct"
                            onClick={() => setDefaultValueTabs("addCatgoeyProduct")}
                        >
                            Tambah
                        </TabsTrigger>
                    </TabsList>

                    {/* TAB: TAMBAH */}
                    <TabsContent value="addCatgoeyProduct">
                        <div className="text-center text-gray-500 py-10">
                            <p>Form Tambah Produk akan ditampilkan di sini.</p>
                        </div>
                    </TabsContent>

                    {/* TAB: TABEL */}
                    <TabsContent value="tableCategoryProduct">
                        <div className="p-4 bg-white rounded-xl space-y-4">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                                <h1 className="text-xl font-semibold">Data Produk Sembako</h1>
                                <div className="flex flex-wrap gap-2">
                                    <Button variant="default" className="flex gap-2 items-center">
                                        <Plus size={16} /> Tambah Produk
                                    </Button>
                                    <Button variant="secondary" className="bg-yellow-400 text-white hover:bg-yellow-500">
                                        <Filter size={16} className="mr-1" /> Sortir Stok Rendah
                                    </Button>
                                    <Button variant="secondary" className="bg-green-500 text-white hover:bg-green-600">
                                        <RefreshCw size={16} className="mr-1" /> Muat Ulang
                                    </Button>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Input
                                    type="text"
                                    placeholder="Cari Produk..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full md:w-64"
                                />
                            </div>

                            <div className="overflow-x-auto rounded-lg border">
                                <table className="min-w-full text-sm text-left">
                                    <thead className="bg-gray-100 text-gray-700">
                                        <tr>
                                            <th className="px-4 py-2">No.</th>
                                            <th className="px-4 py-2">ID Produk</th>
                                            <th className="px-4 py-2">Kategori</th>
                                            <th className="px-4 py-2">Nama Produk</th>
                                            <th className="px-4 py-2">Merk</th>
                                            <th className="px-4 py-2">Stok</th>
                                            <th className="px-4 py-2">Harga Beli</th>
                                            <th className="px-4 py-2">Harga Jual</th>
                                            <th className="px-4 py-2">Satuan</th>
                                            <th className="px-4 py-2">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredData.map((item, index) => (
                                            <tr key={index} className="border-t hover:bg-gray-50">
                                                <td className="px-4 py-2">{index + 1}</td>
                                                <td className="px-4 py-2">{item.id}</td>
                                                <td className="px-4 py-2">{item.kategori}</td>
                                                <td className="px-4 py-2">{item.nama}</td>
                                                <td className="px-4 py-2">{item.merk}</td>
                                                <td className="px-4 py-2">{item.stok}</td>
                                                <td className="px-4 py-2">Rp {item.hargaBeli.toLocaleString()}</td>
                                                <td className="px-4 py-2">Rp {item.hargaJual.toLocaleString()}</td>
                                                <td className="px-4 py-2">{item.satuan}</td>
                                                <td className="px-4 py-2 space-x-1">
                                                    <Button size="sm" variant="default" className="bg-blue-500 hover:bg-blue-600 text-white">Detail</Button>
                                                    <Button size="sm" variant="secondary" className="bg-yellow-500 hover:bg-yellow-600 text-white">Edit</Button>
                                                    <Button size="sm" variant="destructive">Hapus</Button>
                                                </td>
                                            </tr>
                                        ))}
                                        <tr className="bg-gray-50 font-semibold border-t">
                                            <td className="px-4 py-2" colSpan={5}>Total</td>
                                            <td className="px-4 py-2">
                                                {filteredData.reduce((acc, item) => acc + item.stok, 0)}
                                            </td>
                                            <td className="px-4 py-2">
                                                Rp {filteredData.reduce((acc, item) => acc + item.hargaBeli, 0).toLocaleString()}
                                            </td>
                                            <td className="px-4 py-2">
                                                Rp {filteredData.reduce((acc, item) => acc + item.hargaJual, 0).toLocaleString()}
                                            </td>
                                            <td colSpan={2}></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="flex justify-between items-center text-sm mt-2">
                                <span>
                                    Menampilkan 1 - {filteredData.length} dari {produkSembako.length} produk
                                </span>
                                <div className="flex items-center gap-1">
                                    <Button size="sm" variant="ghost">&lt; Sebelumnya</Button>
                                    <Button size="sm" variant="default">1</Button>
                                    <Button size="sm" variant="ghost">Berikutnya &gt;</Button>
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    )
}

export default Index;
