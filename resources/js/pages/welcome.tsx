import Hero1 from "@/components/Hero1";
import Footer from '@/components/user/Footer';
import Navbar from '@/components/user/Navbar';
import { Products, type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import Vapor from '../../../public/Logo/vapor3.png';
import { About3 } from "@/components/about3";
import { Blog7 } from "@/components/blog7";

interface WelcomeProps {
    product: Products[];
}

export default function Welcome({ product }: WelcomeProps) {
    console.log(product)
    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <Navbar />
            <div className="flex min-h-screen flex-col items-center bg-[#000000] p-6 pt-20 text-[#ffffff] lg:justify-center lg:p-8 dark:bg-[#0c0c0c]">
                <Hero1 heading={"Blocks Built With Shadcn & Tailwind"}
                    description={"Finely crafted components built with React, Tailwind and Shadcn UI. Developers can copy and paste these blocks directly into their project."}
                    image={{
                        src: Vapor,
                        alt: "Hero section demo image showing interface components"
                    }} />
                <div className="p-10">
                    <Blog7
                        tagline="Produk Terlaris"
                        heading="Produk Terlaris"
                        description="Lihat produk-produk unggulan pilihan pelanggan kami."
                        buttonText="Lihat Semua Produk"
                        buttonUrl="/produk"
                        posts={product}
                    />
                </div>
                <div className="p-10">

                    <About3 />
                </div>
            </div>
            <Footer />
        </>
    );
}
