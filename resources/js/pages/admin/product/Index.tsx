
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Products } from "@/types";
import { DataTableCustom } from "@/components/DataTableCustom";
import { useEffect, useState } from "react";
import { columns } from "./Partials/column";
import Create from "./Create";
import AppLayout from "@/layouts/app-layout";
import { Head } from "@inertiajs/react";

interface Props {
    product: Products[];
}

const Index = ({ product }: Props) => {
    console.log(product)
    const [defaultValueTabs, setDefaultValueTabs] = useState(() => {
        return localStorage.getItem("defaultProduct") || "addProduct";
    });

    useEffect(() => {
        localStorage.setItem("defaultProduct", defaultValueTabs);
    }, [defaultValueTabs]);

    return (
        <AppLayout>
            <Head title="Laporan" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Produk</h1>
                <Tabs defaultValue={defaultValueTabs} className="mt-6">
                    <TabsList>
                        <TabsTrigger
                            value="tableProduct"
                            onClick={() => setDefaultValueTabs("tableProduct")}
                        >
                            Tabel
                        </TabsTrigger>
                        <TabsTrigger
                            value="addProduct"
                            onClick={() => setDefaultValueTabs("addProduct")}
                        >
                            Tambah
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="addProduct">
                        <Create />
                    </TabsContent>
                    <TabsContent value="tableProduct">
                        <DataTableCustom data={product} columns={columns} />
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    );
};

export default Index;
