import Hero1 from "@/components/Hero1";
import Footer from '@/components/user/Footer';
import Navbar from '@/components/user/Navbar';
import { Transaction } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { columns } from "./Partials/column"
import { DataTableCustom } from "@/components/DataTableCustom";
interface Props {
  transactions: Transaction[];
}

export default function Index({ transactions }: Props) {
  return (
    <>
      <Head title="Transaksi">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
      </Head>
      <Navbar />
      <div className="flex min-h-screen flex-col items-center bg-[#222222] p-6 pt-20 lg:justify-center lg:p-8 dark:bg-[#0c0c0c]">
        {/* CARD WRAPPER DENGAN BG PUTIH */}
        <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl mt-20 p-4">
          <DataTableCustom data={transactions} columns={columns} />
        </div>
      </div>
      <Footer />
    </>
  );
}
