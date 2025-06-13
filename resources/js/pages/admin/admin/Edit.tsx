import React, { useEffect, useState, FormEvent } from "react";
import InputTextLabelEdit from "@/components/InputTextLabelEdit";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { router, useForm, usePage } from "@inertiajs/react";
import { AdminUser, CategoryAdmin, PageProps } from "@/types";
import { PenBoxIcon, DoorOpen } from "lucide-react";

interface EditProps {
    admin: AdminUser;
}

interface FormData {
    name: string;
    username: string;
    email: string;
    category_id: string;
    password?: string;
    password_confirmation?: string;
    [key: string]: any;
}

const Edit: React.FC<EditProps> = ({ admin }) => {
    const [showModal, setShowModal] = useState(false);

    const { categories } = usePage<PageProps>().props;

    const { data, setData, errors, processing } = useForm<FormData>({
        name: admin.name,
        username: admin.username,
        email: admin.email,
        category_id: admin.category_id.toString(),
        password: undefined,
        password_confirmation: undefined,
    });

    useEffect(() => {
        setData({
            name: admin.name,
            username: admin.username,
            email: admin.email,
            category_id: admin.category_id.toString(),
            password: undefined,
            password_confirmation: undefined,
        });
    }, [admin]);

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const { password, password_confirmation, ...rest } = data;
        const submitData = password ? data : rest;

        router.post(
            route("admin.admin-user.update", admin.id),
            {
                ...submitData,
                _method: "put",
            },
            {
                preserveScroll: true,
                onSuccess: () => setShowModal(false),
            }
        );
    };

    return (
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

            <DialogContent className="max-w-lg rounded-lg bg-white dark:bg-[#18181b] p-6 border border-gray-200 dark:border-gray-700">
                <DialogHeader>
                    <DialogTitle className="text-gray-800 dark:text-white">Edit Admin</DialogTitle>
                </DialogHeader>

                <form onSubmit={submit} className="flex flex-col gap-4 mt-4">
                    <InputTextLabelEdit
                        labelFor="name"
                        labelText="Nama Admin"
                        inputId="name"
                        errors={errors?.name ?? ""}
                        inputProps={{
                            name: "name",
                            value: data.name,
                            type: "text",
                            placeholder: "Masukkan nama Admin",
                            onChange: (e) => setData({ ...data, name: e.target.value }),
                            autoFocus: true,
                            className: "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white",
                        }}
                    >
                        <DoorOpen className="size-5 text-gray-600 dark:text-gray-300 absolute z-10 top-2.5 left-2.5" />
                    </InputTextLabelEdit>

                    <InputTextLabelEdit
                        labelFor="username"
                        labelText="Username Admin"
                        inputId="username"
                        errors={errors?.username ?? ""}
                        inputProps={{
                            name: "username",
                            value: data.username,
                            type: "text",
                            placeholder: "Masukkan username Admin",
                            onChange: (e) => setData({ ...data, username: e.target.value }),
                            className: "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white",
                        }}
                    >
                        <DoorOpen className="size-5 text-gray-600 dark:text-gray-300 absolute z-10 top-2.5 left-2.5" />
                    </InputTextLabelEdit>

                    <InputTextLabelEdit
                        labelFor="email"
                        labelText="Email Admin"
                        inputId="email"
                        errors={errors?.email ?? ""}
                        inputProps={{
                            name: "email",
                            value: data.email,
                            type: "email",
                            placeholder: "Masukkan email Admin",
                            onChange: (e) => setData({ ...data, email: e.target.value }),
                            className: "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white",
                        }}
                    >
                        <DoorOpen className="size-5 text-gray-600 dark:text-gray-300 absolute z-10 top-2.5 left-2.5" />
                    </InputTextLabelEdit>

                    <InputTextLabelEdit
                        labelFor="password"
                        labelText="Password (kosongkan jika tidak ingin diubah)"
                        inputId="password"
                        errors={errors?.password ?? ""}
                        inputProps={{
                            name: "password",
                            value: data.password ?? "",
                            type: "password",
                            placeholder: "Masukkan password baru",
                            autoComplete: "new-password",
                            onChange: (e) => setData({ ...data, password: e.target.value }),
                            className: "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white",
                        }}
                    >
                        <DoorOpen className="size-5 text-gray-600 dark:text-gray-300 absolute z-10 top-2.5 left-2.5" />
                    </InputTextLabelEdit>

                    <InputTextLabelEdit
                        labelFor="password_confirmation"
                        labelText="Konfirmasi Password"
                        inputId="password_confirmation"
                        errors={errors?.password_confirmation ?? ""}
                        inputProps={{
                            name: "password_confirmation",
                            value: data.password_confirmation ?? "",
                            type: "password",
                            placeholder: "Ulangi masukkan password baru",
                            autoComplete: "new-password",
                            onChange: (e) => setData({ ...data, password_confirmation: e.target.value }),
                            className: "pl-10 bg-background dark:bg-[#23272f] text-gray-900 dark:text-white",
                        }}
                    >
                        <DoorOpen className="size-5 text-gray-600 dark:text-gray-300 absolute z-10 top-2.5 left-2.5" />
                    </InputTextLabelEdit>

                    <div className="flex flex-col">
                        <label htmlFor="category_id" className="mb-1 font-semibold text-gray-700 dark:text-gray-200">
                            Kategori Admin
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
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id.toString()}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        {errors.category_id && (
                            <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.category_id}</p>
                        )}
                    </div>

                    <div className="mt-6 flex justify-end gap-4">
                        <Button variant="outline" onClick={() => setShowModal(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            Simpan
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default Edit;
