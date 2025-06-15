import { DataTableCustom } from '@/components/DataTableCustom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import AppLayout from '@/layouts/app-layout'
import { Head } from '@inertiajs/react'
import { columns } from "./Partials/column"
import React, { useEffect, useState } from 'react'
import { Transaction } from '@/types'

interface Props {
    transaction: Transaction[];
}


const Index = ({ transaction }: Props) => {
    const [defaultValueTabs, setDefaultValueTabs] = useState(() => {
        return localStorage.getItem("defaultTransaction") || "Transaction";
    });

    useEffect(() => {
        localStorage.setItem("defaultTransaction", defaultValueTabs);
    }, [defaultValueTabs]);

    return (
        <AppLayout>
            <Head title="Transaksi" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Transaksi</h1>
                <Tabs defaultValue={defaultValueTabs} className="mt-6">
                    <TabsList>
                        <TabsTrigger
                            value="Transaction"
                            onClick={() => setDefaultValueTabs("Transaction")}
                        >
                            Tabel
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="Transaction">
                        <DataTableCustom data={transaction} columns={columns} />
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    )
}

export default Index;
