import InputTextLabelEdit from "@/components/InputTextLabelEdit";
import SelectOptionCustom from "@/components/SelectOptionCustom";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { PageProps, Products } from "@/types";
import { router, useForm, usePage } from "@inertiajs/react";
import { DoorOpen, Pen, PenBoxIcon, PiIcon } from "lucide-react";
import { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

interface EditProps {
    product: Products;
}

const Edit = ({ product }: EditProps) => {
    const [showModal, setShowModal] = useState(false);
    const { categoriesProduct } = usePage<PageProps>().props;

    const { data, setData, errors, processing } = useForm({
        name: product.name,
        image: product.image,
        description: product.description,
        category_id: product.category_id as string | number ?? "",
        stock: product.stock,
        price: product.price,
    });

    useEffect(() => {
        setData({
            name: product.name,
            image: product.image,
            category_id: product.category_product?.id ?? "",
            description: product.description,
            stock: product.stock,
            price: product.price,
        });
    }, [product]);

    const submit = (e: any) => {
        e.preventDefault();
        router.post(
            route("admin.product.update", product.id),
            {
                ...data,
                _method: "put",
                forceFormData: true,
            },
            {
                preserveScroll: true,
                onSuccess: () => setShowModal(false),
            }
        );
    };

    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const handleFileChange = (e: any) => {
        const file = e.target.files[0];
        setData({ ...data, image: file });
        const reader: any = new FileReader();
        reader.onloadend = () => {
            setPreviewImage(reader.result);
        };
        if (file) {
            reader.readAsDataURL(file);
        } else {
            setPreviewImage(null);
        }
    };

    function formatRupiah(value: string): string {
        const numberString = value.replace(/\D/g, "");
        return numberString.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function unformatRupiah(value: string): string {
        return value.replace(/\./g, "");
    }

    return (
        <>
            <Dialog open={showModal} onOpenChange={setShowModal}>
                <DialogTrigger asChild>
                    <Button
                        variant={"outline"}
                        onClick={() => setShowModal(true)}
                        size={"sm"}
                        className="hover:bg-orange-200 dark:hover:bg-orange-900/40 border-orange-500"
                    >
                        <PenBoxIcon className="h-4 w-4 text-orange-500" />
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[340px] z-[120] sm:max-w-[600px] h-[85vh] md:h-[70vh] rounded-lg overflow-auto bg-white dark:bg-[#18181b] border border-gray-200 dark:border-gray-700">
                    <DialogHeader>
                        <DialogTitle className="py-3 text-xl text-gray-900 dark:text-white">
                            Update Produk
                        </DialogTitle>
                    </DialogHeader>
                    <div className="bg-white dark:bg-[#18181b] mt-2">
                        <form onSubmit={submit}>
                            <div className="flex flex-col gap-4">
                                <div className="mb-4 flex flex-col gap-2">
                                    <div className="flex items-center w-full justify-center mt-2">
                                        <div className="relative">
                                            <img
                                                className="object-cover h-52 w-60 border-2 rounded-xl"
                                                src={
                                                    previewImage
                                                        ? previewImage
                                                        : window.location.origin +
                                                        "/storage/" + data.image
                                                }
                                            />
                                            <label
                                                htmlFor="foto"
                                                className="font-semibold text-sm"
                                            >
                                                <Pen className="absolute size-10 cursor-pointer text-white p-2 rounded-full bg-blue-500 -right-3 -bottom-3" />
                                            </label>
                                        </div>
                                    </div>

                                    <div className="items-center gap-2 hidden">
                                        <input
                                            id="foto"
                                            type="file"
                                            className="w-full px-4 py-2"
                                            name="foto"
                                            onChange={(e) =>
                                                handleFileChange(e)
                                            }
                                        />
                                    </div>
                                    <span className="text-red-600 dark:text-red-400">
                                        {errors.image}
                                    </span>
                                </div>
                                <InputTextLabelEdit
                                    labelFor="name"
                                    labelText="Nama Produk"
                                    inputId="name"
                                    errors={errors?.name ?? ""}
                                    inputProps={{
                                        name: "name",
                                        value: data.name,
                                        type: "text",
                                        placeholder: "Masukkan nama Produk",
                                        onChange: (e) => setData({ ...data, name: e.target.value }),
                                        autoFocus: true,
                                        className: "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white"
                                    }}
                                >
                                    <PenBoxIcon className="size-5 text-gray-600 dark:text-gray-300 absolute z-10 top-2.5 left-2.5" />
                                </InputTextLabelEdit>

                                <div className="flex flex-col gap-2 mb-2">
                                    <label htmlFor="description" className="font-semibold text-gray-700">
                                        Deskripsi Produk <span className="text-red-500">*</span>
                                    </label>
                                    <ReactQuill
                                        id="description"
                                        theme="snow"
                                        value={data.description}
                                        onChange={val => setData({ ...data, description: val })}
                                        className={errors?.description ? "border-red-500" : ""}
                                        style={{ minHeight: 120, marginBottom: 8 }}
                                    />
                                    {errors?.description && (
                                        <span className="text-red-600 text-sm">{errors.description}</span>
                                    )}
                                </div>

                                <InputTextLabelEdit
                                    labelFor="stock"
                                    labelText="Stok Produk"
                                    inputId="stock"
                                    errors={errors?.stock ?? ""}
                                    inputProps={{
                                        name: "stock",
                                        value: data.stock.toString(),
                                        type: "text",
                                        placeholder: "Masukkan stok produk",
                                        onChange: (e) => {
                                            const raw = e.target.value.replace(/\D/g, "");
                                            setData({ ...data, stock: Number(raw) });
                                        },
                                        className: "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white"
                                    }}
                                >
                                    <PiIcon className="size-5 text-gray-600 dark:text-gray-300 absolute z-10 top-2.5 left-2.5" />
                                </InputTextLabelEdit>

                                <InputTextLabelEdit
                                    labelFor="price"
                                    labelText="Harga Produk"
                                    inputId="price"
                                    errors={errors?.price ?? ""}
                                    inputProps={{
                                        name: "price",
                                        value: formatRupiah(data.price.toString()),
                                        type: "text",
                                        placeholder: "Masukkan harga produk",
                                        onChange: (e) => {
                                            const raw = unformatRupiah(e.target.value);
                                            setData({ ...data, price: Number(raw) });
                                        },
                                        className: "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white"
                                    }}
                                >
                                    <span className="absolute z-10 top-2.5 left-2.5 text-sm font-semibold text-gray-600 dark:text-gray-300">
                                        Rp
                                    </span>
                                </InputTextLabelEdit>

                                <div className="flex flex-col">
                                    <label htmlFor="category_id" className="mb-1 font-semibold text-gray-700 dark:text-gray-200">
                                        Kategori Produk
                                    </label>
                                    <select
                                        id="category_id"
                                        name="category_id"
                                        value={data.category_id}
                                        onChange={(e) => setData("category_id", e.target.value)}
                                        className="border border-gray-300 dark:border-gray-600 rounded-md p-2
                                            bg-white dark:bg-[#23272f]
                                            text-black dark:text-white
                                            focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white
                                            transition"
                                    >
                                        <option value="">Pilih kategori</option>
                                        {categoriesProduct.map((cat) => (
                                            <option key={cat.id} value={cat.id.toString()}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.category_id && (
                                        <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.category_id}</p>
                                    )}
                                </div>
                            </div>
                            <div className="mt-8 w-full flex gap-4 items-center justify-end">
                                <Button
                                    className="w-1/2"
                                    disabled={processing}
                                    type="submit"
                                >
                                    Save
                                </Button>
                            </div>
                        </form>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default Edit;
