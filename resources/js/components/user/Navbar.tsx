import React, { useState, useEffect } from "react";
import Logo from "../../../../public/Logo/logo.png";
import { Menu, X } from "lucide-react";
import { Link } from "@inertiajs/react";

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [currentPath, setCurrentPath] = useState("");

    useEffect(() => {
        setCurrentPath(window.location.pathname);
    }, []);

    return (
        <>
            <nav className="w-full z-50 py-2 bg-[#09090C] px-2 md:px-8 lg:px-16 flex items-center justify-between top-0 fixed">
                <Link href="/">
                    <img src={Logo} alt="logo" className="h-12 w-auto" />

                </Link>

                <ul className="hidden text-gray-300 md:flex items-center gap-8 mr-12">
                    <li className="flex flex-col relative">
                        <Link
                            href="/"
                            className={`${currentPath === "/" ? "text-red-600 font-medium" : ""}`}
                        >
                            Home
                        </Link>
                        {currentPath === "/" && (
                            <div className="w-[130%] -translate-x-2 h-px absolute -bottom-2 bg-red-600"></div>
                        )}
                    </li>
                    <li className="flex flex-col relative">
                        <Link
                            href="/produk"
                            className={`${currentPath.startsWith("/produk") ? "text-red-600 font-medium" : ""}`}
                        >
                            Produk
                        </Link>
                        {currentPath.startsWith("/produk") && (
                            <div className="w-[130%] -translate-x-2 h-px absolute -bottom-2 bg-red-600"></div>
                        )}
                    </li>
                </ul>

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
                    <Link
                        href="/"
                        className={`block text-gray-300 text-center text-lg ${currentPath === "/" ? "text-red-600 font-medium" : ""
                            }`}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Home
                    </Link>
                    <Link
                        href="/produk"
                        className={`block text-gray-300 text-center text-lg ${currentPath.startsWith("/produk") ? "text-red-600 font-medium" : ""
                            }`}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Produk
                    </Link>
                </div>
            )}
        </>
    );
};

export default Navbar;
