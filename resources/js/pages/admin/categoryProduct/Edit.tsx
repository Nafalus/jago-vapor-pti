import InputTextLabelEdit from "@/components/InputTextLabelEdit";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { CategoryProduct } from "@/types";
import { router, useForm } from "@inertiajs/react";
import { DoorOpen, PenBoxIcon } from "lucide-react";
import { useEffect, useState, FormEvent } from "react";

interface EditProps {
    category_product: CategoryProduct;
}

interface FormData {
    name: string;
}

const Edit = ({ category_product }: EditProps) => {
    const [showModal, setShowModal] = useState(false);
    const { data, setData, errors, processing } = useForm({
        name: category_product.name,
    });

    useEffect(() => {
        setData((prevData: FormData) => ({
            ...prevData,
            name: category_product.name,
        }));
    }, [category_product, setData]);

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        router.post(
            route("admin.category-product.update", category_product.id),
            {
                ...data,
                _method: "put",
            },
            {
                preserveScroll: true,
                onSuccess: () => setShowModal(false),
                onError: () => { },
            }
        );
    };

    return (
        <>
            <Dialog open={showModal} onOpenChange={setShowModal}>
                <DialogTrigger asChild>
                    <Button
                        variant={"outline"}
                        size={"sm"}
                        className="hover:bg-orange-200 dark:hover:bg-orange-900/40 border-orange-500"
                    >
                        <PenBoxIcon className="h-4 w-4 text-orange-500" />
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[340px] sm:max-w-[600px] h-auto rounded-lg overflow-auto bg-white dark:bg-[#18181b] z-[120] border border-gray-200 dark:border-gray-700">
                    <DialogHeader>
                        <DialogTitle className="py-3 text-xl text-gray-900 dark:text-white">
                            Update Kategori Admin
                        </DialogTitle>
                    </DialogHeader>
                    <form
                        onSubmit={submit}
                        className="bg-white dark:bg-[#18181b] mt-2 flex flex-col gap-4"
                    >
                        <InputTextLabelEdit
                            labelFor="name"
                            labelText="Nama Kategori Admin"
                            inputId="name"
                            errors={errors?.name ?? ""}
                            inputProps={{
                                name: "name",
                                value: data.name,
                                type: "text",
                                placeholder: "Masukkan nama kategori Admin",
                                onChange: (e) =>
                                    setData({ ...data, name: e.target.value }),
                                onFocus: (e) => {
                                    const val = e.target.value;
                                    e.target.setSelectionRange(val.length, val.length);
                                },
                                autoFocus: true,
                                className:
                                    "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white",
                            }}
                        >
                            <DoorOpen className="size-5 text-gray-600 dark:text-gray-300 absolute z-10 top-2.5 left-2.5" />
                        </InputTextLabelEdit>
                        <div className="mt-8 w-full flex gap-4 items-center justify-end">
                            <Button className="w-1/2" disabled={processing} type="submit">
                                Save
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default Edit;
