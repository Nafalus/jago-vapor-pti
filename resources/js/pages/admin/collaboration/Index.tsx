
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collaboration } from "@/types";
import { DataTableCustom } from "@/components/DataTableCustom";
import { useEffect, useState } from "react";
import { columns } from "./Partials/column";
import Create from "./Create";
import AppLayout from "@/layouts/app-layout";
import { Head } from "@inertiajs/react";

interface Props {
    collaborations: Collaboration[];
}

const Index = ({ collaborations }: Props) => {
    const [defaultValueTabs, setDefaultValueTabs] = useState(() => {
        return localStorage.getItem("defaultCollaboration") || "addCollaboration";
    });

    useEffect(() => {
        localStorage.setItem("defaultCollaboration", defaultValueTabs);
    }, [defaultValueTabs]);

    return (
        <AppLayout>
            <Head title="Collaboration" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Collaborasi/Mitra</h1>
                <Tabs defaultValue={defaultValueTabs} className="mt-6">
                    <TabsList>
                        <TabsTrigger
                            value="tableCollaboration"
                            onClick={() => setDefaultValueTabs("tableCollaboration")}
                        >
                            Tabel
                        </TabsTrigger>
                        <TabsTrigger
                            value="addCollaboration"
                            onClick={() => setDefaultValueTabs("addCollaboration")}
                        >
                            Tambah
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="addCollaboration">
                        <Create />
                    </TabsContent>
                    <TabsContent value="tableCollaboration">
                        <DataTableCustom data={collaborations} columns={columns} />
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    );
};

export default Index;
