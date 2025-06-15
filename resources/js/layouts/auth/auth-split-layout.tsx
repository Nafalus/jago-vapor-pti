import AppLogoIcon from "@/components/app-logo-icon";
import { PageProps } from "@/types";
import { Link, usePage } from "@inertiajs/react";
import { useEffect, type PropsWithChildren } from "react";
import { toast } from "react-toastify";
import Toastify from "@/components/Toastify";
import Logo from "../../../../public/Logo/logo.png";

interface AuthLayoutProps {
    title?: string;
    description?: string;
}

export default function AuthSplitLayout({
    children,
    title,
    description,
}: PropsWithChildren<AuthLayoutProps>) {
    const { flash } = usePage<PageProps>().props;

    useEffect(() => {
        if (flash?.error) {
            toast.error(flash.error, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
            });
        } else if (flash?.success) {
            toast.success(flash.success, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
            });
        }
    }, [flash]);

    return (
        <div className="relative grid min-h-screen grid-cols-1 lg:grid-cols-2 items-center justify-center bg-background px-4 lg:px-0">
            <div className="relative hidden h-full lg:flex flex-col justify-center items-center bg-zinc-900 text-white p-10">
                {flash?.success && <Toastify />}
                {flash?.error && <Toastify />}
                <div className="absolute inset-0 bg-zinc-900/90" />
                <div className="relative z-10 text-center space-y-6">
                    <img
                        src={Logo}
                        alt="Jago Vapor Logo"
                        className="w-28 h-28 mx-auto mb-4 object-contain"
                    />
                    <h2 className="text-2xl font-bold tracking-tight">JAGO VAPOR</h2>
                    <p className="max-w-md text-sm text-gray-300">
                        Temukan berbagai produk vapor terbaik hanya di Jago Vapor. Nikmati
                        pengalaman belanja aman, cepat, dan terpercaya.
                    </p>
                </div>
            </div>

            <div className="w-full lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <Link
                        href={route("home")}
                        className="relative z-20 flex items-center justify-center lg:hidden"
                    >
                        <AppLogoIcon className="h-10 fill-current text-black sm:h-12" />
                    </Link>
                    <div className="flex flex-col items-start gap-2 text-left sm:items-center sm:text-center">
                        <h1 className="text-xl font-medium">{title}</h1>
                        <p className="text-muted-foreground text-sm text-balance">
                            {description}
                        </p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
