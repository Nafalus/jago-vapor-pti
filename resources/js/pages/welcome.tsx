import Hero1 from "@/components/Hero1";
import Footer from '@/components/user/Footer';
import Navbar from '@/components/user/Navbar';
import { Products } from '@/types';
import { Head } from '@inertiajs/react';
import Vapor from '../../../public/Logo/vapor3.png';
import { About3 } from "@/components/about3";
import { Blog7 } from "@/components/blog7";

interface WelcomeProps {
    product: Products[];
    collaborations: {
        src: string;
        alt: string;
    }[];
}

export default function Welcome({ product, collaborations }: WelcomeProps) {
    return (
        <>
            <Head title="Jago Vapor">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <Navbar />
            <div className="flex min-h-screen flex-col items-center bg-[#222222] p-6 pt-20 text-[#ffffff] lg:justify-center lg:p-8 ">
                <Hero1
                    heading="Vapor Premium, Langsung ke Tangan Anda"
                    description="Jago Vapor menghadirkan berbagai pilihan perangkat dan liquid terbaik untuk pengalaman nge-vape yang maksimal. Belanja aman, cepat, dan terpercaya langsung dari ahlinya."
                    image={{
                        src: Vapor,
                        alt: "Gambar promosi Jago Vapor menampilkan produk vapor"
                    }}
                />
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
                    <About3
                        title="Tentang Jago Vapor"
                        description="Jago Vapor hadir sebagai pelopor toko vapor terpercaya dengan koleksi produk terbaik dan komunitas loyal."
                        companiesTitle="Mitra Brand Kami"
                        companies={collaborations}
                        mainImage={{
                            src: "/Logo/toko1.jpg",
                            alt: "Etalase Jago Vapor"
                        }}
                        secondaryImage={{
                            src: "/Logo/toko.jpg",
                            alt: "Etalase Jago Vapor"
                        }}
                        breakout={{
                            src: "/Logo/logo.png",
                            alt: "Jago Vapor",
                            title: "Lebih dari Sekadar Toko",
                            description:
                                "Kami tidak hanya menjual, tapi membangun gaya hidup. Temukan produk berkualitas dan pelayanan terbaik hanya di Jago Vapor.",
                            buttonText: "Lihat Produk",
                            buttonUrl: "/produk",
                        }}
                    />
                </div>
            </div>
            <Footer />
        </>
    );
}
