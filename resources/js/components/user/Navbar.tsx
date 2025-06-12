import React, { useState, useEffect } from "react";
import Logo from "../../../../public/Logo/logo.png";
import { LogOut, Menu, User, X, ShoppingCart } from "lucide-react";
import { Link, router, usePage } from "@inertiajs/react";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import { toast } from 'react-toastify';
import Toastify from '@/components/Toastify';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PageProps } from "@/types";

const Navbar = () => {
    const { props } = usePage<PageProps>();
    const user = props.auth?.user;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [currentPath, setCurrentPath] = useState("");
    const { cartCount } = usePage<PageProps>().props;
    const cleanup = useMobileNavigation();
    useEffect(() => {
        setCurrentPath(window.location.pathname);
    }, []);

    const avatarUrl =
        typeof user?.photo === "string" && user.photo.trim() !== ""
            ? user.photo
            : `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(
                user?.name || "User"
            )}`;

    const menuItems = [
        {
            label: "Home",
            href: "/",
        },
        {
            label: "Produk",
            href: "/produk",
        },
        ...(user ? [{
            label: "Transaksi",
            href: "/transaction",
        }] : []),
    ];

    const { flash } = usePage<PageProps>().props;
    useEffect(() => {
        if (flash && flash?.error) {
            toast.error(flash.error, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        } else if (flash && flash?.success) {
            toast.success(flash.success, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }, [flash]);

    const handleLogout = () => {
        cleanup();
        router.flushAll();
    };

    return (
        <>
            <nav className="w-full z-50 py-2 bg-[#222222] px-2 md:px-8 lg:px-16 flex items-center justify-between top-0 fixed">
                <Link href="/">
                    <img src={Logo} alt="logo" className="h-12 w-auto" />
                </Link>
                {flash?.success && <Toastify />}
                {flash?.error && <Toastify />}
                <ul className="hidden text-gray-300 md:flex items-center gap-8 mr-12">
                    {menuItems.map((item) => (
                        <li key={item.href} className="flex flex-col relative">
                            <Link
                                href={item.href}
                                className={`${(item.href === "/" && currentPath === "/") ||
                                    (item.href !== "/" && currentPath.startsWith(item.href))
                                    ? "text-red-600 font-medium"
                                    : ""
                                    }`}
                            >
                                {item.label}
                            </Link>
                            {(item.href === "/" && currentPath === "/") ||
                                (item.href !== "/" && currentPath.startsWith(item.href)) ? (
                                <div className="w-[130%] -translate-x-2 h-px absolute -bottom-2 bg-red-600"></div>
                            ) : null}
                        </li>
                    ))}
                </ul>

                <div className="hidden md:flex items-center gap-4">
                    {!user ? (
                        <Link
                            href="/login"
                            className="text-gray-300 hover:text-white font-medium"
                        >
                            Login
                        </Link>
                    ) : (
                        <>
                            <Link
                                href="/cart"
                                className="text-gray-300 hover:text-white relative"
                            >
                                <ShoppingCart className="h-6 w-6" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                                        {cartCount}
                                    </span>
                                )}

                            </Link>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <div className="flex items-center gap-3 cursor-pointer">
                                        <Avatar className="cursor-pointer h-9 w-9">
                                            <AvatarImage src={avatarUrl} alt={user.name || "User"} />
                                            <AvatarFallback>{user.name?.[0] || "U"}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-col hidden md:flex w-auto">
                                            <span className="text-sm font-semibold text-white lg:text-gray-300 line-clamp-1">
                                                {user.name}
                                            </span>
                                            <span className="text-xs font-medium text-gray-400">
                                                {user.email}
                                            </span>
                                        </div>
                                        <svg
                                            className="hidden md:block ml-2 text-white lg:text-gray-300"
                                            xmlns="http://www.w3.org/2000/svg"
                                            width={24}
                                            height={24}
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                fill="none"
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="m7 10l5 5m0 0l5-5"
                                            ></path>
                                        </svg>
                                    </div>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56 mt-2 bg-[#1f1f1f] text-white border border-gray-700 shadow-lg z-[9999]">
                                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuGroup>
                                        <Link href="/profile">
                                            <DropdownMenuItem className="cursor-pointer">
                                                <User className="mr-2 h-4 w-4" />
                                                <span>Profile</span>
                                            </DropdownMenuItem>
                                        </Link>
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuGroup>
                                        <DropdownMenuItem asChild>
                                            <Link className="block w-full" method="post" href={route('logout')} as="button" onClick={handleLogout}>
                                                <LogOut className="mr-2 h-4 w-4" />
                                                Log out
                                            </Link>
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </>
                    )}
                </div>

                <button
                    className="md:hidden text-gray-300"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {mobileMenuOpen && (
                <div className="md:hidden bg-[#09090C] w-full px-4 py-4 space-y-4 fixed top-[56px] left-0 z-40">
                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`block text-gray-300 text-center text-lg ${(item.href === "/" && currentPath === "/") ||
                                (item.href !== "/" && currentPath.startsWith(item.href))
                                ? "text-red-600 font-medium"
                                : ""
                                }`}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}

                    {!user ? (
                        <Link
                            href="/login"
                            className="block text-gray-300 text-center text-lg font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Login
                        </Link>
                    ) : (
                        <div className="space-y-3 text-center">
                            <div className="flex flex-col items-center gap-2">
                                <Avatar className="h-12 w-12">
                                    <AvatarImage src={avatarUrl} alt={user.name || "User"} />
                                    <AvatarFallback>{user.name?.[0] || "U"}</AvatarFallback>
                                </Avatar>
                                <div className="text-white font-semibold text-sm">
                                    {user.name}
                                </div>
                                <div className="text-gray-400 text-xs">{user.email}</div>
                            </div>

                            <div className="space-y-1">
                                <Link
                                    href="/cart"
                                    className="block text-gray-300 text-sm font-medium hover:text-red-500"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Keranjang
                                </Link>
                                <Link
                                    href="/profile"
                                    className="block text-gray-300 text-sm font-medium hover:text-red-500"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Profil
                                </Link>
                                <Link
                                    href={route("logout")}
                                    method="post"
                                    as="button"
                                    className="block text-gray-300 text-sm font-medium hover:text-red-500"
                                >
                                    Logout
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </>
    );
};

export default Navbar;
