import InputTextLabel from "@/components/InputTextLabel";
import { Button } from "@/components/ui/button";
import { useForm } from "@inertiajs/react";
import { MenuSquareIcon } from "lucide-react";
import Spinner from "@/components/Spinner";
import { FormEvent } from "react";

const Create: React.FC = () => {
    const { data, setData, post, processing, errors, reset } =
        useForm({
            name: "",
        });

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route("admin.category-product.store"), {
            forceFormData: true,
            onSuccess: () => reset("name"),
            preserveScroll: true,
        });
    }
    return (
        <div className="w-full flex justify-center mt-10 px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-xl bg-white rounded-xl shadow-md p-6 space-y-6 border border-gray-200"
            >
                <div>
                    <h2 className="text-xl font-semibold text-gray-800">Tambah Kategori Produk</h2>
                    <p className="text-sm text-gray-500">Silakan masukkan nama kategori baru di bawah ini.</p>
                </div>

                <InputTextLabel
                    labelFor="name"
                    labelText="Nama kategori produk"
                    error={errors?.name ?? ""}
                    inputId="name"
                    inputProps={{
                        value: data.name,
                        name: "name",
                        type: "text",
                        placeholder: "Contoh: Minuman",
                        onChange: (e) => setData("name", e.target.value),
                    }}
                >
                    <MenuSquareIcon className="size-5 text-gray-600 absolute z-10 top-2.5  left-2.5" />
                </InputTextLabel>

                <div className="flex justify-end gap-3">
                    <Button
                        type="reset"
                        variant="outline"
                        size="lg"
                        className="border-gray-400 hover:border-black transition"
                        onClick={() => reset()}
                    >
                        Reset
                    </Button>
                    <Button
                        type="submit"
                        disabled={processing}
                        variant="default"
                        size="lg"
                        className="bg-black text-white hover:bg-gray-800 transition"
                    >
                        {processing ? <Spinner /> : "Simpan"}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default Create;
