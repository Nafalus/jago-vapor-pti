import { DataTableCustom } from '@/components/DataTableCustom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import AppLayout from '@/layouts/app-layout'
import { Head } from '@inertiajs/react'
import { columns } from "./Partials/column"
import React, { useEffect, useState } from 'react'
import Create from './Create'
import { CategoryProduct } from '@/types'

interface Props {
    categories: CategoryProduct[];
}


const Index = ({ categories }: Props) => {
    const [defaultValueTabs, setDefaultValueTabs] = useState(() => {
        return localStorage.getItem("defaultCategoryProduct") || "tableCategoryProduct";
    });

    useEffect(() => {
        localStorage.setItem("defaultCategoryProduct", defaultValueTabs);
    }, [defaultValueTabs]);

    return (
        <AppLayout>
            <Head title="Kategori Produk" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Kategori Produk</h1>
                <Tabs defaultValue={defaultValueTabs} className="mt-6">
                    <TabsList>
                        <TabsTrigger
                            value="tableCategoryProduct"
                            onClick={() => setDefaultValueTabs("tableCategoryProduct")}
                        >
                            Tabel
                        </TabsTrigger>
                        <TabsTrigger
                            value="addCategoryProduct"
                            onClick={() => setDefaultValueTabs("addCategoryProduct")}
                        >
                            Tambah
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="addCategoryProduct">
                        <Create />
                    </TabsContent>
                    <TabsContent value="tableCategoryProduct">
                        <DataTableCustom data={categories} columns={columns} />
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    )
}

export default Index;
