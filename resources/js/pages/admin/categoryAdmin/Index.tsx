import { DataTableCustom } from '@/components/DataTableCustom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import AppLayout from '@/layouts/app-layout'
import { Head } from '@inertiajs/react'
import { columns } from "./Partials/column"
import React, { useEffect, useState } from 'react'
import Create from './Create'
import { CategoryAdmin } from '@/types'

interface Props {
    categories: CategoryAdmin[];
}


const Index = ({ categories }: Props) => {
    const [defaultValueTabs, setDefaultValueTabs] = useState(() => {
        return localStorage.getItem("defaultCategoryAdmin") || "tableCategoryAdmin";
    });

    useEffect(() => {
        localStorage.setItem("defaultCategoryAdmin", defaultValueTabs);
    }, [defaultValueTabs]);

    return (
        <AppLayout>
            <Head title="Kategori Admin" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Kategori Admin</h1>
                <Tabs defaultValue={defaultValueTabs} className="mt-6">
                    <TabsList>
                        <TabsTrigger
                            value="tableCategoryAdmin"
                            onClick={() => setDefaultValueTabs("tableCategoryAdmin")}
                        >
                            Tabel
                        </TabsTrigger>
                        <TabsTrigger
                            value="addCategoryAdmin"
                            onClick={() => setDefaultValueTabs("addCategoryAdmin")}
                        >
                            Tambah
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="addCategoryAdmin">
                        <Create />
                    </TabsContent>
                    <TabsContent value="tableCategoryAdmin">
                        <DataTableCustom data={categories} columns={columns} />
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    )
}

export default Index;
