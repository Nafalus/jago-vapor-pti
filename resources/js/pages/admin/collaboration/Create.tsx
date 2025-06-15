import React, { useState, useRef } from "react";
import InputTextLabel from "@/components/InputTextLabel";
import { Button } from "@/components/ui/button";
import { useForm, usePage } from "@inertiajs/react";
import { CircleX, ImageIcon, MenuSquareIcon } from "lucide-react";
import InputError from "@/components/InputError";
import Spinner from "@/components/Spinner";
import { PageProps } from "@/types";

const Create: React.FC = () => {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        image: null as File | null,
    });

    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setPreviewImage(imageUrl);
            setData({ ...data, image: file });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("admin.collaboration.store"), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setPreviewImage(null);
                if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                }
            },
        });
    };

    return (
        <div className="w-full flex justify-center mt-10 px-4">
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 mt-6 p-4 bg-white dark:bg-[#18181b] border border-gray-200 dark:border-gray-700 rounded-lg lg:w-4/5"
            >
                <InputTextLabel
                    variant="wajib"
                    labelFor="name"
                    labelText="Nama Client"
                    error={errors.name ?? ""}
                    inputId="name"
                    inputProps={{
                        value: data.name,
                        name: "name",
                        type: "text",
                        placeholder: "Masukkan Client",
                        onChange: (e) => setData("name", e.target.value),
                        className:
                            "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white",
                    }}
                >
                    <MenuSquareIcon className="size-5 text-gray-600 dark:text-gray-300 absolute z-10 top-2.5 left-2.5" />
                </InputTextLabel>

                <div className="flex gap-4 w-full">
                    <div className={`flex flex-col gap-2 mt-2 ${data.image ? "w-1/2" : "w-full"}`}>
                        <span className="text-sm dark:text-white">
                            Foto <span className="text-red-500">*</span>
                        </span>
                        <label
                            htmlFor="image"
                            className="flex items-center cursor-pointer gap-2 hover:bg-slate-100 dark:hover:bg-[#23272f] transition flex-col justify-center p-16 bg-white dark:bg-[#23272f] border border-dashed rounded-lg border-gray-500 dark:border-gray-400"
                        >
                            <input
                                type="file"
                                id="image"
                                className="hidden"
                                onChange={handleImageChange}
                                ref={fileInputRef}
                            />
                            <ImageIcon className="size-16 text-gray-400 dark:text-gray-300" />
                            <span className="text-gray-400 dark:text-gray-300 font-medium">
                                Upload Gambar (JPG, PNG, atau GIF)
                            </span>
                        </label>
                    </div>

                    {data.image && (
                        <div className="flex flex-col gap-2 mt-2 w-1/2">
                            <span className="text-sm dark:text-white">Preview File</span>
                            <div className="flex items-center rounded-xl justify-between p-2 border bg-white dark:bg-[#23272f] border-gray-300 dark:border-gray-700">
                                <div className="flex items-center gap-3 rounded-xl">
                                    {previewImage && (
                                        <img
                                            className="size-24 object-cover rounded-xl"
                                            src={previewImage}
                                            alt="Preview"
                                        />
                                    )}
                                    <div className="flex flex-col text-gray-800 dark:text-gray-200">
                                        <p>{data.image?.name}</p>
                                        <p>{data.image?.size} bytes</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPreviewImage(null);
                                        setData({ ...data, image: null });
                                        if (fileInputRef.current) {
                                            fileInputRef.current.value = "";
                                        }
                                    }}
                                >
                                    <CircleX className="size-6 text-red-500" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <InputError message={errors.image} />

                <div className="flex items-center justify-end gap-2">
                    <Button
                        type="reset"
                        variant="outline"
                        size="lg"
                        className="border-gray-400 dark:border-gray-600 hover:border-black dark:hover:border-white transition"
                        onClick={() => {
                            reset();
                            setPreviewImage(null);
                            if (fileInputRef.current) {
                                fileInputRef.current.value = "";
                            }
                        }}
                    >
                        Reset
                    </Button>
                    <Button
                        type="submit"
                        disabled={processing}
                        variant="default"
                        size="lg"
                        className="bg-black text-white hover:bg-gray-800 dark:bg-gray-200 dark:text-black dark:hover:bg-gray-300 transition"
                    >
                        {processing ? <Spinner /> : <span>Simpan</span>}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default Create;
