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
      <Head title="Transaksi" />
      <Navbar />
      <div className="flex min-h-screen flex-col items-center bg-[#222222] p-6 pt-20 text-[#ffffff] lg:justify-center lg:p-8">
        <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl mt-20 p-4">
          <DataTableCustom data={transactions} columns={columns} />
        </div>
      </div>
      <Footer />
    </>
  );
}
