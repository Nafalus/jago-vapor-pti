import InputTextLabel from "@/components/InputTextLabel";
import { Button } from "@/components/ui/button";
import { useForm, usePage } from "@inertiajs/react";
import Spinner from "@/components/Spinner";
import { FormEvent } from "react";
import { PageProps } from "@/types";
import SelectOptionCustom from "@/components/SelectOptionCustom";

const Create: React.FC = () => {
    const { categories } = usePage<PageProps>().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
        category_id: "",
    });

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route("admin.admin-user.store"), {
            forceFormData: true,
            onSuccess: () => reset(),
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
                    <h2 className="text-xl font-semibold text-gray-800">Tambah Admin Baru</h2>
                    <p className="text-sm text-gray-500">Isi data admin baru di bawah ini.</p>
                </div>

                <InputTextLabel
                    labelFor="name"
                    labelText="Nama Lengkap"
                    error={errors?.name ?? ""}
                    inputId="name"
                    inputProps={{
                        value: data.name,
                        name: "name",
                        type: "text",
                        placeholder: "Masukkan nama lengkap",
                        onChange: (e) => setData("name", e.target.value),
                    }}
                />

                <InputTextLabel
                    labelFor="username"
                    labelText="Username"
                    error={errors?.username ?? ""}
                    inputId="username"
                    inputProps={{
                        value: data.username,
                        name: "username",
                        type: "text",
                        placeholder: "Masukkan username",
                        onChange: (e) => setData("username", e.target.value),
                    }}
                />

                <InputTextLabel
                    labelFor="email"
                    labelText="Email"
                    error={errors?.email ?? ""}
                    inputId="email"
                    inputProps={{
                        value: data.email,
                        name: "email",
                        type: "email",
                        placeholder: "Masukkan email",
                        onChange: (e) => setData("email", e.target.value),
                    }}
                />

                <InputTextLabel
                    labelFor="password"
                    labelText="Password"
                    error={errors?.password ?? ""}
                    inputId="password"
                    inputProps={{
                        value: data.password,
                        name: "password",
                        type: "password",
                        placeholder: "Masukkan password",
                        onChange: (e) => setData("password", e.target.value),
                    }}
                />

                <InputTextLabel
                    labelFor="password_confirmation"
                    labelText="Konfirmasi Password"
                    error={errors?.password_confirmation ?? ""}
                    inputId="password_confirmation"
                    inputProps={{
                        value: data.password_confirmation,
                        name: "password_confirmation",
                        type: "password",
                        placeholder: "Masukkan ulang password",
                        onChange: (e) => setData("password_confirmation", e.target.value),
                    }}
                />

                <SelectOptionCustom
                    labelName="Kategori Admin"
                    optionName="Pilih Kategori Admin"
                    htmlFor="category_id"
                    variant="wajib"
                    options={categories}
                    value={data.category_id?.toString() ?? ""}
                    onChange={(val) => setData("category_id", val)}
                    errors={errors.category_id}
                />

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
